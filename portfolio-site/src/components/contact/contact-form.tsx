"use client";

import { useState } from "react";

type FormState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const initialState: FormState = { status: "idle" };

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const values = {
      name: (formData.get("name") as string)?.trim(),
      email: (formData.get("email") as string)?.trim(),
      message: (formData.get("message") as string)?.trim(),
      company: (formData.get("company") as string)?.trim(),
    };

    const newErrors: Record<string, string> = {};

    if (!values.name) {
      newErrors.name = "Please enter your name.";
    }

    if (!values.email) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      newErrors.email = "Use a valid email format.";
    }

    if (!values.message || values.message.length < 20) {
      newErrors.message = "Tell us a bit more (minimum 20 characters).";
    }

    if (values.company) {
      newErrors.company = "Spam detected.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setFormState({ status: "error", message: "Please correct the highlighted fields." });
      return;
    }

    try {
      setFormState({ status: "submitting" });
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          message: values.message,
          company: values.company,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Unexpected server error.");
      }

      setFormState({
        status: "success",
        message: "Thanks for reaching out! We'll respond within two business days.",
      });
      setErrors({});
      form.reset();
    } catch (error) {
      setFormState({
        status: "error",
        message:
          error instanceof Error
            ? error.message
            : "We couldn't submit the form. Try again in a moment.",
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-describedby="contact-status"
      className="grid gap-6 rounded-3xl border border-neutral-200 bg-white/80 p-8 shadow-sm backdrop-blur"
    >
      <div className="grid gap-2">
        <label htmlFor="name" className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          aria-invalid={Boolean(errors.name)}
          className="rounded-md border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 shadow-inner transition focus:border-[color:var(--accent)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] focus:ring-offset-2"
        />
        {errors.name ? (
          <p className="text-xs text-red-600" role="alert">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="grid gap-2">
        <label htmlFor="email" className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={Boolean(errors.email)}
          className="rounded-md border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 shadow-inner transition focus:border-[color:var(--accent)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] focus:ring-offset-2"
        />
        {errors.email ? (
          <p className="text-xs text-red-600" role="alert">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="grid gap-2">
        <label htmlFor="message" className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500">
          Project Details
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={20}
          rows={6}
          aria-invalid={Boolean(errors.message)}
          className="rounded-md border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 shadow-inner transition focus:border-[color:var(--accent)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] focus:ring-offset-2"
        />
        {errors.message ? (
          <p className="text-xs text-red-600" role="alert">
            {errors.message}
          </p>
        ) : (
          <p className="text-xs text-neutral-400">
            Share timeline, goals, or references. We love detail.
          </p>
        )}
      </div>

      <div className="hidden">
        {/* Honeypot field to deter automated spam submissions */}
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        {errors.company ? (
          <p className="text-xs text-red-600" role="alert">
            {errors.company}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        className="group inline-flex items-center justify-center gap-3 rounded-full bg-[color:var(--accent)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-lg shadow-[color:var(--accent)]/20 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        disabled={formState.status === "submitting"}
      >
        {formState.status === "submitting" ? "Sending…" : "Send Message"}
        <span aria-hidden className="transition-transform group-hover:translate-x-1">
          ⟶
        </span>
      </button>

      <p
        id="contact-status"
        role={formState.status === "error" ? "alert" : undefined}
        className={`text-sm ${
          formState.status === "success"
            ? "text-[color:var(--accent)]"
            : formState.status === "error"
            ? "text-red-600"
            : "text-neutral-400"
        }`}
      >
        {formState.status === "success" || formState.status === "error"
          ? formState.message
          : "We respond to every inquiry within two business days."}
      </p>
    </form>
  );
}
