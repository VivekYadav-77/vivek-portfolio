/* ────────────────────────────────────────────────── */
/*  ⚙️  CONFIGURATION — - edit everything in this block */
/* ────────────────────────────────────────────────── */
export const CONFIG = {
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

export const DESKTOP_W = 1080;
export const DESKTOP_H = 656;
export const MINI_W = 680;
export const MINI_H = 420;
