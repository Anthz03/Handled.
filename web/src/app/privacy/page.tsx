import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/Section";
import { hasEmail, site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", description: `How ${site.name} collects and protects personal information.` };

export default function Privacy() {
  return (
    <>
      <PageHeader title="Privacy Policy" body="Last updated: December 2026." />
      <section className="container-x max-w-3xl! py-14 prose-body">
        <p>{site.name} ({site.location}) respects your privacy and is committed to protecting your personal information in accordance with the Data Privacy Act of 2012 (Republic Act No. 10173).</p>
        <h2>Information we collect</h2>
        <p>We only collect information you choose to give us through our contact form or Messenger: your name, email address, and, if you add them, your contact number, business name and type, the service you need, a link to your Facebook page, Google Maps listing or website, and your message.</p>
        <p>This website does not use analytics or advertising trackers.</p>
        <h2>How it is handled</h2>
        <p>When you send the form, your details are delivered to our email inbox through Resend, an email delivery service. The website is hosted on Vercel. We do not keep your details in a separate database.</p>
        <h2>Why we collect it</h2>
        <ul>
          <li>To evaluate and respond to your inquiry</li>
          <li>To communicate with you about your project</li>
          <li>To provide the consulting or development services you request</li>
        </ul>
        <h2>Sharing</h2>
        <p>We do not sell your information. We only share it with service providers that help us operate (for example, email and hosting providers), and only as needed for the purposes above.</p>
        <h2>Retention</h2>
        <p>We keep inquiry information only as long as needed for the purposes above or as required by law, after which it is deleted. You can ask us to delete it at any time.</p>
        <h2>Your rights</h2>
        <p>You have the right to be informed, to access, correct, and request deletion of your personal data, and to object to its processing. To exercise these rights, {hasEmail ? <>email us at <a className="text-brand" href={`mailto:${site.email}`}>{site.email}</a></> : <>reach us through our <Link className="text-brand" href="/contact">contact page</Link></>}.</p>
      </section>
    </>
  );
}
