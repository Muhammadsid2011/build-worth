import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "../providers/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "BuildWorth - AI Salary Predictor",
  description:
    "AI-powered salary predictions for engineers and technology professionals worldwide.",
  keywords:
    "salary calculator, salary predictor, engineer salary, IT salary, AI salary",
  authors: [{ name: "BuildWorth" }],
  openGraph: {
    title: "BuildWorth - Discover Your True Market Worth",
    description:
      "AI-powered salary predictions for engineers and technology professionals worldwide.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <link rel="icon" href="/favicon.png" />
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
