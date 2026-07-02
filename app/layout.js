import { AuthProvider } from './context/AuthContext';
import './globals.css';

export const metadata = {
  title: 'Task Manager',
  description: 'Full-stack task manager',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}