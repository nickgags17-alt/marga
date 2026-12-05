import type { Metadata } from "next";
import { Bricolage_Grotesque, Source_Sans_3 } from "next/font/google";
import "./globals.css";

// Fonts: Next.js downloads them for you. The "variable" names are used in globals.css.
const headingFont = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-heading",
});

const bodyFont = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-body",
});

// Text shown in the browser tab and in search results
export const metadata: Metadata = {
  title: "Elaine Margaret Garcia | Web Developer",
  description:
    "Portfolio of Elaine Margaret Garcia, a BSIT student and aspiring web developer in Davao City.",
};

// Runs before the page appears, so dark mode does not flash white on reload.
// It reads the saved theme, or the computer's own setting.
const themeScript = `
  try {
    var theme = localStorage.getItem("theme");
    if (!theme) {
      theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {}
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // suppressHydrationWarning is needed because themeScript changes <html> before React loads
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
