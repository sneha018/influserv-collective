import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Contact details. Phone / WhatsApp / emails are the ones used on      */
/* your other pages. Change them here if any is wrong.                  */
/* ------------------------------------------------------------------ */

const PHONE = "+91 70250 83904";
const WHATSAPP = "https://wa.me/917025083904";
const EMAIL = "hello@influservcollective.com";
const TALENT_EMAIL = "talent@influservcollective.com";

// From your Contact page text
const INTRO =
  "Influserv is a dynamic influencer marketing and talent collaboration platform that connects brands, creators, influencers, artists, and public personalities. We build impactful, strategy-driven campaigns through authentic collaborations and creative storytelling.";

const socialLinks = [
  { label: "Instagram · Talents", href: "https://www.instagram.com/influservtalentofficial/" },
  { label: "Instagram · Academy", href: "https://www.instagram.com/influservacademy/" },
  { label: "YouTube", href: "https://www.youtube.com/@influserv" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/influserv" },
  { label: "Facebook", href: "https://www.facebook.com/influservtalentofficial" },
];

const roles = ["Brand", "Creator", "Aspiring influencer", "Other"];
const interests = ["Find influencers", "Book a model or talent", "Influencer Academy", "Something else"];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The questions asked one by one
const QUESTIONS = [
  "Hi there! First, tell us who you are.",
  "Nice. What are you looking for? Pick any that fit.",
  "Great. What’s your name?",
  "And your email, so we can reply?",
  "Last one. Tell us a bit about what you have in mind.",
];

const TYPING_MS = 650;

function CopyButton({ value, label }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const area = document.createElement("textarea");
      area.value = value;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label}`}
      aria-live="polite"
      className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 transition hover:bg-white hover:text-[#120B1E]"
    >
      {copied ? <Check size={15} /> : <Copy size={15} />}
    </button>
  );
}

/**
 * Props
 * - onSubmit(data): async function that sends the form (your API, EmailJS...).
 *   Without it, the page opens the visitor's email app with the message filled in.
 * - initialService: optional text shown as the first interest already chosen.
 */
export default function ContactPageV2({ onSubmit, initialService = null }) {
  const pageRef = useRef(null);
  const chatRef = useRef(null);
  const inputRef = useRef(null);
  const timers = useRef([]);

  const [messages, setMessages] = useState([]); // { from: "bot" | "user", text }
  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState(true);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");
  const [picked, setPicked] = useState(initialService ? [initialService] : []);
  const [answers, setAnswers] = useState({
    role: "",
    interests: [],
    name: "",
    email: "",
    message: "",
  });

  const reduceMotion = useRef(false);

  useEffect(() => {
    reduceMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const page = pageRef.current;
    if (page) {
      const items = page.querySelectorAll(".cx-reveal");
      if (reduceMotion.current) {
        items.forEach((el) => el.classList.add("is-visible"));
      } else {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            });
          },
          { threshold: 0.15 }
        );
        items.forEach((el) => observer.observe(el));
        timers.current.push(() => observer.disconnect());
      }
    }

    // First question
    const first = window.setTimeout(
      () => {
        setMessages([{ from: "bot", text: QUESTIONS[0] }]);
        setTyping(false);
      },
      reduceMotion.current ? 0 : 900
    );

    return () => {
      window.clearTimeout(first);
      timers.current.forEach((entry) =>
        typeof entry === "function" ? entry() : window.clearTimeout(entry)
      );
    };
  }, []);

  // Keep the newest message in view and focus the input
  useEffect(() => {
    const chat = chatRef.current;
    if (chat) {
      chat.scrollTo({
        top: chat.scrollHeight,
        behavior: reduceMotion.current ? "auto" : "smooth",
      });
    }
    if (!typing && (step === 2 || step === 3 || step === 4) && status === "idle") {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [messages, typing, step, status]);

  const botSays = (text, nextStep) => {
    setTyping(true);
    const id = window.setTimeout(
      () => {
        setMessages((current) => [...current, { from: "bot", text }]);
        setTyping(false);
        if (nextStep !== undefined) setStep(nextStep);
      },
      reduceMotion.current ? 0 : TYPING_MS
    );
    timers.current.push(id);
  };

  const send = async (finalAnswers) => {
    setStatus("sending");
    setTyping(true);

    const payload = {
      role: finalAnswers.role,
      services: finalAnswers.interests,
      name: finalAnswers.name,
      email: finalAnswers.email,
      message: finalAnswers.message,
    };

    try {
      if (onSubmit) {
        await onSubmit(payload);
      } else {
        const body = [
          `I am a: ${payload.role}`,
          payload.services.length ? `Looking for: ${payload.services.join(", ")}` : "",
          `Name: ${payload.name}`,
          `Email: ${payload.email}`,
          "",
          payload.message,
        ]
          .filter((line) => line !== "")
          .join("\n");

        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
          `New inquiry from ${payload.name}`
        )}&body=${encodeURIComponent(body)}`;
      }

      setTyping(false);
      setStatus("sent");
      setMessages((current) => [
        ...current,
        {
          from: "bot",
          text: `Thank you, ${payload.name.split(" ")[0]}! Your message is on its way. We’ll reply at ${payload.email}.`,
        },
      ]);
    } catch {
      setTyping(false);
      setStatus("error");
    }
  };

  // ---- answering each step ----
  const answerRole = (role) => {
    setAnswers((a) => ({ ...a, role }));
    setMessages((m) => [...m, { from: "user", text: role }]);
    botSays(QUESTIONS[1], 1);
  };

  const answerInterests = () => {
    setAnswers((a) => ({ ...a, interests: picked }));
    setMessages((m) => [
      ...m,
      { from: "user", text: picked.length ? picked.join(", ") : "Not sure yet" },
    ]);
    botSays(QUESTIONS[2], 2);
  };

  const answerText = (event) => {
    event.preventDefault();
    const value = draft.trim();

    if (step === 2) {
      if (!value) return setError("Please tell us your name.");
      setError("");
      setAnswers((a) => ({ ...a, name: value }));
      setMessages((m) => [...m, { from: "user", text: value }]);
      setDraft("");
      botSays(`Nice to meet you, ${value.split(" ")[0]}. ${QUESTIONS[3]}`, 3);
    } else if (step === 3) {
      if (!emailPattern.test(value)) return setError("Please enter a valid email.");
      setError("");
      setAnswers((a) => ({ ...a, email: value }));
      setMessages((m) => [...m, { from: "user", text: value }]);
      setDraft("");
      botSays(QUESTIONS[4], 4);
    } else if (step === 4) {
      if (value.length < 10) return setError("Please write a few words (at least 10 characters).");
      setError("");
      const finalAnswers = { ...answers, message: value };
      setAnswers(finalAnswers);
      setMessages((m) => [...m, { from: "user", text: value }]);
      setDraft("");
      send(finalAnswers);
    }
  };

  const retry = () => {
    setStatus("idle");
    send(answers);
  };

  const restart = () => {
    timers.current.forEach((entry) => typeof entry !== "function" && window.clearTimeout(entry));
    setMessages([]);
    setStep(0);
    setStatus("idle");
    setError("");
    setDraft("");
    setPicked(initialService ? [initialService] : []);
    setAnswers({ role: "", interests: [], name: "", email: "", message: "" });
    setTyping(true);
    const id = window.setTimeout(
      () => {
        setMessages([{ from: "bot", text: QUESTIONS[0] }]);
        setTyping(false);
      },
      reduceMotion.current ? 0 : 500
    );
    timers.current.push(id);
  };

  const togglePick = (option) =>
    setPicked((current) =>
      current.includes(option) ? current.filter((item) => item !== option) : [...current, option]
    );

  const inputBusy = typing || status !== "idle";
  const textStep = step === 2 || step === 3 || step === 4;

  return (
    // overflow-x-clip (not overflow-hidden) keeps the pinned left column working
    <div
      ref={pageRef}
      className="relative isolate w-full overflow-x-clip bg-[#120B1E] text-white"
    >
      <style>{`
        .cx-reveal {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 800ms cubic-bezier(0.22, 1, 0.36, 1), transform 800ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .cx-reveal.is-visible { opacity: 1; transform: none; }

        .cx-word-mask { display: inline-block; overflow: hidden; vertical-align: bottom; padding-bottom: 0.1em; }
        .cx-word { display: inline-block; transform: translateY(112%); transition: transform 900ms cubic-bezier(0.22, 1, 0.36, 1); }
        .cx-reveal.is-visible .cx-word { transform: none; }

        .cx-spin { animation: cx-spin 24s linear infinite; }
        @keyframes cx-spin { to { transform: rotate(360deg); } }

        /* Contact method cards */
        .cx-method {
          transition: transform 400ms cubic-bezier(0.22, 1, 0.36, 1), background-color 300ms ease, border-color 300ms ease;
        }
        .cx-method:hover {
          transform: translateX(8px);
          background-color: rgb(255 255 255 / 6%);
          border-color: rgb(236 72 153 / 60%);
        }
        .cx-method:hover .cx-method-icon { background-color: #ec4899; color: #fff; }
        .cx-method-icon { transition: background-color 300ms ease, color 300ms ease; }

        .cx-pill { transition: transform 350ms cubic-bezier(0.34, 1.56, 0.64, 1), background-color 250ms ease, color 250ms ease; }
        .cx-pill:hover { transform: translateY(-3px); background-color: #ffd928; color: #120b1e; }

        /* Chat */
        .cx-bubble { animation: cx-pop 450ms cubic-bezier(0.34, 1.56, 0.64, 1) both; }
        @keyframes cx-pop {
          from { opacity: 0; transform: translateY(14px) scale(0.92); }
          to { opacity: 1; transform: none; }
        }
        .cx-dot { animation: cx-dot 1s ease-in-out infinite; }
        .cx-dot:nth-child(2) { animation-delay: 150ms; }
        .cx-dot:nth-child(3) { animation-delay: 300ms; }
        @keyframes cx-dot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-5px); opacity: 1; }
        }
        .cx-chip { transition: transform 350ms cubic-bezier(0.34, 1.56, 0.64, 1), background-color 250ms ease, color 250ms ease, border-color 250ms ease; }
        .cx-chip:hover { transform: translateY(-2px); border-color: #120b1e; }
        .cx-chip:active { transform: scale(0.94); }
        .cx-chip[aria-pressed="true"] { background-color: #120b1e; border-color: #120b1e; color: #fff; }

        .cx-chat::-webkit-scrollbar { width: 6px; }
        .cx-chat::-webkit-scrollbar-thumb { background: rgb(18 11 30 / 18%); border-radius: 999px; }

        @media (prefers-reduced-motion: reduce) {
          .cx-reveal { opacity: 1; transform: none; transition: none; }
          .cx-word { transform: none; transition: none; }
          .cx-spin, .cx-bubble, .cx-dot { animation: none; }
          .cx-method, .cx-method-icon, .cx-pill, .cx-chip { transition: none; }
        }
      `}</style>

      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-0 -z-10 h-[34rem] w-[34rem] rounded-full bg-[#EC4899]/20 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-10 -z-10 h-[26rem] w-[26rem] rounded-full bg-[#FFD928]/10 blur-[110px]" />
      <span aria-hidden="true" className="cx-spin pointer-events-none absolute -left-24 top-24 -z-10 text-[22rem] leading-none text-white/[0.04]">✦</span>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-32 sm:px-12 sm:pb-28 sm:pt-44 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* ------------------------------------------------ Left */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="cx-reveal text-[11px] font-bold uppercase tracking-[0.25em] text-[#EC4899] sm:text-xs">
            Contact
          </p>

          <h1 className="cx-reveal font-display mt-4 text-6xl font-black leading-[0.95] tracking-[-0.05em] sm:text-8xl">
            {["Talk", "to us."].map((word, index) => (
              <span key={word} className="cx-word-mask">
                <span className="cx-word" style={{ transitionDelay: `${index * 110}ms` }}>
                  {word}
                  {index === 0 ? "\u00a0" : ""}
                </span>
              </span>
            ))}
          </h1>

          <p className="cx-reveal mt-6 max-w-md text-sm leading-7 text-white/65 sm:text-base">
            {INTRO}
          </p>

          {/* Ways to reach us */}
          <ul className="cx-reveal mt-9 max-w-md space-y-3">
            <li>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="cx-method flex items-center gap-4 rounded-2xl border border-white/15 p-4"
              >
                <span className="cx-method-icon grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10">
                  <MessageCircle size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-white/45">WhatsApp</span>
                  <span className="block truncate text-base font-bold">{PHONE}</span>
                </span>
                <ArrowUpRight size={18} className="shrink-0 text-white/60" />
              </a>
            </li>

            <li className="cx-method flex items-center gap-4 rounded-2xl border border-white/15 p-4">
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex min-w-0 flex-1 items-center gap-4">
                <span className="cx-method-icon grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10">
                  <Phone size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-white/45">Call</span>
                  <span className="block truncate text-base font-bold">{PHONE}</span>
                </span>
              </a>
              <CopyButton value={PHONE} label="phone number" />
            </li>

            <li className="cx-method flex items-center gap-4 rounded-2xl border border-white/15 p-4">
              <a href={`mailto:${EMAIL}`} className="flex min-w-0 flex-1 items-center gap-4">
                <span className="cx-method-icon grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10">
                  <Mail size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-white/45">Email</span>
                  <span className="block truncate text-base font-bold">{EMAIL}</span>
                </span>
              </a>
              <CopyButton value={EMAIL} label="email address" />
            </li>

            <li className="cx-method flex items-center gap-4 rounded-2xl border border-white/15 p-4">
              <a href={`mailto:${TALENT_EMAIL}`} className="flex min-w-0 flex-1 items-center gap-4">
                <span className="cx-method-icon grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10">
                  <Mail size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-white/45">
                    Book a model or talent
                  </span>
                  <span className="block truncate text-base font-bold">{TALENT_EMAIL}</span>
                </span>
              </a>
              <CopyButton value={TALENT_EMAIL} label="talent booking email" />
            </li>
          </ul>

          {/* Social */}
          <ul className="cx-reveal mt-8 flex max-w-md flex-wrap gap-2">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cx-pill inline-flex rounded-full border border-white/20 px-4 py-2.5 text-xs font-bold"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ----------------------------------------------- Right: chat */}
        <div className="cx-reveal">
          <div className="overflow-hidden rounded-[32px] bg-white text-[#120B1E] shadow-[0_40px_90px_rgba(0,0,0,0.45)]">
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#120B1E]/10 px-6 py-5 sm:px-8">
              <div className="flex items-center gap-3">
                <span className="relative grid h-11 w-11 place-items-center rounded-full bg-[#EC4899] text-white">
                  <span className="cx-spin text-xl">✦</span>
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-[#22C55E]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-black tracking-tight">Influserv</p>
                  <p className="text-[11px] font-semibold text-[#120B1E]/50">Start a conversation</p>
                </div>
              </div>

              {/* Progress */}
              <div className="flex items-center gap-1.5" aria-label={`Step ${Math.min(step + 1, 5)} of 5`}>
                {QUESTIONS.map((_, index) => (
                  <span
                    key={index}
                    className="h-1.5 w-6 rounded-full transition-colors duration-500"
                    style={{
                      backgroundColor:
                        status === "sent" || index <= step ? "#EC4899" : "rgb(18 11 30 / 12%)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Conversation */}
            <div
              ref={chatRef}
              role="log"
              aria-live="polite"
              className="cx-chat h-[340px] space-y-3 overflow-y-auto bg-[#F7F1E5]/60 px-5 py-6 sm:h-[400px] sm:px-8"
            >
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`cx-bubble flex ${message.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <p
                    className={`max-w-[85%] break-words rounded-[20px] px-4 py-3 text-sm font-semibold leading-6 ${
                      message.from === "user"
                        ? "rounded-br-md bg-[#EC4899] text-white"
                        : "rounded-bl-md bg-[#120B1E] text-white"
                    }`}
                  >
                    {message.text}
                  </p>
                </div>
              ))}

              {typing && (
                <div className="cx-bubble flex justify-start" aria-label="Typing">
                  <span className="flex gap-1.5 rounded-[20px] rounded-bl-md bg-[#120B1E] px-4 py-4">
                    <span className="cx-dot h-2 w-2 rounded-full bg-white" />
                    <span className="cx-dot h-2 w-2 rounded-full bg-white" />
                    <span className="cx-dot h-2 w-2 rounded-full bg-white" />
                  </span>
                </div>
              )}

              {status === "error" && (
                <div className="cx-bubble rounded-2xl bg-red-50 px-4 py-3 text-xs font-semibold text-red-700" role="alert">
                  Something went wrong. You can try again, or email us at {EMAIL}.
                  <button type="button" onClick={retry} className="ml-2 underline">
                    Try again
                  </button>
                </div>
              )}
            </div>

            {/* Answer area */}
            <div className="border-t border-[#120B1E]/10 px-5 py-5 sm:px-8">
              {status === "sent" ? (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="flex items-center gap-2 text-sm font-bold">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-[#22C55E] text-white">
                      <Check size={15} />
                    </span>
                    Message sent
                  </p>
                  <button
                    type="button"
                    onClick={restart}
                    className="rounded-full border border-[#120B1E]/25 px-5 py-2.5 text-xs font-bold transition hover:bg-[#120B1E] hover:text-white"
                  >
                    Send another
                  </button>
                </div>
              ) : step === 0 ? (
                <div className="flex flex-wrap gap-2" role="group" aria-label="I am a">
                  {roles.map((role) => (
                    <button
                      key={role}
                      type="button"
                      disabled={inputBusy}
                      onClick={() => answerRole(role)}
                      className="cx-chip rounded-full border border-[#120B1E]/20 px-5 py-3 text-xs font-bold disabled:opacity-40"
                    >
                      {role}
                    </button>
                  ))}
                </div>
              ) : step === 1 ? (
                <div>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Looking for">
                    {interests.map((option) => (
                      <button
                        key={option}
                        type="button"
                        disabled={inputBusy}
                        aria-pressed={picked.includes(option)}
                        onClick={() => togglePick(option)}
                        className="cx-chip inline-flex items-center gap-1.5 rounded-full border border-[#120B1E]/20 px-5 py-3 text-xs font-bold disabled:opacity-40"
                      >
                        {picked.includes(option) && <Check size={13} />}
                        {option}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    disabled={inputBusy}
                    onClick={answerInterests}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#120B1E] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#EC4899] disabled:opacity-40"
                  >
                    {picked.length ? "Continue" : "Skip"} <ArrowUpRight size={15} />
                  </button>
                </div>
              ) : textStep ? (
                <form onSubmit={answerText} noValidate>
                  <div className="flex items-end gap-3">
                    {step === 4 ? (
                      <textarea
                        ref={inputRef}
                        rows={3}
                        maxLength={800}
                        value={draft}
                        disabled={inputBusy}
                        onChange={(e) => {
                          setDraft(e.target.value);
                          if (error) setError("");
                        }}
                        placeholder="Type your message…"
                        aria-label="Your message"
                        aria-invalid={Boolean(error)}
                        className="min-h-[88px] flex-1 resize-none rounded-2xl border border-[#120B1E]/15 bg-white px-4 py-3 text-sm font-semibold outline-none transition placeholder:text-[#120B1E]/35 focus:border-[#EC4899] disabled:opacity-50"
                      />
                    ) : (
                      <input
                        ref={inputRef}
                        type={step === 3 ? "email" : "text"}
                        autoComplete={step === 3 ? "email" : "name"}
                        value={draft}
                        disabled={inputBusy}
                        onChange={(e) => {
                          setDraft(e.target.value);
                          if (error) setError("");
                        }}
                        placeholder={step === 3 ? "you@email.com" : "Your name"}
                        aria-label={step === 3 ? "Your email" : "Your name"}
                        aria-invalid={Boolean(error)}
                        className="h-12 flex-1 rounded-full border border-[#120B1E]/15 bg-white px-5 text-sm font-semibold outline-none transition placeholder:text-[#120B1E]/35 focus:border-[#EC4899] disabled:opacity-50"
                      />
                    )}

                    <button
                      type="submit"
                      disabled={inputBusy}
                      aria-label={step === 4 ? "Send message" : "Send"}
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#EC4899] text-white transition hover:bg-[#120B1E] disabled:opacity-40"
                    >
                      {status === "sending" ? (
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      ) : (
                        <ArrowUp size={18} />
                      )}
                    </button>
                  </div>

                  <div className="mt-2 flex items-start justify-between gap-3">
                    {error ? (
                      <p role="alert" className="text-xs font-semibold text-red-600">{error}</p>
                    ) : (
                      <span />
                    )}
                    {step === 4 && (
                      <span className="shrink-0 text-[11px] tabular-nums text-[#120B1E]/40">{draft.length} / 800</span>
                    )}
                  </div>
                </form>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}