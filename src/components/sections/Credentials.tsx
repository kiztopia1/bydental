import { Section } from "@/components/ui/section";

const CREDENTIALS = [
  {
    title: "Licensed practitioners",
    detail: "All treating dentists hold valid Ethiopian dental licenses and professional registration.",
  },
  {
    title: "Ethiopian Dental Association",
    detail: "Our lead clinicians are active members of the Ethiopian Dental Association.",
  },
  {
    title: "Infection control standards",
    detail: "Instruments are sterilized after every patient. Disposable materials are used where required.",
  },
  {
    title: "Modern diagnostic tools",
    detail: "Digital X-rays and intraoral cameras help us diagnose accurately before treatment begins.",
  },
];

export default function Credentials() {
  return (
    <Section className="py-14 sm:py-16">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {CREDENTIALS.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-border bg-white p-6"
          >
            <h3 className="text-base font-semibold text-foreground">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
