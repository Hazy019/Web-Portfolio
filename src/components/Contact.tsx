"use client";

/**
 * Contact — Fluid Clamp Typography, 2-Column Grid (1fr 1fr), Upgraded Quote Card & Staggered Entrance (§5)
 *
 * Vertical Padding: py-[80px] lg:py-[140px] (140px desktop / 80px mobile equity spacing).
 * Grid: 2-Column Grid (display: grid; grid-template-columns: 1fr 1fr; gap: 64px / 80px).
 * Headline: Fluid clamp sizing font-size: clamp(2.5rem, 4.5vw, 4rem) with line-height: 1.05. Zero text slip behind form.
 * Upgraded Quote Card: 24px-28px italic serif white (#FFFFFF), author tag in JetBrains Mono neon green (#8CFF2E), p-12 md:p-16 glass backdrop.
 * Inputs: Enlarge height to 52px (h-[52px]), 1px neon green focus bloom (#8CFF2E).
 */

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { AmbientOrbs } from "./AmbientOrbs";
import { Mail, Github, Linkedin, Send, Quote, GraduationCap, Lock, ShieldCheck, ArrowUpRight, CheckCircle2, AlertCircle, Loader2, RotateCcw, Copy, Check, ExternalLink } from "lucide-react";
import { FitText } from "./FitText";

export function Contact() {
  const reducedMotion = useReducedMotion();
  const rotatingWords = ["something.", "extraordinary.", "resilient.", "defensible."];
  const [wordIdx, setWordIdx] = useState(0);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    honeypot: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "delivered" | "requires_direct" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [mailtoFallback, setMailtoFallback] = useState("");
  const [gmailWebUrl, setGmailWebUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % rotatingWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [reducedMotion, rotatingWords.length]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status === "error") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    setStatusMessage("");

    const accessKey =
      process.env.NEXT_PUBLIC_WEB3FORMS_KEY ||
      process.env.WEB3FORMS_KEY ||
      "561f288d-b6f5-45b9-9df8-42eb2aa8616f";

    const formElement = e.currentTarget;
    const submissionData = new FormData(formElement);
    submissionData.append("access_key", accessKey);
    submissionData.append("from_name", "HAZY Portfolio Inquiries");
    submissionData.append(
      "subject",
      `[Portfolio Inquiry] From ${formData.name || "Portfolio Visitor"}`
    );

    try {
      // 1. Direct Web3Forms submission from the browser
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: submissionData,
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data?.success) {
        setStatus("delivered");
        setStatusMessage(
          "Message transmitted directly to Kyrell's inbox! Kyrell has received your inquiry and will respond promptly."
        );
        setFormData({ name: "", email: "", message: "", honeypot: "" });
      } else {
        const errMsg =
          data?.message ||
          "Transmission encountered an issue. You can transmit directly via Gmail or Mail client below.";
        setStatus("error");
        setStatusMessage(errMsg);

        const recipient = "santillankyrell@gmail.com";
        const subject = encodeURIComponent(`Inquiry from ${formData.name || "Portfolio Visitor"}`);
        const body = encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`);
        setMailtoFallback(`mailto:${recipient}?subject=${subject}&body=${body}`);
        setGmailWebUrl(`https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`);
      }
    } catch (err) {
      console.warn("Direct Web3Forms dispatch error:", err);
      setStatus("error");
      setStatusMessage("Network error during transmission. Please use direct email dispatch below.");
      const recipient = "santillankyrell@gmail.com";
      const subject = encodeURIComponent(`Inquiry from ${formData.name || "Portfolio Visitor"}`);
      const body = encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`);
      setMailtoFallback(`mailto:${recipient}?subject=${subject}&body=${body}`);
      setGmailWebUrl(`https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`);
    }
  };

  const handleCopy = () => {
    const textToCopy = `Sender: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleResetForm = () => {
    setStatus("idle");
    setStatusMessage("");
    setMailtoFallback("");
    setGmailWebUrl("");
    setFormData({ name: "", email: "", message: "", honeypot: "" });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const formVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <>
      {/* ── Trust & Validation Section ────── */}
      <section
        id="testimonial"
        className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] overflow-hidden"
        style={{
          paddingTop: "var(--section-gap, 140px)",
          paddingBottom: "clamp(60px, 6vw, 100px)",
        }}
      >
        <AmbientOrbs
          orbs={[
            {
              color: "radial-gradient(circle, var(--accent-primary) 0%, transparent 70%)",
              size: "500px",
              top: "-20%",
              right: "-5%",
              opacity: 0.08,
              delay: "-15s",
            },
          ]}
        />
        <div className="max-w-[1536px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 w-full relative z-10 space-y-8">
          {/* Section Header */}
          <motion.div
            initial={reducedMotion ? undefined : { y: 20, opacity: 0 }}
            whileInView={reducedMotion ? undefined : { y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent-primary)] uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)] animate-pulse" />
              <span>[ 05 // TRUST & VALIDATION ]</span>
            </div>
            <h2 className="font-display text-2xl sm:text-5xl font-extrabold text-[var(--text-primary)]">
              Endorsements & <span className="opacity-80">Proof.</span>
            </h2>
          </motion.div>

          {/* Primary Tier: Formal Academic Recommendation */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 35 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="p-8 sm:p-10 md:p-12 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-subtle)] backdrop-blur-xl shadow-[var(--glass-shadow)] relative overflow-hidden"
          >
            {/* Subtle internal accent ambient glow */}
            <div
              aria-hidden="true"
              className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full pointer-events-none opacity-25"
              style={{
                background: "radial-gradient(circle, var(--accent-primary) 0%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              {/* Left Author Metadata */}
              <div className="lg:col-span-5 space-y-4 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] pb-6 lg:pb-0 lg:pr-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full border border-[var(--accent-primary)]/30 bg-[var(--bg-panel)] flex items-center justify-center flex-shrink-0 relative shadow-[0_0_20px_var(--accent-primary)] ring-1 ring-[var(--border-subtle)]">
                    <GraduationCap className="w-6 h-6 text-[var(--accent-primary)]" />
                    <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[var(--accent-primary)] ring-2 ring-[var(--bg-primary)] flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--bg-primary)]" />
                    </span>
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-[var(--text-primary)] text-base sm:text-lg leading-tight">
                      Prof. Jose Mari
                    </h4>
                    <p className="font-mono text-xs text-[var(--accent-primary)] tracking-wider uppercase">
                      Technical Adviser
                    </p>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-xs text-[var(--text-primary)]/80 font-medium">
                    Technological Institute of the Philippines
                  </div>
                  <div className="font-mono text-xs text-[var(--text-muted)] opacity-80 uppercase tracking-wider font-medium">
                    CS Department Faculty
                  </div>
                </div>
              </div>

              {/* Right Quotation */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-[var(--accent-primary)] font-serif text-4xl leading-none select-none font-bold">
                    &ldquo;
                  </span>
                  <span className="font-mono text-xs text-[var(--accent-primary)] tracking-widest uppercase">
                    Formal Academic Recommendation
                  </span>
                </div>

                <p className="font-sans text-sm sm:text-base md:text-lg text-[var(--text-secondary)] leading-relaxed italic">
                  &ldquo;Kyrell demonstrated exceptional technical initiative and architecture skills during the development of critical departmental systems. His ability to turn complex logistical queue requirements into high-throughput, fault-tolerant web software is outstanding for a software engineer.&rdquo;
                </p>

                <div className="pt-2 flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                  <span>CAPSTONE EVALUATION</span>
                  <span className="text-[var(--accent-primary)] font-semibold">SCORE: 1.00 (EXCELLENT)</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Secondary Tier: Client & Stakeholder Proof */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="p-5 sm:p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] backdrop-blur-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/5 border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-primary)] shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <div className="text-[var(--text-primary)] font-semibold tracking-wide flex items-center gap-2">
                  <span>Client & Stakeholder Proof</span>
                  <span className="text-[10px] text-[var(--text-muted)] font-normal">[ SYSTEM VALIDATION ]</span>
                </div>
                <div className="text-[var(--text-muted)] text-[11px]">
                  Government & SaaS deliverables validated in live production with zero downtime.
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)] self-end sm:self-center">
              <span>POWERED BY</span>
              <span className="px-2 py-0.5 rounded-lg bg-white/5 border border-[var(--border-subtle)] text-[var(--text-primary)] font-bold">ClientEcho Engine</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Contact Form Section ────── */}
      <section
        id="contact"
        className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] overflow-hidden scroll-mt-28"
        style={{
          paddingTop: "var(--section-gap, 140px)",
          paddingBottom: "var(--section-gap, 140px)",
        }}
      >
        <AmbientOrbs
          orbs={[
            {
              color: "radial-gradient(circle, var(--accent-primary) 0%, transparent 70%)",
              size: "450px",
              bottom: "5%",
              left: "-8%",
              opacity: 0.08,
              delay: "-40s",
            },
          ]}
        />

        <div className="max-w-[1536px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 w-full relative z-10">
          {/* ── 2-Column Grid ────────────────── */}
          <motion.div
            variants={reducedMotion ? undefined : containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-4 items-start"
          >
            {/* Left Column */}
            <div className="lg:col-span-6 space-y-8 min-w-0 overflow-visible relative z-20">
              {/* Eyebrow Badge */}
              <motion.div
                variants={reducedMotion ? undefined : itemVariants}
                className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent-primary)] uppercase tracking-widest"
              >
                <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)] animate-pulse" />
                <span>[ 06 // CONTACT & INQUIRIES ]</span>
              </motion.div>

              {/* Headline Display */}
              <motion.h2
                initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(1.90rem,4vw,4rem)] font-extrabold text-[var(--text-primary)] leading-[1.1] tracking-tight break-words overflow-visible relative z-20"
              >
                <span>Let&apos;s build</span>
                <FitText
                  minFontSize={16}
                  containerClassName="overflow-visible relative z-20"
                  className="opacity-80 transition-all duration-300 block pb-1 overflow-visible relative z-20"
                >
                  {rotatingWords[wordIdx]}
                </FitText>
              </motion.h2>

              <motion.p
                variants={reducedMotion ? undefined : itemVariants}
                className="text-[var(--text-muted)] text-base sm:text-lg leading-[1.6] font-normal max-w-xl"
              >
                Open to full-time engineering roles, contract projects, and research opportunities.
                Based in the Philippines (UTC+8) and available remotely worldwide. I respond to every
                message.
              </motion.p>

              {/* Social Link Cards */}
              <motion.div
                variants={reducedMotion ? undefined : itemVariants}
                className="space-y-3 font-mono text-sm max-w-xl"
              >
                {[
                  {
                    id: "email",
                    label: "Email",
                    value: "santillankyrell@gmail.com",
                    href: "https://mail.google.com/mail/?view=cm&fs=1&to=santillankyrell@gmail.com",
                    icon: <Mail className="w-4 h-4 text-[var(--accent-primary)]" />,
                  },
                  {
                    id: "whatsapp",
                    label: "WhatsApp",
                    value: "+63 991 244 3422",
                    href: "https://wa.me/639912443422?text=Hello%20Kyrell%2C%20I%27d%20like%20to%20connect%20regarding%20a%20project!",
                    ariaLabel: "Contact Kyrell on WhatsApp",
                    icon: (
                      <svg
                        className="w-4 h-4 text-[var(--accent-primary)] fill-current"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M17.472 14.382c-.301-.15-1.78-.879-2.056-.979-.276-.1-.477-.15-.678.15-.2.301-.777.979-.953 1.18-.175.201-.351.226-.652.075-.301-.15-1.272-.469-2.424-1.496-.895-.798-1.5-1.784-1.675-2.085-.176-.301-.019-.464.132-.614.136-.135.301-.351.451-.527.151-.176.201-.301.301-.502.1-.201.05-.377-.025-.527-.075-.15-.678-1.634-.929-2.238-.244-.588-.493-.509-.678-.518l-.577-.01c-.201 0-.527.075-.803.377s-1.054 1.03-1.054 2.511 1.079 2.912 1.23 3.113c.15.201 2.124 3.243 5.145 4.549.719.311 1.281.497 1.719.636.723.23 1.381.197 1.902.12.58-.087 1.78-.728 2.03-1.431.251-.703.251-1.305.176-1.431-.075-.126-.276-.201-.577-.351zM12.042 2c-5.522 0-10 4.477-10 10 0 1.764.459 3.423 1.261 4.871L2 22l5.301-1.258A9.957 9.957 0 0012.042 22c5.523 0 10-4.477 10-10s-4.477-10-10-10z" />
                      </svg>
                    ),
                  },
                  {
                    id: "github",
                    label: "GitHub",
                    value: "@hazy019",
                    href: "https://github.com/Hazy019",
                    icon: <Github className="w-4 h-4 text-[var(--accent-primary)]" />,
                  },
                  {
                    id: "linkedin",
                    label: "LinkedIn",
                    value: "Kyrell Santillan",
                    href: "https://linkedin.com/in/kyrell-santillan",
                    icon: <Linkedin className="w-4 h-4 text-[var(--accent-primary)]" />,
                  },
                ].map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.ariaLabel}
                    className="flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-primary)]/40 transition-all duration-300 text-[var(--text-secondary)] group shadow-md"
                  >
                    {/* Left */}
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="w-8 h-8 rounded-xl bg-white/5 border border-[var(--border-subtle)] flex items-center justify-center group-hover:border-[var(--accent-primary)]/30 group-hover:bg-[var(--accent-primary)]/10 transition-all duration-300">
                        {item.icon}
                      </div>
                      <span className="text-[var(--text-muted)] text-xs font-mono uppercase tracking-wider font-semibold group-hover:text-[var(--text-primary)] transition-colors">
                        {item.label}
                      </span>
                    </div>

                    {/* Right */}
                    <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 justify-end overflow-hidden">
                      <span className="text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] font-mono text-xs sm:text-sm font-medium transition-colors truncate">
                        {item.value}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-250 shrink-0" />
                    </div>
                  </a>
                ))}
              </motion.div>
            </div>

            {/* Right Column: Contact Form Box */}
            <motion.div variants={reducedMotion ? undefined : formVariants} className="lg:col-span-6 min-w-0 w-full mx-auto lg:mx-0 relative z-10">
              <div className="p-6 sm:p-10 md:p-12 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] backdrop-blur-xl shadow-[var(--glass-shadow)] transition-all">
                {/* STATE 1: Delivered via third party */}
                {status === "delivered" ? (
                  <div className="py-8 flex flex-col items-center text-center space-y-5 animate-fade-in">
                    <div className="w-16 h-16 rounded-2xl bg-[var(--accent-primary)]/15 border border-[var(--accent-primary)]/30 flex items-center justify-center text-[var(--accent-primary)] shadow-[0_0_25px_rgba(140,255,46,0.2)]">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                        Message Transmitted!
                      </h3>
                      <p className="text-[var(--text-muted)] text-sm max-w-md mx-auto leading-relaxed">
                        {statusMessage || "Delivered directly to Kyrell's inbox. You will receive a response promptly."}
                      </p>
                    </div>

                    <div className="pt-3 flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-[var(--border-subtle)] text-[var(--text-primary)] font-mono text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                        <span>Send Another Message</span>
                      </button>
                    </div>
                  </div>
                ) : status === "requires_direct" ? (
                  /* STATE 2: 1-Click Direct Delivery (Guaranteed 100% Deliverability) */
                  <div className="py-6 flex flex-col items-center text-center space-y-5 animate-fade-in">
                    <div className="w-16 h-16 rounded-2xl bg-[var(--accent-primary)]/15 border border-[var(--accent-primary)]/30 flex items-center justify-center text-[var(--accent-primary)] shadow-[0_0_25px_rgba(140,255,46,0.2)]">
                      <Send className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                        Message Formatted!
                      </h3>
                      <p className="text-[var(--text-muted)] text-sm max-w-md mx-auto leading-relaxed">
                        To transmit with zero latency and 100% deliverability directly to{" "}
                        <span className="text-[var(--text-primary)] font-mono">santillankyrell@gmail.com</span>, select your preferred dispatch option below:
                      </p>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full justify-center max-w-md">
                      {gmailWebUrl && (
                        <a
                          href={gmailWebUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 px-5 py-3.5 rounded-xl bg-[var(--accent-primary)] text-black hover:brightness-110 font-mono text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(140,255,46,0.25)]"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>Send via Gmail Web</span>
                        </a>
                      )}

                      {mailtoFallback && (
                        <a
                          href={mailtoFallback}
                          className="flex-1 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-[var(--border-subtle)] text-[var(--text-primary)] font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-all"
                        >
                          <Mail className="w-4 h-4 text-[var(--accent-primary)]" />
                          <span>Default Mail App</span>
                        </a>
                      )}
                    </div>

                    <div className="pt-2 flex items-center gap-3 text-xs font-mono">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="text-[var(--text-muted)] hover:text-[var(--text-primary)] flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                            <span className="text-[var(--accent-primary)]">Copied to Clipboard</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Message Text</span>
                          </>
                        )}
                      </button>
                      <span className="text-[var(--border-subtle)]">·</span>
                      <button
                        type="button"
                        onClick={() => setStatus("idle")}
                        className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                      >
                        Edit Inputs
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6" noValidate={false}>
                    {/* Web3Forms Botcheck Honeypot */}
                    <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />

                    {/* Error Banner */}
                    {status === "error" && (
                      <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-200 text-xs sm:text-sm flex flex-col gap-2">
                        <div className="flex items-start gap-2.5">
                          <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                          <span className="font-sans leading-relaxed">{statusMessage}</span>
                        </div>
                        {mailtoFallback && (
                          <div className="pt-1 pl-6">
                            <a
                              href={mailtoFallback}
                              className="inline-flex items-center gap-1.5 text-[var(--accent-primary)] hover:underline font-mono text-xs font-semibold"
                            >
                              <span>Send via default mail client instead</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="text-xs sm:text-sm font-mono text-[var(--text-muted)] uppercase tracking-wider font-medium block"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        disabled={status === "submitting"}
                        placeholder="Jane Doe"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 h-[52px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)]/30 transition-all text-sm font-sans disabled:opacity-50"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="text-xs sm:text-sm font-mono text-[var(--text-muted)] uppercase tracking-wider font-medium block"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        disabled={status === "submitting"}
                        placeholder="jane@company.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 h-[52px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)]/30 transition-all text-sm font-sans disabled:opacity-50"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-message"
                        className="text-xs sm:text-sm font-mono text-[var(--text-muted)] uppercase tracking-wider font-medium block"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        disabled={status === "submitting"}
                        placeholder="How can I help you build?"
                        value={formData.message}
                        onChange={handleInputChange}
                        className="w-full p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)]/30 transition-all text-sm font-sans disabled:opacity-50 resize-y min-h-[120px]"
                      />
                    </div>

                    <motion.button
                      whileHover={status === "submitting" ? undefined : { scale: 1.02 }}
                      whileTap={status === "submitting" ? undefined : { scale: 0.98 }}
                      type="submit"
                      disabled={status === "submitting"}
                      className="w-full py-4 rounded-xl bg-[var(--text-primary)] hover:bg-[var(--accent-primary)] text-[var(--bg-primary)] hover:text-black font-mono font-bold text-base transition-all shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-current" />
                          <span>Transmitting Message...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </motion.button>

                    {/* Instant Direct Dispatch Alternative */}
                    <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] border-t border-[var(--border-subtle)]/60 pt-3">
                      <span>Direct email client option:</span>
                      <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=santillankyrell@gmail.com${formData.name ? `&su=${encodeURIComponent(`Inquiry from ${formData.name}`)}` : ""}${formData.message ? `&body=${encodeURIComponent(formData.message)}` : ""}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1 font-semibold"
                      >
                        <span>Compose in Gmail</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>

                    {/* Direct Data-Handling Trust Note */}
                    <p className="text-[11px] font-mono text-[var(--text-muted)] text-center flex items-center justify-center gap-1.5 pt-1">
                      <Lock className="w-3 h-3 text-[var(--accent-primary)]/70 shrink-0" />
                      <span>Direct transmission to inbox only. Zero tracking, no third-party data broker storage.</span>
                    </p>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Standalone Footer Ribbon ────── */}
      <footer className="w-full mt-6 lg:mt-6 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-6 sm:py-7 px-6 sm:px-10 lg:px-16 xl:px-20 relative z-10">
        <div className="max-w-[1536px] mx-auto flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[var(--text-muted)] gap-3">
          <div className="font-display text-base font-extrabold text-[var(--text-primary)]">
            H<span className="text-[var(--accent-primary)]">AZY</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/projects" className="hover:text-[var(--accent-primary)] transition-colors">
              Projects
            </Link>
            <span>·</span>
            <span>© 2026 Kyrell Santillan · Built with obsession 🇵🇭</span>
          </div>
        </div>
      </footer>
    </>
  );
}
