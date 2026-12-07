import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://luminawebworks.com"),
  title: "Lumina Webworks — websites and apps, one team",
  description:
    "Two people building websites and mobile apps for Indian founders. Design, build, deploy and care, from one team — not two vendors.",
  openGraph: {
    type: "website",
    siteName: "Lumina Webworks",
    locale: "en_IN",
    url: "/",
    title: "Lumina Webworks — websites and apps, one team",
    description:
      "Two people building websites and mobile apps for Indian founders. Design, build, deploy and care, from one team.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumina Webworks — websites and apps, one team",
    description:
      "Two people building websites and mobile apps for Indian founders.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${grotesk.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
