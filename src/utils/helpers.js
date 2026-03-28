import { CONFIG } from '../constants/helpWidget';

export const rand = (min, max) => Math.random() * (max - min) + min;
export const clampVW = (v) => Math.min(Math.max(v, 5), 80);
export const clampVH = (v) => Math.min(Math.max(v, 15), 75);

export const getBootLines = () => {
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
