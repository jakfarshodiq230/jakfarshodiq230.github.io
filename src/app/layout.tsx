import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jakfarshodiq230.github.io"),
  title: "Jakfar Shodiq — Full Stack Software Engineer",
  description:
    "Interactive CV & Portfolio of Jakfar Shodiq, Full Stack Software Engineer with 6+ years of experience in Golang, Laravel, Python, Vue.js, Next.js, Microservices, and Enterprise Systems.",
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
    "Portfolio",
    "CV",
  ],
  authors: [{ name: "Jakfar Shodiq", url: "https://github.com/jakfarshodiq230" }],
  openGraph: {
    title: "Jakfar Shodiq — Full Stack Software Engineer",
    description:
      "6+ years building enterprise software, high-throughput Golang microservices, Laravel & Next.js ecosystems, and public service platforms.",
    url: "https://jakfarshodiq230.github.io",
    siteName: "Jakfar Shodiq CV",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jakfar Shodiq — Full Stack Software Engineer",
    description:
      "Full Stack Software Engineer | Golang, Laravel, Python, Vue.js, Next.js, Microservices & LDAP.",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('cv-theme');
    var theme = stored || 'dark';
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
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
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
