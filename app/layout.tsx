import type { Metadata } from 'next';
import './globals.css';
import './mobile.css';
import './analytics.css';

export const metadata: Metadata = {
  title: 'SiteMeter | Capital Builders Portal',
  description: 'Construction progress reporting, forecasting, and executive dashboards.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
