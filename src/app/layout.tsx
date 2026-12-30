import { CustomCursor } from "@/components/CustomCursor";
import { MotionProvider } from "@/components/MotionPrimitives";
import { PROFILE, SITE_URL, buildPersonJsonLd } from "@/data/portfolio";
import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Geist,
  Geist_Mono,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} — MCA Student & Developer Portfolio`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "Personal portfolio of Sattwik Sinha Mahapatra, an MCA student in Kolkata skilled in Java, Python, HTML, CSS, JavaScript, PostgreSQL, MySQL, Oracle, Docker, and CS fundamentals.",
  keywords: [
    "Sattwik Sinha Mahapatra",
    "MCA Student",
    "Portfolio",
    "KIIT",
    "RCC Institute of Information Technology",
    "Java",
    "Python",
    "HTML",
    "CSS",
    "JavaScript",
    "PostgreSQL",
    "MySQL",
    "Oracle",
    "Docker",
    "Kolkata",
  ],
  authors: [{ name: PROFILE.name }],
  creator: PROFILE.name,
  icons: {
    icon: [
      { url: "/images/favicon.png?v=2", type: "image/png", sizes: "128x128" },
      { url: "/favicon.ico?v=2", type: "image/x-icon" },
    ],
    shortcut: "/images/favicon.png?v=2",
    apple: [
      {
        url: "/images/apple-touch-icon.png?v=2",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: `${PROFILE.name} Portfolio`,
    title: `${PROFILE.name} — MCA Student & Developer Portfolio`,
    description:
      "MCA student with strong CS fundamentals (DSA, OOP, DBMS, OS, Networking) and hands-on responsive web development experience.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Portfolio`,
    description:
      "MCA student skilled in Java, Python, HTML/CSS/JS, PostgreSQL, MySQL, Oracle, and Docker.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: SITE_URL,
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    var theme = stored === 'light' || stored === 'dark' ? stored : 'dark';
    var root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  const personJsonLd = buildPersonJsonLd();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${spaceGrotesk.variable} ${geistMono.variable} ${bricolage.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground flex flex-col">
        <script
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-foreground focus:px-3.5 focus:py-2 focus:text-xs focus:font-medium focus:text-background"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <MotionProvider>
          <CustomCursor />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
