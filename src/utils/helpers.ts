export const rand = (min: number, max: number) => Math.random() * (max - min) + min;
export const clampVW = (v: number) => Math.min(Math.max(v, 5), 80);
export const clampVH = (v: number) => Math.min(Math.max(v, 15), 75);

export const getBootLines = (ownerName: string = "Vivek") => {
  const now = new Date();
  const weekday = now.toLocaleDateString('en-US', { weekday: 'short' });
  const date = now.toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  });
  return [
    `Last login: ${weekday} ${date} on ttys001`,
    'vyp-terminal — version 2.0.0 (arm64) · AI-powered',
    '──────────────────────────────────────────────────',
    `  Welcome to ${ownerName}'s Portfolio`,
    '  Use /command to navigate  |  Ask me anything about Vivek',
    '  Type /help to see all commands.',
    '──────────────────────────────────────────────────',
  ];
};
export const getDownloadUrl = (url: string | undefined): string => {
  if (!url) return '';
  return url;
};

export const triggerDownload = async (url: string | undefined, filename: string = 'Resume.pdf') => {
  if (!url) return;
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    const blobUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(blobUrl);
  } catch (error) {
    console.error('Download failed, opening in new tab', error);
    window.open(url, '_blank');
  }
};
