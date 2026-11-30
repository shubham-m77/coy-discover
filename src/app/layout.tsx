import type { Metadata } from "next";
import "./globals.css";
import BottomNav from "../../components/BottomNav"; 

export const metadata: Metadata = {
  title: "Coy — meaningful connections",
  description: "Discover meaningful connections, one introduction at a time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <BottomNav />
      </body>
    </html>
  );
}
