import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionProvider } from "@/components/MotionPrimitives";
import { PROFILE, SITE_URL, buildPersonJsonLd } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} — MCA Student & Developer Portfolio`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "Personal portfolio of Sattwik Sinha Mahapatra, an MCA student in Kolkata skilled in Java, Python, SQL, PostgreSQL, Power BI, Microsoft Excel, and computer science fundamentals.",
  keywords: [
    "Sattwik Sinha Mahapatra",
    "MCA Student",
    "Portfolio",
    "KIIT",
    "RCC Institute of Information Technology",
    "Java",
    "Python",
    "PostgreSQL",
    "SQL",
    "Power BI",
    "Microsoft Excel",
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
      "MCA student specializing in programming, relational databases, analytics (Power BI & Excel), and AI-driven problem solving.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Portfolio`,
    description:
      "MCA student skilled in Java, Python, SQL, PostgreSQL, Power BI, and computer science fundamentals.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const personJsonLd = buildPersonJsonLd();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-black text-foreground flex flex-col">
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
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
