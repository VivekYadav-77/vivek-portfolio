"use client";

import { useState, useEffect, useRef, useCallback } from 'react';

const DESKTOP_W = 650;
const DESKTOP_H = 450;

export default function DraggableWindow({
  id,
  title,
  children,
  isActive,
  onFocus,
  onClose,
  initialPos = null,
  initialSize = null,
  isMobile,
  dark,
  minWidth = 350,
  minHeight = 200,
  zIndexOffset = 0,
}: any) {
  const [visible, setVisible] = useState(false);
  
  useEffect(() => {
    // stagger the render to trigger CSS transitions
    const raf1 = requestAnimationFrame(() => {
      const raf2 = requestAnimationFrame(() => {
        setVisible(true);
      });
      return () => cancelAnimationFrame(raf2);
    });
    return () => cancelAnimationFrame(raf1);
  }, []);

  const [winState, setWinState] = useState('normal'); // 'normal', 'minimized', 'maximized'
  
  // Calculate defaults if not provided
  const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
  const targetW = isDesktop ? DESKTOP_W : 650;
  const targetH = isDesktop ? DESKTOP_H : 450;
  const dSize = initialSize || { width: targetW, height: targetH };
  const dPos = initialPos || { 
    x: Math.max(0, (window.innerWidth - (isMobile ? window.innerWidth - 16 : dSize.width)) / 2) + zIndexOffset * 10, 
    y: Math.max(0, (window.innerHeight - (isMobile ? window.innerHeight - 96 : dSize.height)) / 2) + zIndexOffset * 10
  };

  const [winPos, setWinPos] = useState(dPos);
  const [winSize, setWinSize] = useState({ 
    width: isMobile ? window.innerWidth - 16 : dSize.width, 
    height: isMobile ? window.innerHeight - 96 : dSize.height 
  });
  
  const prevPosRef = useRef(dPos);
  const prevStateRef = useRef('normal');
  
  const [isResizing, setIsResizing] = useState(false);
  const draggingRef = useRef(false);
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const resizingRef = useRef(false);
  const resizeStartRef = useRef({ width: 0, height: 0, x: 0, y: 0 });
  const [hoverLights, setHoverLights] = useState(false);

  // Focus tracking
  const handlePointerDown = () => {
    if (onFocus) onFocus(id);
  };

  const onDragStart = useCallback((e: any) => {
    if (winState === 'maximized') return;
    if (e.target.closest('button')) return;
    draggingRef.current = true;
    const clientX = e.clientX ?? e.touches?.[0]?.clientX;
    const clientY = e.clientY ?? e.touches?.[0]?.clientY;
    dragOffsetRef.current = { x: clientX - winPos.x, y: clientY - winPos.y };
    handlePointerDown();
  }, [winPos, winState, id, onFocus]);

  const onResizeStart = useCallback((e: any) => {
    if (winState !== 'normal') return;
    e.stopPropagation();
    resizingRef.current = true;
    setIsResizing(true);
    const clientX = e.clientX ?? e.touches?.[0]?.clientX;
    const clientY = e.clientY ?? e.touches?.[0]?.clientY;
    resizeStartRef.current = { width: winSize.width, height: winSize.height, x: clientX, y: clientY };
    handlePointerDown();
  }, [winState, winSize, id, onFocus]);

  useEffect(() => {
    const onMove = (e: any) => {
      if (!draggingRef.current && !resizingRef.current) return;
      const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
      const clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;
      if (draggingRef.current) {
        setWinPos({ x: clientX - dragOffsetRef.current.x, y: clientY - dragOffsetRef.current.y });
      } else if (resizingRef.current) {
        const newWidth = Math.max(minWidth, resizeStartRef.current.width + (clientX - resizeStartRef.current.x));
        const newHeight = Math.max(minHeight, resizeStartRef.current.height + (clientY - resizeStartRef.current.y));
        setWinSize({ width: newWidth, height: newHeight });
      }
    };
    const onUp = () => { draggingRef.current = false; resizingRef.current = false; setIsResizing(false); };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    };
  }, [minWidth, minHeight]);

  const minimizeTerminal = useCallback(() => {
    if (winState === 'minimized') {
      setWinState(prevStateRef.current);
    } else {
      prevStateRef.current = winState;
      setWinState('minimized');
    }
  }, [winState]);

  const toggleMaximize = useCallback(() => {
    if (winState === 'maximized') {
      setWinState('normal');
      setWinPos(prevPosRef.current);
    } else {
      prevPosRef.current = { ...winPos };
      setWinState('maximized');
      setWinPos({ x: 0, y: 0 });
    }
  }, [winState, winPos]);

  const handleClose = useCallback(() => {
    setVisible(false);
    setTimeout(() => {
      if (onClose) onClose(id);
    }, 200);
  }, [onClose, id]);

  const onRedClick = useCallback((e: any) => { e.stopPropagation(); handleClose(); }, [handleClose]);
  const onYellowClick = useCallback((e: any) => { e.stopPropagation(); minimizeTerminal(); }, [minimizeTerminal]);
  const onGreenClick = useCallback((e: any) => { e.stopPropagation(); toggleMaximize(); }, [toggleMaximize]);

  const isMax = winState === 'maximized';
  const isMin = winState === 'minimized';

  const winWidth = isMax ? '100vw' : isMobile ? 'calc(100vw - 1rem)' : winSize.width;
  const winHeight = isMax ? '100vh' : isMin ? 'auto' : isMobile ? 'calc(100vh - 6rem)' : winSize.height;

  // Render logic for Z index
  const baseZIndex = 9980;
  const currentZ = isActive ? baseZIndex + 10 : baseZIndex + zIndexOffset;

  const termStyle = {
    position: 'fixed',
    top: isMax ? 0 : winPos.y,
    left: isMax ? 0 : winPos.x,
    zIndex: currentZ,
    width: winWidth,
    maxWidth: isMax ? '100vw' : 'calc(100vw - 1rem)',
    height: winHeight,
    maxHeight: isMax ? '100vh' : 'calc(100vh - 2rem)',
    borderRadius: isMax ? 0 : 12,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    background: dark ? 'rgba(30,30,30,0.96)' : 'rgba(28,28,30,0.94)',
    border: isMax ? 'none' : `1px solid ${dark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.15)'}`,
    boxShadow: isMax ? 'none' : dark
      ? (isActive ? '0 30px 60px rgba(0,0,0,0.8), 0 0 0 0.5px rgba(255,255,255,0.15)' : '0 20px 40px rgba(0,0,0,0.7), 0 0 0 0.5px rgba(255,255,255,0.08)')
      : (isActive ? '0 30px 60px rgba(0,0,0,0.4), 0 0 0 0.5px rgba(255,255,255,0.2)' : '0 20px 40px rgba(0,0,0,0.3), 0 0 0 0.5px rgba(255,255,255,0.1)'),
    transition: visible
      ? `opacity 200ms ease-out, border-radius 200ms, transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1)${!isResizing ? ', width 200ms, height 200ms' : ''}`
      : 'opacity 150ms ease-in, transform 150ms ease-in',
    opacity: visible ? 1 : 0,
    transform: visible ? 'scale(1)' : 'scale(0.97)',
  };

  const dotBtn = {
    width: 20, height: 20, borderRadius: '50%', border: 'none',
    flexShrink: 0, cursor: 'pointer', padding: 0,
    position: 'relative', zIndex: 10,
    pointerEvents: 'all',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  };

  return (
    <div style={termStyle as any} onPointerDown={handlePointerDown}>
      {/* ── Title bar ── */}
      <div
        onPointerDown={onDragStart}
        onDoubleClick={toggleMaximize}
        style={{
          height: isMobile ? 36 : 40,
          background: dark ? 'rgba(50,50,50,0.98)' : 'rgba(44,44,46,0.98)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 16px',
          position: 'relative',
          userSelect: 'none',
          touchAction: 'none',
          cursor: isMax ? 'default' : draggingRef.current ? 'grabbing' : 'grab',
        }}
      >
        <div
          style={{ display: 'flex', gap: 8, zIndex: 50, position: 'relative' } as any}
          onMouseEnter={() => setHoverLights(true)}
          onMouseLeave={() => setHoverLights(false)}
        >
          <button type="button" onClick={onRedClick} style={{ ...dotBtn, background: '#ff5f57' } as any} aria-label="Close">
            {hoverLights && (
              <svg width="8" height="8" viewBox="0 0 14 14" fill="none" stroke="#4d0000" strokeWidth="2.5" strokeLinecap="round">
                <path d="M2 2l10 10M12 2L2 12" />
              </svg>
            )}
          </button>
          <button type="button" onClick={onYellowClick} style={{ ...dotBtn, background: '#febc2e' } as any} aria-label="Minimize">
            {hoverLights && (
              <svg width="8" height="8" viewBox="0 0 14 14" fill="none" stroke="#995700" strokeWidth="2.5" strokeLinecap="round">
                <path d="M2 7h10" />
              </svg>
            )}
          </button>
          <button type="button" onClick={onGreenClick} style={{ ...dotBtn, background: '#28c840' } as any} aria-label="Maximize">
            {hoverLights && (
              <svg width="8" height="8" viewBox="0 0 14 14" fill="none" stroke="#004d00" strokeWidth="2" strokeLinecap="round">
                <path d="M3 3h8v8H3z M3 3L11 11" />
              </svg>
            )}
          </button>
        </div>

        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          pointerEvents: 'none',
        }}>
          <span style={{
            fontFamily: 'monospace', fontSize: isMobile ? 10 : 11,
            color: 'rgba(255,255,255,0.45)', letterSpacing: '0.5px',
          }}>
            {title}
          </span>
        </div>
      </div>

      {/* ── Body ── */}
      {!isMin && (
        <div style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {children}
        </div>
      )}

      {/* ── Resize Handle ── */}
      {!isMax && !isMin && !isMobile && (
        <div
          onPointerDown={onResizeStart}
          style={{
            position: 'absolute', bottom: 0, right: 0,
            width: '18px', height: '18px',
            cursor: 'nwse-resize', zIndex: 9999, touchAction: 'none',
          }}
        >
          <svg
            viewBox="0 0 10 10"
            style={{ width: 10, height: 10, position: 'absolute', bottom: 4, right: 4, opacity: 0.4, color: '#e5e7eb' }}
          >
            <path d="M 8 10 L 10 8 M 5 10 L 10 5 M 2 10 L 10 2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
          </svg>
        </div>
      )}
    </div>
  );
}
