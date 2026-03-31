export const navLinks = [
  { name: 'About', id: 'terminal' },
  { name: 'Stack', id: 'stack' },
  { name: 'Projects', id: 'projects' },
  { name: 'Validation', id: 'certs' },
  { name: 'Contact', id: 'contact' },
];

export const ROUTES = {
  about: 'terminal',
  stack: 'stack',
  projects: 'projects',
  validation: 'certs',
  contact: 'contact',
};

export const SECTION_IDS = ['terminal', 'stack', 'projects', 'certs', 'contact'];

export const ID_TO_NAME = {
  terminal: 'about',
  stack: 'stack',
  projects: 'projects',
  certs: 'validation',
  contact: 'contact',
};

export const HELP_TEXT = [
  '┌─ Navigation (/command to jump to section) ────────────┐',
  '│  /about       → scroll to About & Resume             │',
  '│  /stack       → scroll to Tech Stack                 │',
  '│  /projects    → scroll to Projects                   │',
  '│  /validation  → scroll to Certifications             │',
  '│  /contact     → scroll to Contact & Links            │',
  '├─ Terminal ─────────────────────────────────────────────┤',
  '│  /apps        → open interactive app launcher        │',
  '│  /clear       → clear terminal output                │',
  '│  /c           → close terminal window                │',
  '│  /help        → show this help                       │',
  '├─ AI Assistant ─────────────────────────────────────────┤',
  '│  Type anything without / → ask the AI about Vivek    │',
  '│  e.g.  what projects has vivek built?                │',
  '│  e.g.  how can i contact vivek?                      │',
  '└───────────────────────────────────────────────────────┘',
];
