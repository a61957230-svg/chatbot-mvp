import './globals.css';

export const metadata = {
  title: 'Chatbot MVP',
  description: 'AI Chatbot with OpenRouter',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
