import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Section, SectionHeader } from "@/components/ui/section";
import { FAQS } from "@/lib/constants";

export default function FAQ() {
  return (
    <Section id="faq" background="surface">
      <SectionHeader
        label="FAQs"
        title="Common questions from patients"
        description="If your question is not answered here, call us or send a message. We are happy to help before your visit."
        align="center"
        className="mx-auto text-center"
      />

      <Accordion
        type="single"
        collapsible
        className="mx-auto max-w-3xl rounded-xl border border-border bg-white px-6"
      >
        {FAQS.map((faq, index) => (
          <AccordionItem key={faq.question} value={`item-${index}`}>
            <AccordionTrigger>{faq.question}</AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
