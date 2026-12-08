"use client";
import { TriangleAlert } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { hasEmail, site } from "@/lib/site";

const businessTypes = ["Café", "Restaurant", "Barbershop", "Salon", "Clinic", "Studio or gym", "Shop", "Other"];
const needs = ["Free website preview", "Starter Page", "Business Site", "Booking or ordering system", "AI Messenger assistant", "Something else"];

// Posts to /api/contact (Resend). If email isn't configured or fails, the visitor is shown direct contact options instead.
export function ContactForm({ preview = false, topic = "" }: { preview?: boolean; topic?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "fallback">("idle");
  const [error, setError] = useState(""); // from the server, about the whole form
  const [errors, setErrors] = useState<Record<string, string>>({}); // by field name

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const email = String(data.email || "").trim();
    const found: Record<string, string> = {};
    if (!String(data.name || "").trim()) found.name = "Enter your name.";
    if (!email) found.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) found.email = "Enter an email address like name@example.com.";
    if (!String(data.message || "").trim()) found.message = "Write a short message.";
    setErrors(found);
    setError("");
    const first = Object.keys(found)[0];
    if (first) return (form.elements.namedItem(first) as HTMLElement).focus();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (res.ok) return setStatus("sent");
      if (res.status === 400) {
        const body = await res.json().catch(() => ({}));
        setStatus("idle");
        return setError(body.error || "Please check the form and try again.");
      }
      setStatus("fallback");
    } catch {
      setStatus("fallback");
    }
  }

  if (status === "sent")
    return (
      <div role="status" className="relative rounded-2xl border border-ink/15 bg-paper p-8 md:p-12">
        <h2 className="text-3xl font-extrabold text-navy">Got it, salamat!</h2>
        <p className="mt-3 leading-relaxed text-slate">We&apos;ll get back to you within 1 to 2 business days{preview ? " with your free preview" : ""}.</p>
      </div>
    );

  const input = "mt-2 w-full rounded-2xl border border-steel bg-transparent px-5 py-3.5 text-base font-normal text-navy aria-invalid:border-2 aria-invalid:border-ink transition-colors placeholder:text-steel hover:border-ink focus:border-ink";
  const check = (name: string) => ({ name, required: true, "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${name}-error` : undefined });
  const problem = (name: string) => errors[name] && <p id={`${name}-error`} className="mt-2 flex items-center gap-2 text-sm font-semibold text-navy"><TriangleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />{errors[name]}</p>;
  return (
    <form onSubmit={onSubmit} onChange={(e) => { const { name } = e.target as unknown as HTMLInputElement; if (errors[name]) setErrors({ ...errors, [name]: "" }); }} noValidate className="space-y-5 rounded-2xl border border-ink/15 bg-paper p-6 md:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label className="block text-sm font-medium text-navy">Your name *<input {...check("name")} autoComplete="name" className={input} /></label>{problem("name")}</div>
        <div><label className="block text-sm font-medium text-navy">Email *<input {...check("email")} type="email" autoComplete="email" className={input} /></label>{problem("email")}</div>
        <label className="block text-sm font-medium text-navy">Mobile number<input name="phone" type="tel" autoComplete="tel" className={input} /></label>
        <label className="block text-sm font-medium text-navy">Business name<input name="business" autoComplete="organization" className={input} /></label>
        <label className="block text-sm font-medium text-navy">
          Type of business
          <select name="businessType" className={input} defaultValue="">
            <option value="">Choose one</option>
            {businessTypes.map((b) => <option key={b}>{b}</option>)}
          </select>
        </label>
        <label className="block text-sm font-medium text-navy">
          What do you need?
          <select name="need" className={input} defaultValue={preview ? needs[0] : ""}>
            <option value="">Choose one</option>
            {needs.map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
      </div>
      <label className="block text-sm font-medium text-navy">Facebook page, Google Maps, or current website<input name="link" type="url" placeholder="https://" className={input} /></label>
      <div>
      <label className="block text-sm font-medium text-navy">
        {preview ? "Anything we should know? *" : "Message *"}
        <textarea {...check("message")} rows={5} className={input} defaultValue={topic ? `I'm interested in: ${topic}\n\n` : ""} />
      </label>
      {problem("message")}
      </div>
      {/* honeypot: hidden from people, bots fill it */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {error && <p role="alert" className="rounded-xl bg-navy px-4 py-3 text-sm font-medium text-white on-dark"><TriangleAlert className="mr-2 inline h-4 w-4 align-[-2px]" aria-hidden="true" />{error}</p>}
      {status === "fallback" && (
        <p role="alert" className="rounded-xl bg-brand/10 px-4 py-3 text-sm font-medium text-navy">
          Our form isn&apos;t accepting messages right now.{" "}
          {hasEmail && <>Please email us at <a className="font-bold text-brand" href={`mailto:${site.email}`}>{site.email}</a>{site.socials.messenger ? " or " : "."}</>}
          {site.socials.messenger && <><a className="font-bold text-brand" href={site.socials.messenger} target="_blank" rel="noreferrer">{hasEmail ? "message us on Messenger" : "Please message us on Messenger"}</a>.</>}
          {!hasEmail && !site.socials.messenger && <>You can message either of us on LinkedIn instead, from the <Link className="font-bold underline underline-offset-4" href="/team">team page</Link>.</>}
        </p>
      )}
      <p className="text-sm text-slate">We use your details to reply to you. See our <Link href="/privacy" className="font-semibold text-navy underline underline-offset-4">privacy policy</Link>.</p>
      <button type="submit" disabled={status === "sending"} className="w-full rounded-2xl min-h-[48px] liquid-fill [--b1:var(--color-ink)] [--b2:var(--color-sand)] hover:text-ink px-7 py-3.5 text-sm font-semibold text-paper disabled:opacity-60 sm:w-auto">
        {status === "sending" ? "Sending…" : preview ? "Get my free preview" : "Send message"}
      </button>
    </form>
  );
}
