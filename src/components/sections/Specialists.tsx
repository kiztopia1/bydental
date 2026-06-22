import Image from "next/image";
import { Award, GraduationCap } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { SPECIALISTS } from "@/lib/constants";

export default function Specialists() {
  return (
    <Section id="specialists">
      <SectionHeader
        label="Our Team"
        title="Meet our dental specialists"
        description="Our clinicians are qualified, experienced, and committed to continuing education. You will always know who is treating you and why."
        align="center"
        className="mx-auto text-center"
      />

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {SPECIALISTS.map((specialist) => (
          <article
            key={specialist.name}
            className="overflow-hidden rounded-xl border border-border bg-white"
          >
            <div className="relative aspect-[4/5] bg-surface">
              <Image
                src={specialist.image}
                alt={`${specialist.name}, ${specialist.role}`}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-foreground">
                {specialist.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-primary">
                {specialist.role}
              </p>
              <p className="mt-1 text-sm text-muted">
                {specialist.experience} experience
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {specialist.bio}
              </p>
              <div className="mt-5 space-y-2">
                <div className="flex items-start gap-2 text-sm text-muted">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{specialist.qualifications.join(" · ")}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-muted">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{specialist.certifications.join(" · ")}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
