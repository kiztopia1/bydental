import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CLINIC } from "@/lib/constants";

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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: CLINIC.name,
  description:
    "Quality dental care for you and your family in Addis Ababa, Ethiopia.",
  url: "https://bydentalclinic.com",
  telephone: CLINIC.phones[0].replace(/\s/g, ""),
  email: CLINIC.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Addis Ababa",
    addressCountry: "ET",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "14:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
