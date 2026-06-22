import Image from "next/image";
import { Section, SectionHeader } from "@/components/ui/section";
import { GALLERY } from "@/lib/constants";

export default function Gallery() {
  return (
    <Section id="gallery" background="surface">
      <SectionHeader
        label="Results"
        title="Before and after treatment gallery"
        description="These examples show the type of results our patients achieve. Individual outcomes depend on your starting condition and treatment plan."
        align="center"
        className="mx-auto text-center"
      />

      <div className="space-y-12">
        {GALLERY.map((item) => (
          <article key={item.title}>
            <h3 className="mb-4 text-center text-lg font-semibold text-foreground">
              {item.title}
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-white">
                  <Image
                    src={item.before}
                    alt={`${item.title} — before treatment`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>
                <p className="mt-2 text-center text-sm font-medium text-muted">
                  Before
                </p>
              </div>
              <div>
                <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-white">
                  <Image
                    src={item.after}
                    alt={`${item.title} — after treatment`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>
                <p className="mt-2 text-center text-sm font-medium text-muted">
                  After
                </p>
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-muted">{item.note}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
