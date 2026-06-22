import { Section } from "@/components/ui/section";
import { STATS } from "@/lib/constants";

export default function Stats() {
  return (
    <Section background="surface" className="py-14 sm:py-16">
      <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center lg:text-left">
            <p className="text-3xl font-semibold text-primary sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
