import Link from "next/link";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/constants";

export default function Services() {
  return (
    <Section id="services" background="surface">
      <SectionHeader
        label="Our Services"
        title="Complete dental care under one roof"
        description="We offer a full range of treatments for every stage of life. Each service includes a consultation where we assess your needs and recommend the right approach."
        align="center"
        className="mx-auto text-center"
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <article
            key={service.id}
            className="flex flex-col rounded-xl border border-border bg-white p-6 transition-shadow hover:shadow-sm"
          >
            <h3 className="text-lg font-semibold text-foreground">
              {service.title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
              {service.description}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-foreground">
              <span className="font-medium">Who it&apos;s for: </span>
              {service.forWho}
            </p>
            <Link
              href="#book"
              className="mt-5 text-sm font-medium text-primary transition-colors hover:text-primary-dark"
            >
              Book this service →
            </Link>
          </article>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-sm text-muted">
          Not sure which treatment you need? We can help during your consultation.
        </p>
        <Button asChild className="mt-4">
          <Link href="#book">Book a Consultation</Link>
        </Button>
      </div>
    </Section>
  );
}
