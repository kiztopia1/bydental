import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { CLINIC } from "@/lib/constants";

export default function Contact() {
  return (
    <Section id="contact">
      <SectionHeader
        label="Contact"
        title="Visit us or get in touch"
        description="We are located in Addis Ababa and welcome walk-in inquiries during office hours. For appointments, booking online or by phone is recommended."
        align="center"
        className="mx-auto text-center"
      />

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            <h3 className="text-base font-semibold text-foreground">
              Contact Details
            </h3>
            <ul className="mt-5 space-y-4">
              {CLINIC.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-primary"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-primary" />
                    {phone}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${CLINIC.email}`}
                  className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-primary"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  {CLINIC.email}
                </a>
              </li>
              <li>
                <a
                  href={CLINIC.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-primary"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-primary" />
                  {CLINIC.location}
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-surface p-6">
            <h3 className="text-base font-semibold text-foreground">
              Opening Hours
            </h3>
            <ul className="mt-5 space-y-3">
              <li className="flex items-start gap-3 text-sm text-muted">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {CLINIC.hours.weekdays}
              </li>
              <li className="flex items-start gap-3 text-sm text-muted">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {CLINIC.hours.saturday}
              </li>
              <li className="flex items-start gap-3 text-sm text-muted">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {CLINIC.hours.sunday}
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-surface p-6">
            <h3 className="text-base font-semibold text-foreground">
              Quick Contact
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${CLINIC.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border bg-white px-4 py-2 text-sm text-muted transition-colors hover:border-primary hover:text-primary"
              >
                WhatsApp
              </a>
              <a
                href={CLINIC.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border bg-white px-4 py-2 text-sm text-muted transition-colors hover:border-primary hover:text-primary"
              >
                Telegram
              </a>
              <a
                href={CLINIC.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border bg-white px-4 py-2 text-sm text-muted transition-colors hover:border-primary hover:text-primary"
              >
                Facebook
              </a>
              <a
                href={CLINIC.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border bg-white px-4 py-2 text-sm text-muted transition-colors hover:border-primary hover:text-primary"
              >
                Instagram
              </a>
              <a
                href={CLINIC.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border bg-white px-4 py-2 text-sm text-muted transition-colors hover:border-primary hover:text-primary"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-border">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.7876!2d38.7578!3d8.9806!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwNTgnNTAuMiJOIDM4wrA0NScyOC4xIkU!5e0!3m2!1sen!2set!4v1710000000000!5m2!1sen!2set"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: "400px" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="B.Y. Speciality Dental Clinic location on Google Maps"
          />
          <div className="border-t border-border bg-white p-4">
            <a
              href={CLINIC.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-primary transition-colors hover:text-primary-dark"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
