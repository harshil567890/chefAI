import './globals.css';
import RootLayoutClient from './RootLayoutClient';

export const metadata = {
  title: 'ChefAI - AI Recipe Generator',
  description: "What's in your fridge? Let AI cook for you.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: 'dark' }}>
      <body>
        <RootLayoutClient>
          {children}
        </RootLayoutClient>
      </body>
    </html>
  );
}
