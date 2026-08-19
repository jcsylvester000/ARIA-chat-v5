import type { Metadata } from "next";
import { Cantata_One, Poppins, Judson } from "next/font/google";
import "./globals.css";

// Headings — Cantata One
const cantataOne = Cantata_One({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: "400",
});

// Body — Poppins
const poppins = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

// Secondary — Judson
const judson = Judson({
  variable: "--font-secondary",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Aria V5 — Grid Assistant",
  description:
    "Aria V5: your strategic assistant for Philippine retail, real estate, and workforce intelligence.",
};

// Prevent a flash of the wrong theme before hydration.
const themeScript = `
(function() {
  try {
    var t = localStorage.getItem('aria-theme');
    if (t === 'dark' || (!t && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cantataOne.variable} ${poppins.variable} ${judson.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
