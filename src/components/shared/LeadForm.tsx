"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { services } from "@/data/services";

interface LeadFormProps {
  compact?: boolean;
}

export function LeadForm({ compact = false }: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle"
  );

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    // Connect this handler to your CRM, email service, or API route.
    window.setTimeout(() => setStatus("success"), 900);
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center justify-center rounded-2xl border border-signal-200 dark:border-signal-800 bg-signal-50 dark:bg-signal-900/20 px-6 py-14 text-center"
      >
        <CheckCircle2 className="h-10 w-10 text-signal-600 dark:text-signal-400" aria-hidden="true" />
        <h3 className="mt-4 font-display text-xl font-semibold text-ink-900 dark:text-paper">
          Request received
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-400 dark:text-ink-300">
          A strategist will reach out within one business day with next steps
          for your free consultation.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" htmlFor="lead-name">
          <input
            id="lead-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={inputClasses}
            placeholder="Your name"
          />
        </Field>
        <Field label="Work Email" htmlFor="lead-email">
          <input
            id="lead-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClasses}
            placeholder="you@company.com"
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Phone / WhatsApp" htmlFor="lead-phone">
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={inputClasses}
            placeholder="+91 90000 00000"
          />
        </Field>
        <Field label="Service Interested In" htmlFor="lead-service">
          <select id="lead-service" name="service" className={inputClasses} defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.shortName}>
                {s.shortName}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet — need guidance</option>
          </select>
        </Field>
      </div>

      {!compact && (
        <Field label="Website URL (optional)" htmlFor="lead-website">
          <input
            id="lead-website"
            name="website"
            type="text"
            className={inputClasses}
            placeholder="https://yourwebsite.com"
          />
        </Field>
      )}

      <Field label="Tell us about your goals" htmlFor="lead-message">
        <textarea
          id="lead-message"
          name="message"
          rows={compact ? 3 : 4}
          className={inputClasses}
          placeholder="What are you hoping to achieve in the next 6–12 months?"
        />
      </Field>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-signal-500 px-7 py-3.5 text-base font-semibold text-ink-950 transition-all hover:bg-signal-400 hover:-translate-y-0.5 hover:shadow-lift disabled:pointer-events-none disabled:opacity-60"
      >
        {status === "submitting" && (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        )}
        {status === "submitting" ? "Sending..." : "Request Free Consultation"}
      </button>
      <p className="text-xs text-ink-400 dark:text-ink-300">
        No spam, no obligation. We respond within one business day.
      </p>
    </form>
  );
}

const inputClasses =
  "w-full rounded-xl border border-ink-200 dark:border-ink-600 bg-white dark:bg-ink-900 px-4 py-3 text-sm text-ink-900 dark:text-paper placeholder:text-ink-300 dark:placeholder:text-ink-500 outline-none transition-colors focus:border-signal-500";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink-700 dark:text-ink-200">
        {label}
      </label>
      {children}
    </div>
  );
}
