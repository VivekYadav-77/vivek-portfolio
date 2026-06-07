"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

export default function ClientDecorations() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorTrailRef = useRef<HTMLDivElement>(null);
  const { theme, systemTheme } = useTheme();

  useEffect(() => {
    // 1. Mouse Move Handlers (Cursor, Parallax, Magnetic)
    let trailX = 0;
    let trailY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Update Cursor Dot instantly
      if (cursorDotRef.current) {
        cursorDotRef.current.style.left = `${mouseX}px`;
        cursorDotRef.current.style.top = `${mouseY}px`;
      }

      // Parallax Sticker Effect
      const stickers = document.querySelectorAll('.parallax-sticker');
      stickers.forEach(sticker => {
        const speedAttr = sticker.getAttribute('data-speed');
        const speed = speedAttr ? parseFloat(speedAttr) : 0.05;
        const x = (window.innerWidth - mouseX * speed) / 50;
        const y = (window.innerHeight - mouseY * speed) / 50;
        
        const el = sticker as HTMLElement;
        if (el.classList.contains('float-animation')) {
          el.style.transform = `translate(${x}px, ${y}px) rotate(12deg)`;
        } else {
          el.style.transform = `translate(${x}px, ${y}px)`;
        }
      });
    };

    // Magnetic Buttons using Event Delegation (for dynamic elements)
    const handleMagneticMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const btn = target.closest('.admin-btn') as HTMLElement;
      if (btn) {
        const rect = btn.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distanceX = e.clientX - centerX;
        const distanceY = e.clientY - centerY;
        
        // Magnet strength (pull)
        const pullX = distanceX * 0.2;
        const pullY = distanceY * 0.2;
        
        btn.style.transform = `translate(${pullX}px, ${pullY}px)`;
      }
    };

    const handleMagneticLeave = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const btn = target.closest('.admin-btn') as HTMLElement;
      if (btn) {
        btn.style.transform = `translate(0px, 0px)`;
      }
    };

    // Event Delegation for hover states (Cursor)
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName.toLowerCase() === 'button' || target.tagName.toLowerCase() === 'a' || target.closest('button') || target.closest('a') || target.classList.contains('admin-btn')) {
        cursorDotRef.current?.classList.add('hovering');
        cursorTrailRef.current?.classList.add('hovering');
      }
    };
    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName.toLowerCase() === 'button' || target.tagName.toLowerCase() === 'a' || target.closest('button') || target.closest('a') || target.classList.contains('admin-btn')) {
        cursorDotRef.current?.classList.remove('hovering');
        cursorTrailRef.current?.classList.remove('hovering');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousemove', handleMagneticMove);
    window.addEventListener('mouseout', handleMagneticLeave);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);

    // Trail Animation loop
    let animationFrameId: number;
    const animateTrail = () => {
      // Interpolate trail position
      trailX += (mouseX - trailX) * 0.15;
      trailY += (mouseY - trailY) * 0.15;
      
      if (cursorTrailRef.current) {
        // We use transform translate instead of top/left for performance, but top/left is easier given we translate -50% -50%
        cursorTrailRef.current.style.left = `${trailX}px`;
        cursorTrailRef.current.style.top = `${trailY}px`;
      }
      
      animationFrameId = requestAnimationFrame(animateTrail);
    };
    animateTrail();

    // 2. Data Flow Particles
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const section = document.getElementById('connectivity-section');
        if (section) {
          const resize = () => {
            canvas.width = section.offsetWidth;
            canvas.height = section.offsetHeight;
          };
          window.addEventListener('resize', resize);
          resize();

          const currentTheme = theme === 'system' ? systemTheme : theme;
          const isDark = currentTheme === 'dark';
          
          const colors = ['#00ffc2', '#ff10f0', '#fff000', isDark ? '#ffffff' : '#000000'];
          const particles: Particle[] = [];

          class Particle {
            x!: number;
            y!: number;
            size!: number;
            speedX!: number;
            speedY!: number;
            life!: number;
            color!: string;

            constructor() {
              this.reset();
            }
            reset() {
              this.x = canvas!.width * 0.85; 
              this.y = canvas!.height * 0.8;
              this.size = Math.random() * 4 + 2;
              this.speedX = (Math.random() - 1) * 3;
              this.speedY = (Math.random() - 1) * 3;
              this.life = Math.random() * 100 + 50;
              this.color = colors[Math.floor(Math.random() * colors.length)];
            }
            update() {
              this.x += this.speedX;
              this.y += this.speedY;
              this.life--;
              if (this.life <= 0) this.reset();
            }
            draw(context: CanvasRenderingContext2D) {
              context.fillStyle = this.color;
              context.fillRect(this.x, this.y, this.size, this.size);
              context.strokeStyle = isDark ? 'rgba(255,255,255,0.2)' : '#000';
              context.lineWidth = 1;
              context.strokeRect(this.x, this.y, this.size, this.size);
            }
          }

          for (let i = 0; i < 30; i++) {
            particles.push(new Particle());
          }

          const animateParticles = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
              p.update();
              p.draw(ctx);
            });
            requestAnimationFrame(animateParticles);
          };
          animateParticles();
        }
      }
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousemove', handleMagneticMove);
      window.removeEventListener('mouseout', handleMagneticLeave);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme, systemTheme]);

  return (
    <>
      {/* Custom Cursor */}
      <div className="cyber-cursor-dot" ref={cursorDotRef}></div>
      <div className="cyber-cursor-trail" ref={cursorTrailRef}></div>

      {/* Particle Canvas */}
      <canvas 
        ref={canvasRef} 
        className="absolute top-0 left-0 w-full h-full pointer-events-none z-[5]"
      />
    </>
  );
}
