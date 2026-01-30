import { Work_Sans } from "next/font/google";
import "./globals.css";

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
});

export const metadata = {
  title: "Random Jokes Generator App",
  description: "A fun random jokes app built with Next.js & Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={workSans.variable}>
      <body className="font-sans antialiased min-h-screen bg-gray-50">
        {children}
      </body>
    </html>
  );
}
