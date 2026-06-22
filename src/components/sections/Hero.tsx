"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CLINIC } from "@/lib/constants";

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-white pt-16"
      aria-label="Welcome to B.Y. Speciality Dental Clinic"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">
              {CLINIC.location}
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
              {CLINIC.tagline}
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              We provide complete dental care for adults and children in a clean,
              comfortable clinic. From routine check-ups to implants and braces,
              our team explains every step so you know what to expect.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="#book">Book an Appointment</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#services">View Our Services</Link>
              </Button>
            </div>

            <div className="mt-10 space-y-3 border-t border-border pt-8">
              <a
                href={`tel:${CLINIC.phones[0].replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-sm text-foreground transition-colors hover:text-primary"
              >
                <Phone className="h-4 w-4 text-primary" />
                {CLINIC.phones[0]} · {CLINIC.phones[1]}
              </a>
              <div className="flex items-center gap-3 text-sm text-muted">
                <Clock className="h-4 w-4 text-primary" />
                {CLINIC.hours.weekdays}
              </div>
              <a
                href={CLINIC.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-primary"
              >
                <MapPin className="h-4 w-4 text-primary" />
                {CLINIC.location}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface sm:aspect-[5/6]">
              <Image
                src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&h=1000&fit=crop&crop=face"
                alt="Confident patient with a healthy smile at B.Y. Speciality Dental Clinic"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-xl border border-border bg-white p-5 shadow-sm sm:-bottom-6 sm:-left-6">
              <p className="text-2xl font-semibold text-primary">10+</p>
              <p className="text-sm text-muted">Years serving patients in Addis Ababa</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
