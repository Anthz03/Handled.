import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/Section";
import { site } from "@/lib/site";
import { pricingTerms } from "@/lib/data";

export const metadata: Metadata = { title: "Terms and Conditions", description: `Terms for using the ${site.name} website and working with us.` };

export default function Terms() {
  return (
    <>
      <PageHeader title="Terms and Conditions" body="Last updated: December 2026." />
      <section className="container-x max-w-3xl! py-14 prose-body">
        <p>{site.name} is run by its two co-founders, {site.contacts.map((c) => c.name).join(" and ")}, from {site.location}. By using this website, you agree to these terms.</p>
        <h2>Website content</h2>
        <p>Content on this site is for general information. Each project in our portfolio is labeled as a client project, prototype, course project, or concept project, and team projects say what we built.</p>
        <h2>Inquiries and the free preview</h2>
        <p>Sending an inquiry or asking for a free homepage preview does not create a contract and costs nothing. If you don&apos;t like the preview, you owe us nothing.</p>
        <h2>Payments and revisions</h2>
        <p>Before any paid work, we agree in writing on the scope, price, and timeline. Unless that agreement says otherwise:</p>
        <ul>{pricingTerms.map((t) => <li key={t}>{t}</li>)}</ul>
        <p>Current prices are on our <Link className="text-brand" href="/pricing">pricing page</Link>. The Care Plan is optional and can be stopped at any time.</p>
        <h2>Your content</h2>
        <p>You keep ownership of the text, photos, logos, and other material you give us, and you confirm you have the right to use them. We use them only to build and run your site.</p>
        <h2>Our content</h2>
        <p>The {site.name} name, logo, and the content of this website belong to {site.name} and may not be reused without permission.</p>
        <h2>Privacy</h2>
        <p>How we handle your personal information is explained in our <Link className="text-brand" href="/privacy">Privacy Policy</Link>.</p>
        <h2>Governing law</h2>
        <p>These terms are governed by the laws of the Republic of the Philippines.</p>
        <h2>Contact</h2>
        <p>Questions about these terms? Email <a className="text-brand" href={`mailto:${site.email}`}>{site.email}</a> or reach us through our <Link className="text-brand" href="/contact">contact page</Link>.</p>
      </section>
    </>
  );
}
