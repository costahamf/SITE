import './globals.css';
import { Toaster } from 'sonner';

export const metadata = {
  title: 'Recruiter Dashboard',
  description: 'Yandex Eda recruiter panel'
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
