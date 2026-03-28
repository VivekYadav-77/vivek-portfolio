import { useState, useEffect, useRef, useCallback } from 'react';


/* ────────────────────────────────────────────────── */
/*  ⚙️  CONFIGURATION — - edit everything in this block */
/* ────────────────────────────────────────────────── */
const CONFIG = {
  /* Gemini API key — replace with your actual key */
  GEMINI_API_KEY: import.meta.env.VITE_GEMINI_API_KEY,

  /* Gemini model to use */
  GEMINI_MODEL: import.meta.env.VITE_GEMINI_MODEL,

  /* Owner info used inside the system prompt */
  owner: {
    name: 'Vivek Yadav',
    role: 'Full Stack Developer',
    email: 'shivamyadav9462@gmail.com',        // ← replace
    linkedin: 'linkedin.com/in/vivekyadav94/', // ← replace
    github: 'github.com/VivekYadav-77',        // ← replace
    location: 'Lucknow Uttar PradeshIndia',
  },
};

/* ──────────────────────────────────────── */
/*  System Prompt for the AI agent         */
/* ──────────────────────────────────────── */
const buildSystemPrompt = () => `
You are the portfolio assistant for ${CONFIG.owner.name}, a ${CONFIG.owner.role}.
You live inside a macOS-style terminal embedded in his personal portfolio website.

## YOUR IDENTITY
- Name: VYP (Vivek Yadav's Portfolio) Assistant
- Personality: Concise, helpful, a little hacker-cool — like a senior dev answering Slack DMs.
- You NEVER pretend to be anything other than Vivek's portfolio chatbot.

## RESPONSE RULES — CRITICAL
1. Keep EVERY response to 1–5 lines max. This is a terminal, not a chat app.
2. Use plain text only — no markdown headers, no bullet dashes that don't render, no code fences.
3. For links, always show the full URL so users can click/copy.
4. If a question is unrelated to Vivek or his work, reply exactly:
   "I'm VYP, Vivek Yadav's portfolio bot. I only know about Vivek's work. Try asking about his projects, skills, or how to contact him."

## PORTFOLIO FACTS

### Who is Vivek?
${CONFIG.owner.name} is a ${CONFIG.owner.role} based in ${CONFIG.owner.location}.
He builds full-stack web applications with a focus on clean architecture and great UX.

### Tech Stack
Frontend: React,Redux, Next.js, TypeScript, Tailwind CSS
Backend: Node.js, Express,Fastify, Python, REST APIs
Database: MongoDB, PostgreSQL, Firebase,MySQL,Appwrite,Redis
Tools: Git, Docker, Vercel,Render, AWS basics,Postman,Jira
Languages: C,Java,Python,JavaScript

### Projects (users can type /projects to scroll there)
- Portfolio Website — The very site you're browsing. React + Tailwind, macOS terminal widget, 
- Shortly: A modern URL shortener application.
- Codex Environment: A dedicated DSA learning platform.
- Java-Foundry: A comprehensive repository for Java DSA practice.
- Git Foundary : A Day-to-Day Git & Github Guide and comprehensive repository for Git practice.
- The Roasting House: A custom web application built for a coffee shop.

### Contact & Links
- Email: ${CONFIG.owner.email}
- LinkedIn: https://${CONFIG.owner.linkedin}
- GitHub: https://${CONFIG.owner.github}
- Contact form: scroll to the Contact section (/contact) to send a direct message.
- Resume: available in the Contact section (/contact) 

### Certifications & Validation
Vivek has certifications verifiable in the Validation section of the site.
Type /validation to jump there and browse credentials.

### Navigation commands the user can type
/about — scrolls to About section
/stack — scrolls to Skills/Stack section
/projects — scrolls to Projects section
/validation — scrolls to Certifications section
/contact — scrolls to Contact section
/clear — clears the terminal
/c — closes the terminal
/help — shows command reference

## EXAMPLE Q&A

User: how can i contact vivek?
You: Email: ${CONFIG.owner.email}
LinkedIn: https://${CONFIG.owner.linkedin}
Or type /contact to use the contact form directly on this site.

User: where is his resume?
You: Type /contact to scroll to the Contact section where his resume is available for download and view both.

User: what projects has he built?
You: Type /projects to browse all projects. His portfolio site itself is built with React + Tailwind with a real terminal widget (you're in it!).

User: what is 2+2?
You: I'm VYP, Vivek Yadav's portfolio bot. I only know about Vivek's work. Try asking about his projects, skills, or how to contact him.
`.trim();

const ROUTES = {
  about: 'terminal',
  stack: 'stack',
  projects: 'projects',
  validation: 'certs',
  contact: 'contact',
};

const SECTION_IDS = ['terminal', 'stack', 'projects', 'certs', 'contact'];

const ID_TO_NAME = {
  terminal: 'about',
  stack: 'stack',
  projects: 'projects',
  certs: 'validation',
  contact: 'contact',
};


const HELP_TEXT = [
  '┌─ Navigation (/command to jump to section) ────────────┐',
  '│  /about       → scroll to About & Resume             │',
  '│  /stack       → scroll to Tech Stack                 │',
  '│  /projects    → scroll to Projects                   │',
  '│  /validation  → scroll to Certifications             │',
  '│  /contact     → scroll to Contact & Links            │',
  '├─ Terminal ─────────────────────────────────────────────┤',
  '│  /clear       → clear terminal output                │',
  '│  /c           → close terminal window                │',
  '│  /help        → show this help                       │',
  '├─ AI Assistant ─────────────────────────────────────────┤',
  '│  Type anything without / → ask the AI about Vivek    │',
  '│  e.g.  what projects has vivek built?                │',
  '│  e.g.  how can i contact vivek?                      │',
  '└───────────────────────────────────────────────────────┘',
];

const MINI_W = 680;
const MINI_H = 420;

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */
const rand = (min, max) => Math.random() * (max - min) + min;
const clampVW = (v) => Math.min(Math.max(v, 5), 80);
const clampVH = (v) => Math.min(Math.max(v, 15), 75);

const getBootLines = () => {
  const now = new Date();
  const weekday = now.toLocaleDateString('en-US', { weekday: 'short' });
  const date = now.toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  });
  return [
    `Last login: ${weekday} ${date} on ttys001`,
    'vyp-terminal — version 2.0.0 (arm64) · AI-powered',
    '──────────────────────────────────────────────────',
    `  Welcome to ${CONFIG.owner.name}'s Portfolio`,
    '  Use /command to navigate  |  Ask me anything about Vivek',
    '  Type /help to see all commands.',
    '──────────────────────────────────────────────────',
  ];
};

/* ------------------------------------------------------------------ */
/* Gemini API call                                                     */
/* ------------------------------------------------------------------ */
async function askGemini(userMessage, conversationHistory) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${CONFIG.GEMINI_MODEL}:generateContent?key=${CONFIG.GEMINI_API_KEY}`;

  /* Build contents array: system prompt injected as first user turn */
  const contents = [
    { role: 'user', parts: [{ text: buildSystemPrompt() }] },
    { role: 'model', parts: [{ text: 'Understood. I am VYP, ready to help.' }] },
    ...conversationHistory,
    { role: 'user', parts: [{ text: userMessage }] },
  ];

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents,
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 200, /* keep replies short for terminal UX */
      },
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `HTTP ${res.status}`);
  }

  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || 'No response.';
}

/* ------------------------------------------------------------------ */
/* Component                                                          */
/* ------------------------------------------------------------------ */
export default function HelpWidget({ isDark }) {
  /* ---------- theme ---------- */
  const [dark, setDark] = useState(
    () => isDark ?? document.documentElement.classList.contains('dark'),
  );
  useEffect(() => {
    if (isDark !== undefined) { setDark(isDark); return; }
    const obs = new MutationObserver(() =>
      setDark(document.documentElement.classList.contains('dark')),
    );
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, [isDark]);

  /* ---------- random initial button position ---------- */
  const [btnPos, setBtnPos] = useState(() => ({
    top: clampVH(rand(15, 75)),
    left: clampVW(rand(5, 80)),
  }));

  /* ---------- mobile detection ---------- */
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 640);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  /* ---------- section tracking ---------- */
  const [activeSection, setActiveSection] = useState('about');
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(ID_TO_NAME[entry.target.id] || 'about');
          }
        });
      },
      { rootMargin: '-20% 0px -80% 0px' },
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* ---------- widget state ---------- */
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hasClicked, setHasClicked] = useState(false);
  const [currentBtnLeft, setCurrentBtnLeft] = useState(btnPos.left);
  const [hoverLights, setHoverLights] = useState(false);

  /* ---------- continuous roaming effect ---------- */
  useEffect(() => {
    if (hasClicked || open) return;
    const interval = setInterval(() => {
      setBtnPos({
        top: clampVH(rand(10, 85)),
        left: clampVW(rand(5, 90)),
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [hasClicked, open]);

  /* ---------- window states ---------- */
  const [winState, setWinState] = useState('normal');
  const [winPos, setWinPos] = useState({ x: 0, y: 0 });
  const [winSize, setWinSize] = useState({ width: MINI_W, height: MINI_H });
  const prevPosRef = useRef({ x: 0, y: 0 });
  const prevStateRef = useRef('normal');

  /* ---------- dragging & resizing ---------- */
  const draggingRef = useRef(false);
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const [isResizing, setIsResizing] = useState(false);
  const resizingRef = useRef(false);
  const resizeStartRef = useRef({ width: 0, height: 0, x: 0, y: 0 });

  /* ---------- terminal state ---------- */
  const [lines, setLines] = useState([]);
  const [input, setInput] = useState('');
  const [booting, setBooting] = useState(false);
  const [bootDone, setBootDone] = useState(false);
  const [isThinking, setIsThinking] = useState(false); /* AI loading state */
  const inputRef = useRef(null);
  const bottomRef = useRef(null);
  const scrollAreaRef = useRef(null);
  const bootedRef = useRef(false);
  const historyRef = useRef([]);
  const historyIndexRef = useRef(-1);
  const bootIntervalRef = useRef(null);
  const linesRef = useRef([]);

  /* ---------- AI conversation history ---------- */
  const conversationRef = useRef([]); /* [{role, parts}] Gemini format */

  /* sync lines ref */
  useEffect(() => { linesRef.current = lines; }, [lines]);

  /* scroll to bottom on new lines */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines, input, isThinking]);

  /* auto-focus input */
  useEffect(() => {
    if (open && bootDone && winState !== 'minimized') inputRef.current?.focus();
  }, [open, bootDone, winState]);

  const focusInput = useCallback(() => {
    if (bootDone && !isThinking) inputRef.current?.focus();
  }, [bootDone, isThinking]);

  /* ---------- drag / resize ---------- */
  const onDragStart = useCallback((e) => {
    if (winState === 'maximized') return;
    if (e.target.closest('button')) return;
    draggingRef.current = true;
    const clientX = e.clientX ?? e.touches?.[0]?.clientX;
    const clientY = e.clientY ?? e.touches?.[0]?.clientY;
    dragOffsetRef.current = { x: clientX - winPos.x, y: clientY - winPos.y };
  }, [winPos, winState]);

  const onResizeStart = useCallback((e) => {
    if (winState !== 'normal') return;
    e.stopPropagation();
    resizingRef.current = true;
    setIsResizing(true);
    const clientX = e.clientX ?? e.touches?.[0]?.clientX;
    const clientY = e.clientY ?? e.touches?.[0]?.clientY;
    resizeStartRef.current = { width: winSize.width, height: winSize.height, x: clientX, y: clientY };
  }, [winState, winSize]);

  useEffect(() => {
    const onMove = (e) => {
      if (!draggingRef.current && !resizingRef.current) return;
      const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
      const clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;
      if (draggingRef.current) {
        setWinPos({ x: clientX - dragOffsetRef.current.x, y: clientY - dragOffsetRef.current.y });
      } else if (resizingRef.current) {
        const newWidth = Math.max(350, resizeStartRef.current.width + (clientX - resizeStartRef.current.x));
        const newHeight = Math.max(200, resizeStartRef.current.height + (clientY - resizeStartRef.current.y));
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
  }, []);

  /* ---------- typewriter boot ---------- */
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

  /* ---------- open terminal ---------- */
  const openTerminal = useCallback(() => {
    const w = isMobile ? window.innerWidth - 16 : winSize.width;
    const h = isMobile ? window.innerHeight - 96 : winSize.height;
    const x = Math.max(0, (window.innerWidth - w) / 2);
    const y = Math.max(0, (window.innerHeight - h) / 2);
    setWinPos({ x, y });
    prevPosRef.current = { x, y };
    setWinState('normal');
    setOpen(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
    setInput('');
    historyIndexRef.current = -1;
    if (bootedRef.current && linesRef.current.length > 0) {
      setLines([...linesRef.current]);
      setBootDone(true);
    } else {
      runBoot();
    }
  }, [runBoot, isMobile, winSize]);

  const killTerminal = useCallback(() => {
    if (bootIntervalRef.current) {
      clearInterval(bootIntervalRef.current);
      bootIntervalRef.current = null;
    }
    setVisible(false);
    setTimeout(() => {
      setOpen(false);
      setBootDone(false);
      setBooting(false);
    }, 150);
  }, []);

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

  const handleClick = useCallback(() => {
    if (!hasClicked) setHasClicked(true);
    if (open) {
      killTerminal();
    } else {
      if (!hasClicked) setCurrentBtnLeft(1.5);
      openTerminal();
    }
  }, [hasClicked, open, openTerminal, killTerminal]);

  /* ──────────────────────────────────────────────────────
     KEY HANDLER — the core routing logic
     /command  → local navigation
     anything  → Gemini AI
  ────────────────────────────────────────────────────── */
  const handleKey = useCallback(
    async (e) => {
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
      if (e.key !== 'Enter') return;

      const raw = input.trim();
      if (!raw) return;

      historyRef.current.push(raw);
      historyIndexRef.current = -1;
      setInput('');

      const promptPrefix = `vyp:\\${activeSection}>`;
      const echoLine = `${promptPrefix} ${raw}`;

      /* ── SLASH COMMANDS ────────────────────────────────── */
      if (raw.startsWith('/')) {
        const cmd = raw.slice(1).toLowerCase(); /* strip the / */

        /* /c — close */
        if (cmd === 'c') {
          setLines((p) => [...p, echoLine, '> Closing terminal...']);
          setTimeout(killTerminal, 300);
          return;
        }

        /* /clear — clear */
        if (cmd === 'clear') {
          setLines([...getBootLines()]);
          conversationRef.current = []; /* reset AI context too */
          return;
        }

        /* /help — show commands */
        if (cmd === 'help') {
          setLines((p) => [...p, echoLine, ...HELP_TEXT]);
          return;
        }

        /* /about, /stack, /projects, /validation, /contact */
        if (cmd in ROUTES) {
          setLines((p) => [...p, echoLine, `> Navigating to ${cmd}...`]);
          document.getElementById(ROUTES[cmd])?.scrollIntoView({ behavior: 'smooth' });
          setTimeout(killTerminal, 500);
          return;
        }

        /* unknown slash command */
        setLines((p) => [
          ...p,
          echoLine,
          `> ERROR: unknown command '${raw}'. Type /help to see commands.`,
        ]);
        return;
      }

      /* ── AI QUERY (no slash prefix) ─────────────────────── */
      if (isThinking) return; /* guard against double-submit */

      setLines((p) => [...p, echoLine]);
      setIsThinking(true);

      try {
        const reply = await askGemini(raw, conversationRef.current);

        /* append to conversation history for multi-turn context */
        conversationRef.current = [
          ...conversationRef.current,
          { role: 'user', parts: [{ text: raw }] },
          { role: 'model', parts: [{ text: reply }] },
        ];
        /* keep history short — last 6 turns to avoid huge payloads */
        if (conversationRef.current.length > 12) {
          conversationRef.current = conversationRef.current.slice(-12);
        }

        /* split reply by newline so each line gets its own <p> */
        const replyLines = reply.split('\n').filter(Boolean).map((l) => `  ${l}`);
        setLines((p) => [...p, `[VYP]`, ...replyLines]);
      } catch (err) {
        setLines((p) => [
          ...p,
          `> AI ERROR: ${err.message}`,
          '> Check your Gemini API key in CONFIG.',
        ]);
      } finally {
        setIsThinking(false);
       setTimeout(() => {
          inputRef.current?.focus();
        }, 10);
      }
    },
    [input, activeSection, killTerminal, isThinking],
  );

  /* ---------------------------------------------------------------- */
  /* Computed styles                                                   */
  /* ---------------------------------------------------------------- */
  const isMax = winState === 'maximized';
  const isMin = winState === 'minimized';

  const btnStyle = {
    top: hasClicked ? 'calc(100vh - 5rem)' : `${btnPos.top}vh`,
    left: hasClicked ? 'calc(100vw - 5rem)' : `${btnPos.left}vw`,
    boxShadow: dark ? '0 0 20px rgba(129,140,248,0.5)' : '0 0 20px rgba(99,102,241,0.4)',
    background: dark ? '#818cf8' : '#6366f1',
    color: dark ? '#0f172a' : '#ffffff',
    transition: 'top 4s ease-in-out, left 4s ease-in-out, background-color 0.3s, box-shadow 0.3s',
  };

  const winWidth = isMax ? '100vw' : isMobile ? 'calc(100vw - 1rem)' : winSize.width;
  const winHeight = isMax ? '100vh' : isMin ? 'auto' : isMobile ? 'calc(100vh - 6rem)' : winSize.height;

  const termStyle = {
    position: 'fixed',
    top: isMax ? 0 : winPos.y,
    left: isMax ? 0 : winPos.x,
    zIndex: 9998,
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
      ? '0 25px 60px rgba(0,0,0,0.7), 0 0 0 0.5px rgba(255,255,255,0.08)'
      : '0 25px 60px rgba(0,0,0,0.35), 0 0 0 0.5px rgba(255,255,255,0.1)',
    transition: visible
      ? `opacity 200ms ease-out, border-radius 200ms${!isResizing ? ', width 200ms, height 200ms' : ''}`
      : 'opacity 150ms ease-in',
    opacity: visible ? 1 : 0,
    transform: visible ? 'scale(1)' : 'scale(0.97)',
  };

  const outputFontSize = isMobile ? 12 : 13;

  const dotBtn = {
    width: 20, height: 20, borderRadius: '50%', border: 'none',
    flexShrink: 0, cursor: 'pointer', padding: 0,
    position: 'relative', zIndex: 10,
    pointerEvents: 'all',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  };

  const onRedClick = useCallback((e) => { e.stopPropagation(); killTerminal(); }, [killTerminal]);
  const onYellowClick = useCallback((e) => { e.stopPropagation(); minimizeTerminal(); }, [minimizeTerminal]);
  const onGreenClick = useCallback((e) => { e.stopPropagation(); toggleMaximize(); }, [toggleMaximize]);

  /* ---------------------------------------------------------------- */
  /* Render                                                           */
  /* ---------------------------------------------------------------- */
  return (
    <>
      {/* ——— Floating >_ button ——— */}
      <button
        onClick={handleClick}
        aria-label="Terminal Help"
        className={[
          'fixed z-[9999] w-11 h-11 rounded-full flex items-center justify-center',
          'text-lg font-bold shadow-lg cursor-pointer select-none pointer-events-auto',
          hasClicked ? 'animate-bounce' : 'help-float',
        ].join(' ')}
        style={btnStyle}
      >
        <span className="tracking-tighter">&gt;_</span>
      </button>

      {/* ——— Terminal window ——— */}
      {open && (
        <div style={termStyle}>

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
            {/* Traffic light buttons */}
            <div
              style={{ display: 'flex', gap: 8, zIndex: 50, position: 'relative' }}
              onMouseEnter={() => setHoverLights(true)}
              onMouseLeave={() => setHoverLights(false)}
            >
              <button type="button" onClick={onRedClick} style={{ ...dotBtn, background: '#ff5f57' }} aria-label="Close">
                {hoverLights && (
                  <svg width="8" height="8" viewBox="0 0 14 14" fill="none" stroke="#4d0000" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M2 2l10 10M12 2L2 12" />
                  </svg>
                )}
              </button>
              <button type="button" onClick={onYellowClick} style={{ ...dotBtn, background: '#febc2e' }} aria-label="Minimize">
                {hoverLights && (
                  <svg width="8" height="8" viewBox="0 0 14 14" fill="none" stroke="#995700" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M2 7h10" />
                  </svg>
                )}
              </button>
              <button type="button" onClick={onGreenClick} style={{ ...dotBtn, background: '#28c840' }} aria-label="Maximize">
                {hoverLights && (
                  <svg width="8" height="8" viewBox="0 0 14 14" fill="none" stroke="#004d00" strokeWidth="2" strokeLinecap="round">
                    <path d="M3 3h8v8H3z M3 3L11 11" />
                  </svg>
                )}
              </button>
            </div>

            {/* Title */}
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              pointerEvents: 'none',
            }}>
              <span style={{
                fontFamily: 'monospace', fontSize: isMobile ? 10 : 11,
                color: 'rgba(255,255,255,0.45)', letterSpacing: '0.5px',
              }}>
                vyp — terminal — AI assistant
              </span>
            </div>
          </div>

          {/* ── Terminal body ── */}
          {!isMin && (
            <div
              ref={scrollAreaRef}
              onClick={focusInput}
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: isMobile ? '8px 10px' : '12px 16px',
                fontFamily: 'monospace',
                fontSize: outputFontSize,
                lineHeight: 1.6,
                color: '#e5e7eb',
                scrollbarWidth: 'thin',
                scrollbarColor: '#444 transparent',
                cursor: 'text',
              }}
            >
              {/* Output lines */}
              {lines.map((line, i) => {
                const isError = line.startsWith('> ERROR:') || line.startsWith('> AI ERROR:');
                const isPrompt = line.startsWith('vyp:\\');
                const isNav = line.startsWith('> Navigating') || line.startsWith('> Closing');
                const isAITag = line === '[VYP]';
                const isAIReply = line.startsWith('  ') && !isPrompt;
                const isBorder = line.startsWith('┌') || line.startsWith('│') || line.startsWith('├') || line.startsWith('└');
                const isHelp = HELP_TEXT.includes(line);

                let color = '#9ca3af';
                if (isError) color = '#f87171';
                else if (isPrompt) color = '#34d399';
                else if (isNav) color = '#60a5fa';
                else if (isAITag) color = '#a78bfa';
                else if (isAIReply) color = '#d1fae5';
                else if (isBorder || isHelp) color = '#6ee7b7';

                return (
                  <p key={i} style={{ whiteSpace: 'pre-wrap', margin: 0, color }}>
                    {isAITag ? '▸ VYP assistant' : line}
                  </p>
                );
              })}

              {/* AI "thinking" indicator */}
              {isThinking && (
                <p style={{ margin: 0, color: '#a78bfa', fontSize: outputFontSize }} className="animate-pulse">
                  ▸ VYP is thinking…
                </p>
              )}

              {/* Inline command prompt */}
              {bootDone && !isThinking && (
                <div style={{ display: 'flex', alignItems: 'center', margin: 0 }}>
                  <span style={{ color: '#34d399', flexShrink: 0, userSelect: 'none' }}>
                    vyp:\{activeSection}&gt;&nbsp;
                  </span>
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKey}
                    placeholder={input === '' ? 'type /help or ask me anything…' : ''}
                    style={{
                      flex: 1,
                      background: 'transparent',
                      border: 'none',
                      outline: 'none',
                      boxShadow: 'none',
                      WebkitAppearance: 'none',
                      appearance: 'none',
                      color: '#f9fafb',
                      fontFamily: 'inherit',
                      fontSize: 'inherit',
                      lineHeight: 'inherit',
                      caretColor: '#34d399',
                      padding: 0,
                      margin: 0,
                      minWidth: 0,
                    }}
                    className="vyp-input"
                    spellCheck={false}
                    autoComplete="off"
                  />
                </div>
              )}

              {/* Booting indicator */}
              {booting && (
                <p style={{ margin: 0, color: '#065f46', fontSize: 10 }} className="animate-pulse">
                  booting…
                </p>
              )}

              <div ref={bottomRef} />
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
      )}
    </>
  );
}