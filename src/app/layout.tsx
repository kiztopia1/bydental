import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "B.Y. Speciality Dental Clinic | Quality Dental Care in Addis Ababa",
  description:
    "B.Y. Speciality Dental Clinic in Addis Ababa offers general dentistry, implants, braces, whitening, and emergency care. Book your appointment today.",
  keywords: [
    "dental clinic Addis Ababa",
    "dentist Ethiopia",
    "dental implants Addis Ababa",
    "teeth whitening Ethiopia",
    "orthodontics braces Addis Ababa",
    "B.Y. Dental Clinic",
  ],
  openGraph: {
    title: "B.Y. Speciality Dental Clinic | Addis Ababa",
    description:
      "Quality dental care for you and your family. General dentistry, cosmetic treatments, implants, and orthodontics.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
