"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { rand, clampVW, clampVH, getBootLines } from '@/utils/helpers';
import DraggableWindow from './DraggableWindow';


function ProjectAppIframe({ app, dark }: any) {
  const [showFallback, setShowFallback] = useState(true);
  
  useEffect(() => {
    const timer = setTimeout(() => setShowFallback(false), 5000);
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: dark ? '#111' : '#fff' }}>
      <div aria-hidden={!showFallback} style={{
        overflow: 'hidden', transition: 'all 0.5s ease',
        opacity: showFallback ? 1 : 0, 
        height: showFallback ? '32px' : '0px',
        padding: showFallback ? '0 12px' : '0 12px',
        background: dark ? '#222' : '#f0f0f0', borderBottom: showFallback ? '1px solid #333' : 'none', 
        fontSize: '12px', textAlign: 'center',
        display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: showFallback ? 'auto' : 'none'
      }}>
        <span style={{ color: dark ? '#ccc' : '#444' }}>If this app doesn't load,&nbsp;</span>
        <a href={app.liveUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#60a5fa', textDecoration: 'underline' }}>
          open it in a new tab
        </a>.
      </div>
      <iframe 
        src={app.liveUrl} 
        style={{ flex: 1, width: '100%', height: '100%', border: 'none', background: '#fff' }}
        title={app.title}
        sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
      />
    </div>
  );
}

export default function HelpWidget({ 
  isDark, 
  projects = [], 
  navLinks = [], 
  resumeUrl, 
  owner = {},
  showExperience,
  showEducation,
  showAchievements
}: any) {
  const AVAILABLE_COMMANDS = Array.from(new Set(['/apps', '/resume', '/contact', '/clear', '/c', '/help', ...navLinks.map((r: any) => `/${r.sectionId}`)]));
  const ROUTES = navLinks.reduce((acc: any, link: any) => {
    acc[link.sectionId] = link.sectionId;
    return acc;
  }, {} as any);
  
  const ID_TO_NAME = navLinks.reduce((acc: any, link: any) => {
    acc[link.sectionId] = link.name;
    return acc;
  }, {} as any);
  
  const SECTION_IDS = navLinks.map((r: any) => r.sectionId);

  const launchableApps = useMemo(() => projects.filter((p: any) => p.liveUrl), [projects]);

  const QUICK_ACTIONS = useMemo(() => {
    const ownerFirstName = owner?.name ? owner.name.split(' ')[0] : 'Vivek';
    const actions = [];
    if (showExperience !== false) actions.push(`Summarize ${ownerFirstName}'s experience`);
    if (showEducation !== false) actions.push(`Where did ${ownerFirstName} study?`);
    actions.push(`What are ${ownerFirstName}'s top skills?`);
    if (showAchievements !== false) actions.push(`What are ${ownerFirstName}'s achievements?`);
    actions.push("/resume");
    actions.push("/contact");
    return actions;
  }, [showExperience, showEducation, showAchievements, owner]);

  const helpTextLines = useMemo(() => {
    const boxWidth = 54;
    const pad = (str: string) => str.padEnd(boxWidth, ' ');
    
    const lines = [
      '┌─ Navigation (/command to jump to section) ' + '─'.repeat(boxWidth - 43) + '┐',
    ];

    navLinks.forEach((link: any) => {
      const cmd = `/${link.sectionId}`;
      const desc = `scroll to ${link.name}`;
      const line = `  ${cmd.padEnd(13, ' ')}→ ${desc}`;
      lines.push(`│${pad(line)}│`);
    });

    lines.push(
      '├─ Terminal ' + '─'.repeat(boxWidth - 11) + '┤',
      `│${pad('  /apps        → open interactive app launcher')}│`,
      `│${pad('  /resume      → open/download resume')}│`,
      `│${pad('  /contact     → show contact info')}│`,
      `│${pad('  /clear       → clear terminal output')}│`,
      `│${pad('  /c           → close terminal window')}│`,
      `│${pad('  /help        → show this help')}│`,
      '├─ AI Assistant ' + '─'.repeat(boxWidth - 15) + '┤',
      `│${pad('  Type anything without / → ask the AI about Vivek')}│`,
      `│${pad('  e.g.  what projects has vivek built?')}│`,
      `│${pad('  e.g.  how can i contact vivek?')}│`,
      '└' + '─'.repeat(boxWidth) + '┘'
    );
    return lines;
  }, [navLinks]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const [dark, setDark] = useState(() => isDark ?? (typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : true));
  useEffect(() => {
    if (isDark !== undefined) { setDark(isDark); return; }
    const obs = new MutationObserver(() => setDark(document.documentElement.classList.contains('dark')));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, [isDark]);

  const [btnPos, setBtnPos] = useState(() => ({ top: clampVH(rand(15, 75)), left: clampVW(rand(5, 80)) }));
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' ? window.innerWidth < 640 : false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const [activeSection, setActiveSection] = useState('about');
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(ID_TO_NAME[entry.target.id] || 'about');
      });
    }, { rootMargin: '-20% 0px -80% 0px' });
    SECTION_IDS.forEach((id: string) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ID_TO_NAME, SECTION_IDS]);

  const [open, setOpen] = useState(false);
  const [hasClicked, setHasClicked] = useState(false);
  const [currentBtnLeft, setCurrentBtnLeft] = useState(btnPos.left);

  // Focus & App state
  const [activeWindowId, setActiveWindowId] = useState('terminal');
  const [appsMode, setAppsMode] = useState(false);
  const [appSelectedIndex, setAppSelectedIndex] = useState(0);
  const [openAppWindows, setOpenAppWindows] = useState<any[]>([]);

  // Autocomplete state
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [suggestionIndex, setSuggestionIndex] = useState(0);
  const [hideSuggestions, setHideSuggestions] = useState(false);

  useEffect(() => {
    if (hasClicked || open) return;
    const interval = setInterval(() => {
      setBtnPos({ top: clampVH(rand(10, 85)), left: clampVW(rand(5, 90)) });
    }, 4000);
    return () => clearInterval(interval);
  }, [hasClicked, open]);

  const [lines, setLines] = useState<string[]>([]);
  const [input, setInput] = useState('');
  const [booting, setBooting] = useState(false);
  const [bootDone, setBootDone] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  
  const inputRef = useRef<any>(null);
  const bottomRef = useRef<any>(null);
  const bootedRef = useRef(false);
  const historyRef = useRef<any[]>([]);
  const historyIndexRef = useRef(-1);
  const bootIntervalRef = useRef<any>(null);
  const linesRef = useRef<any[]>([]);
  const conversationRef = useRef<any[]>([]);

  useEffect(() => { linesRef.current = lines; }, [lines]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines, input, isThinking, appsMode, appSelectedIndex, suggestions]);

  useEffect(() => {
    if (open && bootDone && activeWindowId === 'terminal' && !appsMode) {
      inputRef.current?.focus();
    }
  }, [open, bootDone, activeWindowId, appsMode]);

  const focusTerminal = useCallback(() => {
    setActiveWindowId('terminal');
    if (bootDone && !isThinking && !appsMode) inputRef.current?.focus();
  }, [bootDone, isThinking, appsMode]);

  const handleInputChange = (e: any) => {
    const val = e.target.value;
    setInput(val);
    setHideSuggestions(false);
    if (val.startsWith('/') && val.length >= 1) {
      const matches = AVAILABLE_COMMANDS.filter(c => c.startsWith(val.toLowerCase()));
      setSuggestions(matches);
      setSuggestionIndex(0);
    } else {
      setSuggestions([]);
    }
  };

  const runBoot = useCallback(() => {
    const bootLines = getBootLines();
    if (bootedRef.current) {
      setLines([...bootLines, ...linesRef.current.slice(bootLines.length)]);
      setBootDone(true);
      return;
    }
    setBooting(true);
    setLines([]);
    let lineIdx = 0;
    let charIdx = 0;
    bootIntervalRef.current = setInterval(() => {
      if (lineIdx >= bootLines.length) {
        clearInterval(bootIntervalRef.current);
        bootIntervalRef.current = null;
        setBooting(false);
        setBootDone(true);
        bootedRef.current = true;
        setLines(prev => [
          ...prev, 
          '[VYP]', 
          '  Hi! I\'m Vivek\'s AI Assistant.', 
          '  I can answer any questions about his experience, projects, or skills.', 
          '  Click a suggestion below or type a question!'
        ]);
        return;
      }
      const currentLine = bootLines[lineIdx];
      if (charIdx <= currentLine.length) {
        setLines((prev) => {
          const copy = [...prev];
          copy[lineIdx] = currentLine.slice(0, charIdx);
          return copy;
        });
        charIdx++;
      } else {
        lineIdx++;
        charIdx = 0;
      }
    }, 10);
  }, []);

  const openTerminal = useCallback(() => {
    setOpen(true);
    setInput('');
    setSuggestions([]);
    historyIndexRef.current = -1;
    setActiveWindowId('terminal');
    if (bootedRef.current && linesRef.current.length > 0) {
      setLines([...linesRef.current]);
      setBootDone(true);
    } else {
      runBoot();
    }
  }, [runBoot]);

  const killTerminal = useCallback(() => {
    if (bootIntervalRef.current) {
      clearInterval(bootIntervalRef.current);
      bootIntervalRef.current = null;
    }
    setOpen(false);
    setBootDone(false);
    setBooting(false);
    setAppsMode(false);
  }, []);

  const openAppWindow = useCallback((project: any) => {
    setOpenAppWindows(prev => {
      const exists = prev.find(w => w._id === project._id);
      if (exists) {
        setActiveWindowId(project._id);
        return prev;
      }
      const topZ = prev.length > 0 ? Math.max(...prev.map(w => w.zIndex)) : 0;
      const newWin = { ...project, zIndex: topZ + 1 };
      setActiveWindowId(project._id);
      return [...prev, newWin];
    });
  }, []);

  const closeAppWindow = useCallback((id: any) => {
    setOpenAppWindows(prev => prev.filter(w => w._id !== id));
    if (activeWindowId === id) setActiveWindowId('terminal');
  }, [activeWindowId]);

  const handleClick = useCallback(() => {
    if (!hasClicked) setHasClicked(true);
    if (open) {
      killTerminal();
    } else {
      if (!hasClicked) setCurrentBtnLeft(1.5);
      openTerminal();
    }
  }, [hasClicked, open, openTerminal, killTerminal]);

  const executeCommand = useCallback(async (rawText: any) => {
    const raw = rawText.trim();
    if (!raw) return;

    historyRef.current.push(raw);
    historyIndexRef.current = -1;
    setInput('');
    setSuggestions([]);
    setHideSuggestions(true);

    const promptPrefix = `vyp:\\${activeSection}>`;
    const echoLine = `${promptPrefix} ${raw}`;

    if (raw.startsWith('/')) {
      const cmd = raw.slice(1).toLowerCase();
      
      if (cmd === 'c') {
        setLines((p) => [...p, echoLine, '> Closing terminal...']);
        setTimeout(killTerminal, 300);
        return;
      }
      if (cmd === 'clear') {
        setLines([...getBootLines()]);
        conversationRef.current = [];
        return;
      }
      if (cmd === 'apps') {
        if (launchableApps.length === 0) {
          setLines((p) => [...p, echoLine, '> No interactive apps available right now.']);
          return;
        }
        setLines((p) => [...p, echoLine]);
        setAppsMode(true);
        setAppSelectedIndex(0);
        return;
      }
      if (cmd === 'resume') {
        if (!resumeUrl) {
          setLines((p) => [...p, echoLine, '> No resume available right now.']);
          return;
        }
        setLines((p) => [...p, echoLine, '> Opening resume...']);
        window.open(resumeUrl, '_blank');
        setTimeout(killTerminal, 500);
        return;
      }
      if (cmd === 'contact') {
        const emailLine = owner?.email ? `> Email: ${owner.email}` : '> Email: Not provided';
        const linkLine = owner?.linkedin ? `> LinkedIn: ${owner.linkedin}` : '';
        const gitLine = owner?.github ? `> GitHub: ${owner.github}` : '';
        setLines((p) => [
          ...p, 
          echoLine, 
          emailLine,
          ...(linkLine ? [linkLine] : []),
          ...(gitLine ? [gitLine] : [])
        ]);
        if (owner?.email) {
          setTimeout(() => window.location.href = `mailto:${owner.email}`, 500);
        }
        return;
      }
      if (cmd === 'help') {
        setLines((p) => [...p, echoLine, ...helpTextLines]);
        return;
      }
      if (cmd in ROUTES) {
        setLines((p) => [...p, echoLine, `> Navigating to ${cmd}...`]);
        document.getElementById(ROUTES[cmd])?.scrollIntoView({ behavior: 'smooth' });
        setTimeout(killTerminal, 500);
        return;
      }
      setLines((p) => [...p, echoLine, `> ERROR: unknown command '${raw}'. Type /help to see commands.`]);
      return;
    }

    if (isThinking) return;

    setLines((p) => [...p, echoLine]);
    setIsThinking(true);

    try {
      const res = await fetch('/api/public/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: raw, history: conversationRef.current })
      });

      if (!res.ok) throw new Error('SERVICE_BUSY');
      const data = await res.json();
      const reply = data.reply || 'No response.';

      conversationRef.current = [
        ...conversationRef.current,
        { role: 'user', parts: [{ text: raw }] },
        { role: 'model', parts: [{ text: reply }] },
      ];
      if (conversationRef.current.length > 12) {
        conversationRef.current = conversationRef.current.slice(-12);
      }
      const replyLines = reply.split('\n').filter(Boolean).map((l: string) => `  ${l}`);
      setLines((p: any) => [...p, `[VYP]`, ...replyLines]);
    } catch (err: any) {
      const msg =
        err.message === 'SERVICE_BUSY'
          ? 'This service is in high demand'
          : 'Something went wrong. Try again.';

      setLines((p: any) => [...p, `> ${msg}`]);
    } finally {
      setIsThinking(false);
      setTimeout(() => {
        if (!appsMode) inputRef.current?.focus();
      }, 10);
    }
  }, [activeSection, killTerminal, isThinking, appsMode, launchableApps]);

  const handleKey = useCallback((e: any) => {
    // 1. Apps Mode shortcut overrides
    if (appsMode) {
      if (e.key === 'Escape') {
        e.preventDefault();
        setAppsMode(false);
        setTimeout(() => inputRef.current?.focus(), 10);
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setAppSelectedIndex(prev => (prev > 0 ? prev - 1 : launchableApps.length - 1));
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setAppSelectedIndex(prev => (prev < launchableApps.length - 1 ? prev + 1 : 0));
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        const selectedProj = launchableApps[appSelectedIndex];
        if (selectedProj) {
          setLines(p => [...p, `> Launched ${selectedProj.title}`]);
          openAppWindow(selectedProj);
        }
        setAppsMode(false);
        return;
      }
      e.preventDefault();
      return;
    }

    // 2. Autocomplete suggestions overrides
    if (suggestions.length > 0 && !hideSuggestions) {
      if (e.key === 'Tab') {
        e.preventDefault();
        setInput(suggestions[suggestionIndex]);
        setHideSuggestions(true);
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        const nextIdx = suggestionIndex > 0 ? suggestionIndex - 1 : suggestions.length - 1;
        setSuggestionIndex(nextIdx);
        setInput(suggestions[nextIdx]);
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIdx = suggestionIndex < suggestions.length - 1 ? suggestionIndex + 1 : 0;
        setSuggestionIndex(nextIdx);
        setInput(suggestions[nextIdx]);
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        const toExecute = suggestions[suggestionIndex];
        executeCommand(toExecute);
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        setHideSuggestions(true);
        return;
      }
    }

    // 3. Command History overrides
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const hist = historyRef.current;
      if (!hist.length) return;
      const idx = Math.min(historyIndexRef.current + 1, hist.length - 1);
      historyIndexRef.current = idx;
      setInput(hist[hist.length - 1 - idx]);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndexRef.current <= 0) {
        historyIndexRef.current = -1;
        setInput('');
        return;
      }
      historyIndexRef.current -= 1;
      setInput(historyRef.current[historyRef.current.length - 1 - historyIndexRef.current]);
      return;
    }

    // 4. Standard Execute
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(input);
    }
  }, [appsMode, appSelectedIndex, openAppWindow, suggestions, suggestionIndex, hideSuggestions, input, executeCommand, launchableApps]);

  const outputFontSize = isMobile ? 12 : 13;

  const btnStyle = {
    top: hasClicked ? 'calc(100vh - 5rem)' : `${btnPos.top}vh`,
    left: hasClicked ? 'calc(100vw - 5rem)' : `${btnPos.left}vw`,
    boxShadow: '0 0 20px var(--clr-primary)',
    background: 'var(--clr-primary)',
    color: dark ? '#0f172a' : '#ffffff',
    transition: 'top 4s ease-in-out, left 4s ease-in-out, background-color 0.3s, box-shadow 0.3s',
  };

  if (!mounted) return null;

  return (
    <>
      <button
        onClick={handleClick}
        aria-label="Terminal Help"
        className={['fixed z-[9999] w-11 h-11 rounded-full flex items-center justify-center',
          'text-lg font-bold shadow-lg cursor-pointer select-none pointer-events-auto flex-col',
          hasClicked ? 'animate-bounce' : 'help-float'].join(' ')}
        style={btnStyle}
      >
        <span className="tracking-tighter">&gt;_</span>
        
        {!hasClicked && (
          <div className="absolute top-full mt-3 whitespace-nowrap pointer-events-none animate-pulse"
               style={{
                 background: 'var(--clr-primary)',
                 color: dark ? '#0f172a' : '#ffffff',
                 padding: '4px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: 'bold',
                 boxShadow: '0 0 10px var(--clr-primary)',
                 fontFamily: 'monospace'
               }}
          >
            press to catch me if you can
            <div style={{
              position: 'absolute', top: '-4px', left: '50%', transform: 'translateX(-50%) rotate(45deg)',
              width: '8px', height: '8px', background: 'var(--clr-primary)'
            }} />
          </div>
        )}
      </button>

      {open && (
        <DraggableWindow
          id="terminal"
          title="vyp — terminal — AI assistant"
          onClose={killTerminal}
          isActive={activeWindowId === 'terminal'}
          onFocus={focusTerminal}
          isMobile={isMobile}
          dark={dark}
          zIndexOffset={0}
        >
          <div
            onClick={focusTerminal}
            style={{
              flex: 1, overflowY: 'auto', padding: isMobile ? '8px 10px' : '12px 16px',
              fontFamily: 'monospace', fontSize: outputFontSize, lineHeight: 1.6,
              color: '#e5e7eb', scrollbarWidth: 'thin', scrollbarColor: '#444 transparent', cursor: 'text',
              display: 'flex', flexDirection: 'column'
            }}
          >
            {lines.map((line, i) => {
              const isError = line.startsWith('> ERROR:') || line.startsWith('> AI ERROR:');
              const isPrompt = line.startsWith('vyp:\\');
              const isNav = line.startsWith('> Navigating') || line.startsWith('> Closing') || line.startsWith('> Launching');
              const isAITag = line === '[VYP]';
              const isAIReply = line.startsWith('  ') && !isPrompt;
              const isBorder = line.startsWith('┌') || line.startsWith('│') || line.startsWith('├') || line.startsWith('└');
              const isHelp = helpTextLines.includes(line);

              let color = 'var(--clr-on-surface-variant)';
              if (isError) color = 'var(--clr-rose)';
              else if (isPrompt) color = 'var(--clr-primary)';
              else if (isNav) color = 'var(--clr-gold)';
              else if (isAITag) color = 'var(--clr-tertiary)';
              else if (isAIReply) color = 'var(--clr-on-surface)';
              else if (isBorder || isHelp) color = 'var(--clr-emerald)';

              const renderLine = (text: string) => {
                if (isAITag) return '▸ VYP assistant';
                const parts = text.split(/(\*\*.*?\*\*)/g);
                return parts.map((part, idx) => {
                  if (part.startsWith('**') && part.endsWith('**')) {
                    return <strong key={idx} style={{ color: 'var(--clr-primary)' }}>{part.slice(2, -2)}</strong>;
                  }
                  return <span key={idx}>{part}</span>;
                });
              };

              return (
                <p key={i} style={{ whiteSpace: 'pre-wrap', margin: 0, color }}>
                  {renderLine(line)}
                </p>
              );
            })}

            {isThinking && (
              <p style={{ margin: 0, color: 'var(--clr-tertiary)', fontSize: outputFontSize }} className="animate-pulse">
                ▸ VYP is thinking…
              </p>
            )}

            {bootDone && !isThinking && !appsMode && (
              <div style={{ display: 'flex', flexDirection: 'column', marginTop: 8 }}>
                {/* Quick Action Chips */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px', marginTop: '8px' }}>
                  {QUICK_ACTIONS.map((action, idx) => (
                    <button
                      key={idx}
                      onClick={() => executeCommand(action)}
                      style={{
                        padding: '4px 10px',
                        fontSize: '12px',
                        background: 'var(--clr-surface-container-high)',
                        color: 'var(--clr-primary)',
                        border: '1px solid var(--clr-outline)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        transition: 'background 0.2s'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.background = 'var(--clr-surface-container-highest)'}
                      onMouseOut={(e) => e.currentTarget.style.background = 'var(--clr-surface-container-high)'}
                    >
                      {action}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', margin: 0 }}>
                  <span style={{ color: 'var(--clr-primary)', flexShrink: 0, userSelect: 'none' }}>vyp:\{activeSection}&gt;&nbsp;</span>
                  <input
                    ref={inputRef} value={input}
                    onChange={handleInputChange}
                    onKeyDown={handleKey}
                    placeholder={input === '' ? 'Ask me anything (e.g. "What are your skills?")...' : ''}
                    style={{
                      flex: 1, background: 'transparent', border: 'none', outline: 'none', boxShadow: 'none',
                      color: 'var(--clr-on-surface)', fontFamily: 'inherit', fontSize: 'inherit',
                      lineHeight: 'inherit', caretColor: 'var(--clr-primary)', padding: 0, margin: 0, minWidth: 0,
                    }}
                    className="vyp-input focus:outline-none focus:ring-0 focus:border-transparent" 
                    spellCheck={false} autoComplete="off"
                  />
                </div>
                
                {suggestions.length > 0 && !hideSuggestions && (
                  <div style={{
                    marginTop: '8px', padding: '6px',
                    background: 'var(--clr-surface-container)',
                    border: '1px solid var(--clr-outline)', borderRadius: '6px',
                    display: 'flex', flexDirection: 'column', gap: '2px',
                    alignSelf: 'flex-start', minWidth: '250px'
                  }}>
                    {suggestions.map((s, idx) => (
                      <div key={s} 
                        style={{
                          padding: '4px 12px', fontSize: '13px', fontFamily: 'monospace',
                          color: idx === suggestionIndex ? 'var(--clr-primary)' : 'var(--clr-on-surface)',
                          background: idx === suggestionIndex ? 'var(--clr-surface-container-highest)' : 'transparent',
                          borderRadius: '4px', cursor: 'pointer'
                        }}
                        onClick={() => executeCommand(s)}
                      >
                        {s}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {appsMode && (
              <div style={{ marginTop: '8px', color: 'var(--clr-on-surface)', border: '1px solid var(--clr-outline)', padding: '8px', borderRadius: '4px' }}>
                <p style={{ margin: '0 0 8px 0', color: 'var(--clr-primary)', fontWeight: 'bold' }}>App Launcher (↑/↓ to navigate, Enter to select, Esc to exit)</p>
                <div style={{ display: 'flex', flexDirection: 'column', outline: 'none' }} tabIndex={0} onKeyDown={handleKey} ref={(el) => { if(el) el.focus(); }}>
                  {launchableApps.map((proj: any, idx: number) => (
                    <div 
                      key={proj._id} 
                      style={{
                        padding: '4px 8px',
                        cursor: 'pointer',
                        background: idx === appSelectedIndex ? 'var(--clr-surface-container-highest)' : 'transparent',
                        color: idx === appSelectedIndex ? 'var(--clr-primary)' : 'inherit',
                        borderLeft: idx === appSelectedIndex ? '3px solid var(--clr-primary)' : '3px solid transparent',
                        display: 'flex',
                        flexDirection: 'column'
                      }}
                      onClick={() => {
                        setAppSelectedIndex(idx);
                        openAppWindow(proj);
                        setAppsMode(false);
                      }}
                    >
                      <span style={{ fontWeight: idx === appSelectedIndex ? 'bold' : 'normal' }}>{proj.title}</span>
                      <span style={{ fontSize: '0.85em', opacity: 0.7 }}>{proj.subtitle}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {booting && (
              <p style={{ margin: 0, color: 'var(--clr-primary-container)', fontSize: 10 }} className="animate-pulse">
                booting…
              </p>
            )}

            <div ref={bottomRef} />
          </div>
        </DraggableWindow>
      )}

      {openAppWindows.map((app) => (
        <DraggableWindow
          key={app._id}
          id={app._id}
          title={app.title}
          onClose={() => closeAppWindow(app._id)}
          isActive={activeWindowId === app._id}
          onFocus={() => setActiveWindowId(app._id)}
          isMobile={isMobile}
          dark={dark}
          zIndexOffset={app.zIndex}
        >
          <ProjectAppIframe app={app} dark={dark} />
        </DraggableWindow>
      ))}
    </>
  );
}
