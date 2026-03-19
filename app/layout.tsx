import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marc Duval — Notes",
  description: "Articles et notes publiées par Marc Duval",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-white text-gray-900 antialiased">
        <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
          <div className="mx-auto max-w-4xl px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-indigo-600">
              Marc Duval
            </Link>
            <nav className="flex gap-6 text-sm font-medium text-gray-600">
              <Link href="/" className="hover:text-indigo-600">
                Notes
              </Link>
              <Link href="/about" className="hover:text-indigo-600">
                A propos
              </Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="border-t border-gray-200 py-6 text-center text-sm text-gray-400">
          Propulse par{" "}
          <a
            href="https://zoddev.site"
            className="text-indigo-500 hover:underline"
          >
            ZodBack
          </a>
        </footer>
      </body>
    </html>
  );
}
