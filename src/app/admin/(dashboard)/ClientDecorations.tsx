"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

export default function ClientDecorations() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme, systemTheme } = useTheme();

  useEffect(() => {
    // 1. Parallax Sticker Effect
    const handleMouseMove = (e: MouseEvent) => {
      const stickers = document.querySelectorAll('.parallax-sticker');
      const mouseX = e.clientX;
      const mouseY = e.clientY;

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

    window.addEventListener('mousemove', handleMouseMove);

    // 2. Data Flow Particles
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const section = document.getElementById('connectivity-section');
    if (!section) return;

    const resize = () => {
      canvas.width = section.offsetWidth;
      canvas.height = section.offsetHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    const currentTheme = theme === 'system' ? systemTheme : theme;
    const isDark = currentTheme === 'dark';
    
    // Cyber-Nature particle colors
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
        this.x = canvas!.width * 0.85; // Start near root node / tree area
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

    let animationFrameId: number;

    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw(ctx);
      });
      animationFrameId = requestAnimationFrame(animateParticles);
    };
    animateParticles();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme, systemTheme]);

  // Render the canvas via portal to #connectivity-section if possible, or just render it directly and position absolute
  // In this case, we'll just render it directly so it needs to be placed inside the relative container
  return (
    <canvas 
      ref={canvasRef} 
      className="absolute top-0 left-0 w-full h-full pointer-events-none z-[5]"
    />
  );
}
