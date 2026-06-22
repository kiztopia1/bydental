import Link from "next/link";
import { Star, ExternalLink } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { CLINIC } from "@/lib/constants";

export default function GoogleReviews() {
  return (
    <Section id="reviews">
      <SectionHeader
        label="Patient Reviews"
        title="See what patients say on Google"
        description="We value honest feedback. Read verified reviews from patients who have visited our clinic, or share your own experience after your appointment."
        align="center"
        className="mx-auto text-center"
      />

      <div className="mx-auto max-w-xl rounded-xl border border-border bg-surface p-8 text-center">
        <div className="flex items-center justify-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className="h-6 w-6 fill-primary text-primary"
              aria-hidden="true"
            />
          ))}
        </div>
        <p className="mt-4 text-3xl font-semibold text-foreground">4.8 / 5</p>
        <p className="mt-2 text-sm text-muted">
          Based on Google Reviews from patients at {CLINIC.name}
        </p>
        <p className="mt-6 text-sm leading-relaxed text-muted">
          We do not publish unverified testimonials on this website. Google
          Reviews provide an independent record of patient experiences. Visit our
          Google listing to read recent reviews and leave your own.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild>
            <a
              href={CLINIC.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read Google Reviews
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link href="#book">Book Your Visit</Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
