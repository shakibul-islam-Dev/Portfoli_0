import { Fira_Code, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Shakibul Islam | Frontend Developer",
  description: "Portfolio of Shakibul Islam - MERN Stack & Next.js Expert",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body
        className={`${firaCode.variable} ${jetbrainsMono.variable} 
        font-sans bg-background text-foreground antialiased min-h-full flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
