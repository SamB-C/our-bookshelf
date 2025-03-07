import localFont from 'next/font/local';
import "./globals.css";

const myFont = localFont({ src: '../Assets/Cantarell.ttf'})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={myFont.className}>
      <body >
        {children}
      </body>
    </html>
  );
}
