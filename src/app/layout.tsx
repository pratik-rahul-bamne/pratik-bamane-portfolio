import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pratik | AI & Data Science Portfolio",
  description: "AI Engineer & Data Science student building intelligent systems, ML pipelines, and agentic AI applications. Explore projects in Machine Learning, Generative AI, and Data Engineering.",
  keywords: ["AI Engineer", "Data Science", "Machine Learning", "Portfolio", "Pratik", "LangChain", "RAG", "Python"],
  openGraph: {
    title: "Pratik | AI Command Center Portfolio",
    description: "Building AI Systems, Data Pipelines & Intelligent Applications",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
