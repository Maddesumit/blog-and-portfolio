import type { Metadata } from "next";
import { jetbrainsMono, inter } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sumit Madde | Data Engineering Portfolio",
  description: "Portfolio and blog of Sumit Madde, an aspiring Data Engineer specializing in ETL pipelines, data infrastructure, and analytics.",
  keywords: ["Data Engineering", "ETL", "SQL", "Python", "Apache Airflow", "Data Pipelines"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
