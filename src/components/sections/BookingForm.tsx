"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CLINIC, SERVICE_OPTIONS, TIME_SLOTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  preferredDate?: string;
  preferredTime?: string;
}

const initialForm: FormData = {
  fullName: "",
  phone: "",
  email: "",
  service: "",
  preferredDate: "",
  preferredTime: "",
  message: "",
};

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  } else if (data.fullName.trim().length < 2) {
    errors.fullName = "Name must be at least 2 characters.";
  }

  if (!data.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (!/^\+?[\d\s\-()]{8,}$/.test(data.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!data.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.service) {
    errors.service = "Please select a service.";
  }

  if (!data.preferredDate) {
    errors.preferredDate = "Please select a preferred date.";
  } else {
    const selected = new Date(data.preferredDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selected < today) {
      errors.preferredDate = "Please select a future date.";
    }
  }

  if (!data.preferredTime) {
    errors.preferredTime = "Please select a preferred time.";
  }

  return errors;
}

export default function BookingForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    // Simulate submission — replace with API route or email service
    await new Promise((resolve) => setTimeout(resolve, 800));

    setIsSubmitting(false);
    setSubmitted(true);
    setForm(initialForm);
  };

  const today = new Date().toISOString().split("T")[0];

  if (submitted) {
    return (
      <Section id="book" background="surface">
        <div className="mx-auto max-w-lg rounded-xl border border-border bg-white p-8 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
          <h2 className="mt-4 text-2xl font-semibold text-foreground">
            Appointment request received
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Thank you for booking with {CLINIC.name}. We will contact you within
            one business day to confirm your appointment. For urgent matters,
            please call{" "}
            <a
              href={`tel:${CLINIC.phones[0].replace(/\s/g, "")}`}
              className="font-medium text-primary hover:underline"
            >
              {CLINIC.phones[0]}
            </a>
            .
          </p>
          <Button
            className="mt-6"
            variant="outline"
            onClick={() => setSubmitted(false)}
          >
            Book another appointment
          </Button>
        </div>
      </Section>
    );
  }

  return (
    <Section id="book" background="surface">
      <SectionHeader
        label="Book Appointment"
        title="Schedule your visit"
        description="Fill in the form below and we will confirm your appointment by phone or email. All fields marked with * are required."
        align="center"
        className="mx-auto text-center"
      />

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto max-w-2xl rounded-xl border border-border bg-white p-6 sm:p-8"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2 sm:grid sm:grid-cols-2 sm:gap-6">
            <Field
              label="Full Name *"
              error={errors.fullName}
              className="sm:col-span-1"
            >
              <Input
                id="fullName"
                value={form.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                placeholder="Your full name"
                aria-invalid={!!errors.fullName}
              />
            </Field>

            <Field
              label="Phone Number *"
              error={errors.phone}
              className="sm:col-span-1"
            >
              <Input
                id="phone"
                type="tel"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                placeholder="+251 9XX XXX XXX"
                aria-invalid={!!errors.phone}
              />
            </Field>
          </div>

          <Field label="Email Address *" error={errors.email}>
            <Input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="you@email.com"
              aria-invalid={!!errors.email}
            />
          </Field>

          <Field label="Service Needed *" error={errors.service}>
            <Select
              value={form.service}
              onValueChange={(value) => updateField("service", value)}
            >
              <SelectTrigger aria-invalid={!!errors.service}>
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                {SERVICE_OPTIONS.map((service) => (
                  <SelectItem key={service} value={service}>
                    {service}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="Preferred Date *" error={errors.preferredDate}>
            <Input
              id="preferredDate"
              type="date"
              min={today}
              value={form.preferredDate}
              onChange={(e) => updateField("preferredDate", e.target.value)}
              aria-invalid={!!errors.preferredDate}
            />
          </Field>

          <Field label="Preferred Time *" error={errors.preferredTime}>
            <Select
              value={form.preferredTime}
              onValueChange={(value) => updateField("preferredTime", value)}
            >
              <SelectTrigger aria-invalid={!!errors.preferredTime}>
                <SelectValue placeholder="Select a time" />
              </SelectTrigger>
              <SelectContent>
                {TIME_SLOTS.map((time) => (
                  <SelectItem key={time} value={time}>
                    {time}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="Message (optional)" className="sm:col-span-2">
            <Textarea
              id="message"
              value={form.message}
              onChange={(e) => updateField("message", e.target.value)}
              placeholder="Tell us about your concern or any special requests"
              rows={4}
            />
          </Field>
        </div>

        <Button
          type="submit"
          size="lg"
          className="mt-8 w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Request Appointment"}
        </Button>

        <p className="mt-4 text-center text-xs text-muted">
          By submitting, you agree to be contacted by {CLINIC.name} regarding
          your appointment.
        </p>
      </form>
    </Section>
  );
}

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]/g, "-");
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={id.replace(/\*-/g, "").replace(/-$/, "")}>{label}</Label>
      {children}
      {error && (
        <p className="flex items-center gap-1.5 text-xs text-red-600" role="alert">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
