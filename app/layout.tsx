import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhamad Fazri | Data Analyst • NLP Engineer • AI Researcher",

  description:
    "Portfolio of Muhamad Fazri. Data Analyst, NLP Engineer, and AI Researcher specializing in Machine Learning, Sentiment Analysis, and Natural Language Processing.",

  keywords: [
    "Muhamad Fazri",
    "Data Analyst",
    "NLP Engineer",
    "AI Researcher",
    "Machine Learning",
    "Deep Learning",
    "Sentiment Analysis",
    "IndoBERT",
    "Python",
  ],

  authors: [
    {
      name: "Muhamad Fazri",
    },
  ],

  openGraph: {
    title:
      "Muhamad Fazri | Data Analyst • NLP Engineer • AI Researcher",

    description:
      "Portfolio showcasing research projects, publications, and AI solutions.",

    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}