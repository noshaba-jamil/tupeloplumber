import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Content";
import { SITE, fullAddress } from "@/lib/site";
import { breadcrumbSchema, socialMeta } from "@/lib/schema";

// Keep this page in step with what the site really does. Update it if you add
// analytics, call tracking, or ads, or if you change who receives requests.
const UPDATED = "December 30, 2026";

const pageTitle = "Privacy Policy";
const description =
  "How Tupelo Plumber collects, uses, and shares the details you send through our website or by phone.";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: "/privacy-policy" },
  ...socialMeta(`${pageTitle} | ${SITE.name}`, description, "/privacy-policy"),
};

const h2 = "mb-3 mt-10 font-display text-xl font-bold text-navy";
const p = "mb-4 leading-relaxed text-ink/90";
const ul = "mb-4 list-disc space-y-2 pl-5 text-ink/90";

export default function PrivacyPolicyPage() {
  const breadcrumbItems = [{ label: "Home", href: "/" }, { label: pageTitle }];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbItems)) }}
      />
      <Breadcrumbs items={breadcrumbItems} />
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="mb-2 font-display text-3xl font-extrabold tracking-tight text-navy md:text-4xl">{pageTitle}</h1>
        <p className="mb-8 text-sm text-muted">Last updated: {UPDATED}</p>

        <p className={p}>
          {SITE.name} respects your privacy. This page explains what we collect when you use this website or call us,
          why we need it, and who receives it.
        </p>

        <h2 className={h2}>What We Collect</h2>
        <ul className={ul}>
          <li>
            <strong>Request form:</strong> your name, phone number, email address, location, the service you need, how
            urgent it is, and your message. Only your first name and phone number are required.
          </li>
          <li>
            <strong>Calls and emails:</strong> your contact details, your address, and what you tell us about the
            problem.
          </li>
          <li>
            <strong>Technical data:</strong> our website host may log basic information, such as your IP address and
            browser type, to run and protect the site.
          </li>
        </ul>

        <h2 className={h2}>How We Use It</h2>
        <ul className={ul}>
          <li>To answer your request and confirm coverage and timing</li>
          <li>To connect you with a local plumber</li>
          <li>To follow up on your request, including any problem with a repair</li>
          <li>To prevent spam and misuse of the site</li>
        </ul>

        <h2 className={h2}>Who We Share It With</h2>
        <p className={p}>
          We share your details with the local plumber who handles your request, so they can contact you and do the
          work. That plumber is responsible for how they handle your details.
        </p>
        <p className={p}>
          We also use service providers that process data for us, including our website host and our email provider. We
          may share information if the law requires it.
        </p>

        <h2 className={h2}>Cookies and Maps</h2>
        <p className={p}>
          We don&rsquo;t use advertising or analytics cookies on this site. Some pages show a Google map, and Google may
          collect data or set cookies when it loads. See{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand underline"
          >
            Google&rsquo;s Privacy Policy
          </a>
          .
        </p>

        <h2 className={h2}>How Long We Keep It</h2>
        <p className={p}>
          We keep your details for as long as we need them to handle your request, follow up on the work, and keep
          necessary business records.
        </p>

        <h2 className={h2}>Your Choices</h2>
        <p className={p}>
          You can ask to see, correct, or delete the details we hold about you. Email or call us, and we&rsquo;ll ask
          for enough information to find your request. We may need to keep some records where the law requires it. For
          details already shared with a plumber, you may also need to contact that plumber.
        </p>

        <h2 className={h2}>Security</h2>
        <p className={p}>
          The website uses an encrypted (HTTPS) connection. No method of sending or storing information is completely
          secure, so please don&rsquo;t send payment card or other sensitive details through the form.
        </p>

        <h2 className={h2}>Children</h2>
        <p className={p}>
          This website is for adults arranging plumbing service. We don&rsquo;t knowingly collect information from
          children under 13.
        </p>

        <h2 className={h2}>Changes to This Policy</h2>
        <p className={p}>If we change this policy, we&rsquo;ll post the new version here and update the date above.</p>

        <h2 className={h2}>Contact Us</h2>
        <p className={p}>
          {SITE.name}
          <br />
          {fullAddress}
          <br />
          <a href={`tel:${SITE.phoneTel}`} className="text-brand">
            {SITE.phoneDisplay}
          </a>
          <br />
          <a href={`mailto:${SITE.email}`} className="text-brand">
            {SITE.email}
          </a>
        </p>
      </div>
    </>
  );
}
