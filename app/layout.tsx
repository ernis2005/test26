import type { Metadata } from 'next';
import { Sidebar } from '@/components/Sidebar/Sidebar';
import '@/styles/globals.scss';

export const metadata: Metadata = {
  title: 'Medical Appointments',
  description: 'Manage doctor appointments',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>
        <div style={{ display: 'flex' }}>
          <Sidebar />
          <main style={{ marginLeft: '250px', width: '100%', minHeight: '100vh', backgroundColor: '#ffffff' }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
