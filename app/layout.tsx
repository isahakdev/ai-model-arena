import './globals.css';

export const metadata = {
  title: 'AI Model Arena — Race & Cost Lab | এআই মডেল অ্যারেনা',
  description:
    'An interactive arena for the AI updates of 25 December 2026: DeepSeek V4.1 Flash vs GPT-6.3 Astra on score and cost, Tencent Hy4.1 flash, Gemini 4 in medicine, and more — with sources.',
};
export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#070a12' },
    { media: '(prefers-color-scheme: light)', color: '#f5f7fb' },
  ],
};

// Set theme before first paint so dark mode never flashes white.
const themeInit = `try{var t=localStorage.getItem('arena-theme-v1');document.documentElement.dataset.theme=(t==='light'?'light':'dark');}catch(e){document.documentElement.dataset.theme='dark';}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
