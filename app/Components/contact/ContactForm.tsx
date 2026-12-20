"use client";

import { useState } from "react";
import { contactTopics } from "./data";
import type { ContactFormValues } from "./types";

const MAX_MESSAGE = 4000;

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  topic: "Frontend / React project",
  message: "",
};

export default function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data: { error?: string; message?: string } = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Message could not be sent. Please email me directly.");
        setStatus("error");
        return;
      }

      setStatus("success");
      setValues(initialValues);
    } catch {
      setStatus("error");
      setError("Network error. Please email me directly.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm">
          <span className="font-medium text-foreground">Name<span className="text-foreground/50"> *</span></span>
          <input
            name="name"
            required
            value={values.name}
            onChange={handleChange}
            autoComplete="name"
            className="w-full rounded-xl border border-foreground/15 bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-foreground/35 focus:border-foreground/40"
            placeholder="Your name"
          />
        </label>

        <label className="space-y-2 text-sm">
          <span className="font-medium text-foreground">Email<span className="text-foreground/50"> *</span></span>
          <input
            name="email"
            type="email"
            required
            value={values.email}
            onChange={handleChange}
            autoComplete="email"
            className="w-full rounded-xl border border-foreground/15 bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-foreground/35 focus:border-foreground/40"
            placeholder="you@example.com"
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm">
          <span className="font-medium text-foreground">Phone <span className="text-foreground/45">(optional)</span></span>
          <input
            name="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange}
            autoComplete="tel"
            className="w-full rounded-xl border border-foreground/15 bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-foreground/35 focus:border-foreground/40"
            placeholder="+880..."
          />
        </label>

        <label className="space-y-2 text-sm">
          <span className="font-medium text-foreground">What is this about?</span>
          <select
            name="topic"
            value={values.topic}
            onChange={handleChange}
            className="w-full rounded-xl border border-foreground/15 bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-foreground/40"
          >
            {contactTopics.map((topic) => (
              <option key={topic} value={topic}>{topic}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="block space-y-2 text-sm">
        <div className="flex items-center justify-between gap-4">
          <span className="font-medium text-foreground">Message<span className="text-foreground/50"> *</span></span>
          <span className="text-xs text-foreground/45">{values.message.length}/{MAX_MESSAGE}</span>
        </div>
        <textarea
          name="message"
          required
          maxLength={MAX_MESSAGE}
          value={values.message}
          onChange={handleChange}
          rows={7}
          className="w-full resize-y rounded-xl border border-foreground/15 bg-background/60 px-4 py-3 text-sm leading-6 text-foreground outline-none transition-colors placeholder:text-foreground/35 focus:border-foreground/40"
          placeholder="Tell me a little about what you're working on. A few lines is plenty."
        />
      </label>

      <p className="text-xs leading-5 text-foreground/55">
        Fields marked * are required. I use your details only to reply to you.
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending..." : "Send message"}
        </button>
        {status === "success" && (
          <p className="text-sm text-foreground/70" role="status">
            Message received. I&apos;ll get back to you soon.
          </p>
        )}
        {status === "error" && error && (
          <p className="text-sm text-red-700" role="alert">{error}</p>
        )}
      </div>
    </form>
  );
}
