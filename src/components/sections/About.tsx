import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { CLINIC_PHOTOS } from "@/lib/constants";

const TRUST_POINTS = [
  "Sterilized instruments and strict infection control protocols",
  "Modern digital X-rays and diagnostic equipment",
  "Clear treatment plans with upfront cost estimates",
  "Experienced specialists across general and specialty care",
  "Comfortable environment for children and anxious patients",
];

export default function About() {
  return (
    <Section id="about">
      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeader
            label="About Us"
            title="Dental care built on trust and clear communication"
            description="B.Y. Speciality Dental Clinic has served families in Addis Ababa for over a decade. We believe good dentistry starts with listening — understanding your concerns, explaining your options, and delivering care that lasts."
          />

          <ul className="space-y-4">
            {TRUST_POINTS.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                {point}
              </li>
            ))}
          </ul>

          <Button asChild className="mt-8">
            <Link href="#book">Schedule a Visit</Link>
          </Button>
        </div>

        <div className="space-y-4">
          {CLINIC_PHOTOS.map((photo, index) => (
            <div
              key={photo.alt}
              className={`relative overflow-hidden rounded-xl bg-surface ${
                index === 0 ? "aspect-[16/10]" : "aspect-[16/9]"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
