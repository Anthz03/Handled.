import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/Button";
import { MessengerButton } from "@/components/MessengerButton";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Handled about a website, booking system, or a free preview of your new site.",
};

export default function Contact() {
  const items: { icon: typeof Mail; label: string; value: string; href?: string }[] = [
    ...site.contacts.flatMap((c) => [
      { icon: Mail, label: `Email ${c.name}`, value: c.email, href: `mailto:${c.email}` },
      { icon: Phone, label: `Call ${c.name}`, value: c.phone, href: `tel:${c.phone.replace(/\s/g, "")}` },
    ]),
    { icon: MapPin, label: "Location", value: site.location },
    { icon: Clock, label: "Operating hours", value: site.hours },
  ];
  // Placeholder links ("#") stay hidden, as in the footer
  const socials = [
    { label: "Facebook", href: site.socials.facebook },
    { label: "LinkedIn", href: site.socials.linkedin },
    { label: "Instagram", href: site.socials.instagram },
  ].filter((s) => s.href && s.href !== "#");
  return (
    <>
      <PageHeader title="Let's talk." body="Questions, ideas, or just want to say hi? We usually reply within 1–2 business days." />
      <section className="container-x grid gap-12 py-20 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          <ul className="space-y-5">
            {items.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="group flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-ink/20 text-navy"><Icon className="h-5 w-5" /></span>
                <div>
                  <p className="font-display text-sm font-bold text-slate">{label}</p>
                  {href ? <a href={href} className="mt-1 block text-lg font-bold text-navy hover:text-brand">{value}</a> : <p className="mt-1 text-lg font-bold text-navy">{value}</p>}
                </div>
              </li>
            ))}
          </ul>
          <MessengerButton />
          {socials.length > 0 && (
            <div className="flex gap-4 text-sm font-semibold">
              {socials.map((s) => <a key={s.label} href={s.href} className="inline-flex min-h-[44px] items-center text-brand hover:text-navy">{s.label}</a>)}
            </div>
          )}
          <div className="rounded-2xl bg-ink p-8 text-paper on-dark">
            <h2 className="text-lg font-bold">Want to see your site first?</h2>
            <p className="mt-2 text-sm text-white/70">Request a free homepage preview. No commitment.</p>
            <div className="mt-5"><Button href="/start-project" variant="light">Get my free preview</Button></div>
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
