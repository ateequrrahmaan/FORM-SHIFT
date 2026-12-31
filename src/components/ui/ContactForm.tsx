"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { studioConfig } from "@/lib/config";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "delivered"; message: string }
  | { status: "unconfigured"; message: string; mailtoHref: string }
  | { status: "error"; message: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your full name.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.message.trim()) {
    errors.message = "Please tell us a bit about your project or idea.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({
    status: "idle",
  });

  function handleChange(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submission.status !== "idle" && submission.status !== "submitting") {
      setSubmission({ status: "idle" });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmission({ status: "submitting" });

    try {
      const response = await fetch(studioConfig.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
      };

      if (response.ok && data.ok && data.configured) {
        setSubmission({
          status: "delivered",
          message:
            data.message ||
            "Thank you. Your inquiry has been received by our studio.",
        });
        setValues({ name: "", email: "", message: "" });
        return;
      }

      if (data.configured === false) {
        const subject = encodeURIComponent(
          `Project Inquiry from ${values.name.trim()}`
        );
        const body = encodeURIComponent(
          `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
        );
        setSubmission({
          status: "unconfigured",
          message:
            data.message ||
            "No email or webhook provider is configured in this environment yet, so your message was not transmitted.",
          mailtoHref: `mailto:${studioConfig.email}?subject=${subject}&body=${body}`,
        });
        return;
      }

      setSubmission({
        status: "error",
        message:
          data.message ||
          "Unable to send your message right now. Please try again.",
      });
    } catch {
      setSubmission({
        status: "error",
        message:
          "A network error occurred while sending your message. Please try again.",
      });
    }
  }

  const isSubmitting = submission.status === "submitting";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 border border-border-contrast bg-surface-contrast-card p-6 sm:p-8 lg:p-10"
    >
      {/* Full Name */}
      <Reveal variant="up" delay={40}>
        <div className="group relative">
          <label
            htmlFor="contact-name"
            className="block font-display text-[11px] font-medium uppercase tracking-[0.15em] text-text-contrast/80 transition-colors duration-200 group-focus-within:text-accent-contrast"
          >
            Full Name <span className="text-accent-contrast">*</span>
          </label>
          <div className="relative mt-2.5">
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={(e) => handleChange("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              placeholder="Alex Mercer"
              className={cn(
                "block w-full border bg-transparent px-4 py-3.5 text-base text-text-contrast placeholder:text-text-contrast/35 transition-colors duration-200 focus:outline-none",
                errors.name
                  ? "border-red-400 focus:border-red-400"
                  : "border-text-contrast/25 focus:border-accent-contrast"
              )}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-accent-contrast transition-transform duration-300 ease-[var(--ease-editorial)] group-focus-within:scale-x-100"
            />
          </div>
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="animate-editorial-in mt-2 text-xs text-red-400"
            >
              {errors.name}
            </p>
          )}
        </div>
      </Reveal>

      {/* Email Address */}
      <Reveal variant="up" delay={110}>
        <div className="group relative">
          <label
            htmlFor="contact-email"
            className="block font-display text-[11px] font-medium uppercase tracking-[0.15em] text-text-contrast/80 transition-colors duration-200 group-focus-within:text-accent-contrast"
          >
            Email Address <span className="text-accent-contrast">*</span>
          </label>
          <div className="relative mt-2.5">
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={(e) => handleChange("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "contact-email-error" : undefined
              }
              placeholder="alex@company.com"
              className={cn(
                "block w-full border bg-transparent px-4 py-3.5 text-base text-text-contrast placeholder:text-text-contrast/35 transition-colors duration-200 focus:outline-none",
                errors.email
                  ? "border-red-400 focus:border-red-400"
                  : "border-text-contrast/25 focus:border-accent-contrast"
              )}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-accent-contrast transition-transform duration-300 ease-[var(--ease-editorial)] group-focus-within:scale-x-100"
            />
          </div>
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="animate-editorial-in mt-2 text-xs text-red-400"
            >
              {errors.email}
            </p>
          )}
        </div>
      </Reveal>

      {/* Message */}
      <Reveal variant="up" delay={180}>
        <div className="group relative">
          <label
            htmlFor="contact-message"
            className="block font-display text-[11px] font-medium uppercase tracking-[0.15em] text-text-contrast/80 transition-colors duration-200 group-focus-within:text-accent-contrast"
          >
            Message <span className="text-accent-contrast">*</span>
          </label>
          <div className="relative mt-2.5">
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              value={values.message}
              onChange={(e) => handleChange("message", e.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? "contact-message-error" : undefined
              }
              placeholder="Tell us about your brand, timeline, and what we can build together."
              className={cn(
                "block w-full resize-y border bg-transparent px-4 py-3.5 text-base text-text-contrast placeholder:text-text-contrast/35 transition-colors duration-200 focus:outline-none",
                errors.message
                  ? "border-red-400 focus:border-red-400"
                  : "border-text-contrast/25 focus:border-accent-contrast"
              )}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-accent-contrast transition-transform duration-300 ease-[var(--ease-editorial)] group-focus-within:scale-x-100"
            />
          </div>
          {errors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="animate-editorial-in mt-2 text-xs text-red-400"
            >
              {errors.message}
            </p>
          )}
        </div>
      </Reveal>

      {/* Submit */}
      <Reveal variant="up" delay={240}>
        <div className="pt-2">
          <Button
            type="submit"
            variant="accent"
            showArrow={!isSubmitting}
            disabled={isSubmitting}
            className="w-full sm:w-auto"
          >
            {isSubmitting ? "Sending Inquiry..." : "Send Inquiry"}
          </Button>
        </div>
      </Reveal>

      {/* Submission Feedback */}
      {submission.status === "delivered" && (
        <div
          role="status"
          className="animate-editorial-in flex items-start gap-3 border border-accent-contrast/50 bg-accent-contrast/10 p-4 text-sm text-text-contrast"
        >
          <CheckCircle2
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-accent-contrast"
          />
          <p>{submission.message}</p>
        </div>
      )}

      {submission.status === "unconfigured" && (
        <div
          role="status"
          className="animate-editorial-in flex items-start gap-3 border border-text-contrast/25 bg-text-contrast/5 p-4 text-sm text-text-contrast/90"
        >
          <Info
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-accent-contrast"
          />
          <div className="space-y-2">
            <p>{submission.message}</p>
            <a
              href={submission.mailtoHref}
              className="inline-block font-display text-xs uppercase tracking-[0.12em] text-accent-contrast underline underline-offset-4 transition-colors hover:text-[#f2f0e9]"
            >
              Open in your email client ({studioConfig.email})
            </a>
          </div>
        </div>
      )}

      {submission.status === "error" && (
        <div
          role="alert"
          className="animate-editorial-in flex items-start gap-3 border border-red-400/50 bg-red-400/10 p-4 text-sm text-red-200"
        >
          <AlertCircle
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
          />
          <p>{submission.message}</p>
        </div>
      )}
    </form>
  );
}
