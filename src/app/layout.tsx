import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abikrishnan M S | Data Scientist, AI/ML & Agentic AI Engineer",
  description:
    "Portfolio of Abikrishnan M S — M.Sc. Computer Science (Data Analytics) at Digital University Kerala. Building Agentic AI systems, RAG pipelines, Deep Learning models, and scalable PySpark & PostgreSQL data platforms.",
  openGraph: {
    title: "Abikrishnan M S | Data Scientist, AI/ML & Agentic AI Engineer",
    description:
      "Explore Agentic AI, RAG, Big Data (PySpark), and Machine Learning projects by Abikrishnan M S. Open to Data Science, AI/ML, and Agentic AI roles and internships.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abikrishnan M S | Data Scientist & Agentic AI Engineer",
    description:
      "Agentic AI systems, RAG pipelines, PySpark lakehouses, and ML forecasting projects.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
