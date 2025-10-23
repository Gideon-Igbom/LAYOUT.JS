// app/layout.js
import Link from "next/link";
// @ts-ignore: CSS import without type declarations
import "./globals.css";
import { ReactNode } from "react";
import { Header } from "./components/header";

export const metadata = {
  title: "Next.js Layout Example",
  description: "A shared layout example with header and footer",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
   <html>
      <body className="flex flex-col min-h-screen">
        <Header />
        {/* Main Content Area */}
        <main className="flex-grow max-w-5xl mx-auto p-6">{children}</main>
        {/* Footer */}
        <footer className="bg-gray-800 text-white text-center py-4 mt-8">
          <p>© {new Date().getFullYear()} My Next.js Site. All rights reserved.</p>
        </footer>
      </body>
</html>
);
}

