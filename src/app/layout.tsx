import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'METEORITE THREAT ASSESSMENT SYSTEM',
  description: 'Real-time global meteorite impact monitoring and threat assessment',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
