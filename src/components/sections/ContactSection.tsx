"use client";

import React, { useState } from "react";
import {
  Phone,
  MessageCircle,
  ArrowUpRight,
  Send,
  CheckCircle2,
} from "lucide-react";

const WHATSAPP_NUMBER = "250781963981";
const PRIMARY_DISPLAY = "+250 781 963 981";
const SECONDARY_DISPLAY = "0787 101 254";

const TOPICS = [
  "Website Development",
  "Custom Software",
  "Mobile App",
  "Desktop Application",
  "AI & Automation",
  "ExBOS / Products",
] as const;

export function ContactSection() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "Hello Pylarix,",
      name.trim() ? `Name: ${name.trim()}` : "",
      contact.trim() ? `Contact: ${contact.trim()}` : "",
      `Topic: ${selectedTopic}`,
      message.trim() ? `Message: ${message.trim()}` : "",
    ].filter(Boolean);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <section
      aria-label="Contact Pylarix"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-4 pb-20 pt-28 sm:px-6 lg:px-10"
    >
      <div className="mx-auto w-full max-w-5xl">
        {/* Header */}
        <div data-aos="fade-up" className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-crisp/25 bg-crisp/12 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-crisp backdrop-blur-md">
            Contact Pylarix
          </span>
          <h1 className="mt-4 font-sans text-3xl font-semibold tracking-tight text-crisp drop-shadow-[0_6px_24px_rgba(10,20,52,0.42)] sm:text-5xl">
            Get in Touch
          </h1>
          <p className="mt-4 text-[15.5px] leading-relaxed text-crisp/85 sm:text-[17px]">
            Have an idea, a project, or a business challenge? Reach us directly
            on WhatsApp or phone, or send a quick brief below.
          </p>
        </div>

        {/* Split Frosted Contact Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Panel — Direct WhatsApp & Call Lines */}
          <div
            data-aos="fade-up"
            data-aos-delay="80"
            className="glass-hub-panel flex flex-col justify-between rounded-[28px] p-7 sm:p-8 lg:col-span-5"
          >
            <div>
              <h2 className="font-sans text-xl font-semibold text-crisp">
                Direct Channels
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-crisp/75">
                Speak directly with our co-founders for consultations, project
                scoping, or product demos.
              </p>

              <div className="mt-7 flex flex-col gap-3.5">
                {/* Primary WhatsApp */}
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-crisp/20 bg-crisp/[0.08] p-4 transition-colors hover:border-crisp/40 hover:bg-crisp/[0.14]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cobalt text-crisp shadow-md">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-silver">
                        WhatsApp
                      </p>
                      <p className="mt-0.5 text-[15px] font-semibold text-crisp">
                        {PRIMARY_DISPLAY}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-silver transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-crisp" />
                </a>

                {/* Primary Direct Call */}
                <a
                  href="tel:+250781963981"
                  className="group flex items-center justify-between rounded-2xl border border-crisp/20 bg-crisp/[0.08] p-4 transition-colors hover:border-crisp/40 hover:bg-crisp/[0.14]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-crisp/20 bg-navy text-crisp shadow-md">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-silver">
                        Direct Call (Line 1)
                      </p>
                      <p className="mt-0.5 text-[15px] font-semibold text-crisp">
                        {PRIMARY_DISPLAY}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-silver transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-crisp" />
                </a>

                {/* Second Direct Call */}
                <a
                  href="tel:+250787101254"
                  className="group flex items-center justify-between rounded-2xl border border-crisp/20 bg-crisp/[0.08] p-4 transition-colors hover:border-crisp/40 hover:bg-crisp/[0.14]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-crisp/20 bg-navy text-crisp shadow-md">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-silver">
                        Direct Call (Line 2)
                      </p>
                      <p className="mt-0.5 text-[15px] font-semibold text-crisp">
                        {SECONDARY_DISPLAY}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-silver transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-crisp" />
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-crisp/15 pt-5 text-[13px] text-silver">
              <p className="font-semibold text-crisp">
                Mugisha Leobeni &amp; Nishimwe Samuel Kleber
              </p>
              <p className="mt-0.5 text-crisp/70">Co-Founders · Pylarix</p>
            </div>
          </div>

          {/* Right Panel — Frosted Inquiry Form -> WhatsApp */}
          <div
            data-aos="fade-up"
            data-aos-delay="160"
            className="glass-hub-panel rounded-[28px] p-7 sm:p-8 lg:col-span-7"
          >
            <h2 className="font-sans text-xl font-semibold text-crisp">
              Send a Project Brief
            </h2>
            <p className="mt-1.5 text-[14px] text-crisp/75">
              Fill out the details below and send directly to our WhatsApp for a
              fast response.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-silver"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-crisp/20 bg-crisp/[0.08] px-4 py-3 text-[14px] text-crisp placeholder:text-crisp/45 focus:border-crisp/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-info"
                    className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-silver"
                  >
                    Phone or Email
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+250 ... or you@company.com"
                    className="w-full rounded-xl border border-crisp/20 bg-crisp/[0.08] px-4 py-3 text-[14px] text-crisp placeholder:text-crisp/45 focus:border-crisp/60 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-silver">
                  What are we building?
                </p>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                          active
                            ? "bg-crisp text-navy shadow-sm"
                            : "border border-crisp/20 bg-crisp/[0.06] text-crisp/85 hover:border-crisp/40 hover:text-crisp"
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-silver"
                >
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your idea, timeline, or business challenge..."
                  className="w-full resize-none rounded-xl border border-crisp/20 bg-crisp/[0.08] px-4 py-3 text-[14px] text-crisp placeholder:text-crisp/45 focus:border-crisp/60 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                {submitted ? (
                  <span className="inline-flex items-center gap-2 text-[13px] font-medium text-crisp">
                    <CheckCircle2 className="h-4 w-4 text-cobalt-bright" />
                    Opening WhatsApp with your brief...
                  </span>
                ) : (
                  <span className="text-[12.5px] text-silver">
                    Delivers directly to {PRIMARY_DISPLAY}
                  </span>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-crisp px-6 py-3 text-[14px] font-semibold text-navy shadow-[0_12px_28px_-8px_rgba(8,16,44,0.55)] transition-all duration-150 hover:bg-alabaster active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp"
                >
                  <span>Send via WhatsApp</span>
                  <Send className="h-4 w-4 stroke-[2]" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

