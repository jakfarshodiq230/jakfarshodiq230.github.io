import type { Metadata } from "next";
import { Inter, Source_Serif_4, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  weight: ["500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jakfarshodiq230.github.io"),
  title: "Jakfar Shodiq — Full Stack Software Engineer",
  description:
    "Curriculum Vitae & Portfolio of Jakfar Shodiq, Full Stack Software Engineer with 6+ years of experience in Golang, Laravel, Python, Vue.js, Next.js, Microservices, and Enterprise Systems.",
  keywords: [
    "Jakfar Shodiq",
    "Full Stack Software Engineer",
    "Golang",
    "Laravel",
    "Next.js",
    "Vue.js",
    "Python",
    "Microservices",
    "Pekanbaru",
    "CV",
  ],
  authors: [{ name: "Jakfar Shodiq", url: "https://github.com/jakfarshodiq230" }],
  openGraph: {
    title: "Jakfar Shodiq — Full Stack Software Engineer",
    description:
      "Full Stack Software Engineer with 6+ years of experience building enterprise software, Golang microservices, Laravel & Next.js systems.",
    url: "https://jakfarshodiq230.github.io",
    siteName: "Jakfar Shodiq",
    type: "website",
    locale: "id_ID",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('cv-theme');
    var theme = stored || 'light';
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {
    document.documentElement.classList.remove('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${sourceSerif.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
