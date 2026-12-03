"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { SectionHeader } from "@/components/SectionHeader";
import type { ProfileData } from "@/data/profile";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

type SubmitFeedback =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; text: string }
  | { kind: "mailto"; text: string }
  | { kind: "error"; text: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTACT_ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() || "";

export function ContactSection({ profile }: { profile: ProfileData }) {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [startedAt] = useState<number>(() => Date.now());
  const [feedback, setFeedback] = useState<SubmitFeedback>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const buildMailtoHref = () => {
    const subj = form.subject.trim() || "Portfolio Inquiry";
    const bodyText = `From: ${form.name.trim()} (${form.email.trim()})\n\n${form.message.trim()}`;
    return `mailto:${profile.email}?subject=${encodeURIComponent(
      subj
    )}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (form.website.trim().length > 0) {
      setFeedback({
        kind: "error",
        text: "Submission rejected by spam protection.",
      });
      return;
    }

    if (Date.now() - startedAt < 1200) {
      setFeedback({
        kind: "error",
        text: "Submission happened too quickly. Please try again.",
      });
      return;
    }

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (name.length < 2 || !EMAIL_PATTERN.test(email) || subject.length < 3 || message.length < 10) {
      setFeedback({
        kind: "error",
        text: "Please complete your name, a valid email, subject, and message (at least 10 characters).",
      });
      return;
    }

    // Static GitHub Pages fallback when no external form endpoint is configured
    if (!CONTACT_ENDPOINT) {
      window.location.href = buildMailtoHref();
      setFeedback({
        kind: "mailto",
        text: `Opened your default email application addressed to ${profile.email}. For direct in-page delivery on GitHub Pages, set NEXT_PUBLIC_CONTACT_ENDPOINT (e.g. Formspree) in repository variables.`,
      });
      return;
    }

    setFeedback({ kind: "submitting" });

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
        }),
      });

      if (response.ok) {
        setFeedback({
          kind: "success",
          text: "Your message has been delivered to Kishore V S.",
        });
        setForm({
          name: "",
          email: "",
          subject: "",
          message: "",
          website: "",
        });
        return;
      }

      setFeedback({
        kind: "error",
        text: "Could not deliver through the configured form endpoint. Please try again or email directly.",
      });
    } catch {
      setFeedback({
        kind: "error",
        text: "Network error while sending message. Please reach out directly via email.",
      });
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="border-b border-[#292F29] bg-[#121512]/35 py-24 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:pl-20 lg:pr-10">
        <SectionHeader
          code="SECTION 08 // CONTACT"
          title="Have an idea worth engineering?"
          subtitle="Direct channels for RF engineering collaboration, research inquiries, embedded hardware roles, or technical media work."
        />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between gap-6 border border-[#292F29] bg-[#121512] p-6 sm:p-7"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#617B61]">
                Direct Channels
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#A5AAA2]">
                {profile.availabilityNote}
              </p>

              <div className="mt-7 space-y-3">
                <div className="flex items-center justify-between gap-2 border border-[#292F29] bg-[#0B0D0B] p-4">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex min-w-0 items-center gap-3 text-sm text-[#F4F4EF] hover:text-[#617B61]"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#617B61]"
                      aria-hidden="true"
                    />
                    <span className="truncate font-mono text-xs sm:text-sm">
                      {profile.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 border border-[#292F29] px-2.5 font-mono text-[10px] uppercase tracking-wider text-[#A5AAA2] hover:border-[#617B61] hover:text-[#F4F4EF]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[#617B61]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <a
                  href="https://www.linkedin.com/in/kishore-v-s"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[52px] items-center justify-between border border-[#292F29] bg-[#0B0D0B] px-4 py-3 text-sm text-[#F4F4EF] transition-colors hover:border-[#617B61]"
                >
                  <span className="flex items-center gap-3">
                    <LinkedInIcon className="h-4 w-4 text-[#617B61]" />
                    <span>LinkedIn</span>
                  </span>
                  <span className="font-mono text-xs text-[#A5AAA2]">
                    /in/kishore-v-s
                  </span>
                </a>

                <a
                  href="https://github.com/Kishore-VS"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[52px] items-center justify-between border border-[#292F29] bg-[#0B0D0B] px-4 py-3 text-sm text-[#F4F4EF] transition-colors hover:border-[#617B61]"
                >
                  <span className="flex items-center gap-3">
                    <GitHubIcon className="h-4 w-4 text-[#617B61]" />
                    <span>GitHub</span>
                  </span>
                  <span className="font-mono text-xs text-[#A5AAA2]">
                    /Kishore-VS
                  </span>
                </a>
              </div>
            </div>

            <div className="border-t border-[#292F29] pt-4 font-mono text-[11px] text-[#A5AAA2]/85">
              <p>{profile.institution}</p>
              <p className="mt-0.5 text-[#A5AAA2]/65">{profile.location}</p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="border border-[#292F29] bg-[#121512] p-6 sm:p-7"
          >
            {/* Hidden spam protection honeypot */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, website: e.target.value }))
                }
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#A5AAA2]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Your name"
                  className="w-full min-h-[44px] border border-[#292F29] bg-[#0B0D0B] px-3.5 py-2.5 text-sm text-[#F4F4EF] placeholder:text-[#A5AAA2]/45 focus:border-[#617B61] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#A5AAA2]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={160}
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="you@domain.com"
                  className="w-full min-h-[44px] border border-[#292F29] bg-[#0B0D0B] px-3.5 py-2.5 text-sm text-[#F4F4EF] placeholder:text-[#A5AAA2]/45 focus:border-[#617B61] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#A5AAA2]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                minLength={3}
                maxLength={180}
                value={form.subject}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, subject: e.target.value }))
                }
                placeholder="RF research, embedded project, or collaboration"
                className="w-full min-h-[44px] border border-[#292F29] bg-[#0B0D0B] px-3.5 py-2.5 text-sm text-[#F4F4EF] placeholder:text-[#A5AAA2]/45 focus:border-[#617B61] focus:outline-none"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#A5AAA2]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                maxLength={3000}
                rows={5}
                value={form.message}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, message: e.target.value }))
                }
                placeholder="Share project context, technical requirements, or inquiry details..."
                className="w-full border border-[#292F29] bg-[#0B0D0B] px-3.5 py-3 text-sm leading-relaxed text-[#F4F4EF] placeholder:text-[#A5AAA2]/45 focus:border-[#617B61] focus:outline-none"
              />
            </div>

            {feedback.kind === "success" && (
              <div
                role="status"
                className="mt-5 flex items-start gap-2.5 border border-[#617B61] bg-[#314A37]/25 p-3.5 text-xs text-[#F4F4EF]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#617B61]" />
                <span>{feedback.text}</span>
              </div>
            )}

            {feedback.kind === "mailto" && (
              <div
                role="status"
                className="mt-5 space-y-2 border border-[#617B61]/70 bg-[#191D19] p-4 text-xs text-[#F4F4EF]"
              >
                <div className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#617B61]" />
                  <div>
                    <p className="font-mono uppercase tracking-wider text-[#617B61]">
                      Email Draft Ready
                    </p>
                    <p className="mt-1 leading-relaxed text-[#A5AAA2]">
                      {feedback.text}
                    </p>
                    <a
                      href={buildMailtoHref()}
                      className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#F4F4EF] underline decoration-[#617B61] underline-offset-4"
                    >
                      Open email client again ({profile.email})
                    </a>
                  </div>
                </div>
              </div>
            )}

            {feedback.kind === "error" && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 border border-red-900/60 bg-red-950/30 p-3.5 text-xs text-red-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                <span>{feedback.text}</span>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-[10px] text-[#A5AAA2]/80">
                {CONTACT_ENDPOINT
                  ? "Direct HTTPS form submission"
                  : `Direct email composition → ${profile.email}`}
              </span>

              <button
                type="submit"
                disabled={feedback.kind === "submitting"}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#617B61] bg-[#314A37]/40 px-6 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F4F4EF] transition-all hover:bg-[#314A37]/70 disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                {feedback.kind === "submitting"
                  ? "Transmitting..."
                  : CONTACT_ENDPOINT
                    ? "Send Message"
                    : "Compose Email"}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
