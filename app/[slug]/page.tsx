import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero, CTABand } from "@/components/Common";
import { ContentBlocks, FAQAccordion, Breadcrumbs, ServiceCard, AreaCard } from "@/components/Content";
import { services } from "@/lib/data/services";
import { locations } from "@/lib/data/locations";
import { blogPosts } from "@/lib/data/blog";
import { SITE } from "@/lib/site";
import { servicePageSchema, faqPageSchema, breadcrumbSchema, locationWebPageSchema, socialMeta } from "@/lib/schema";
import { images } from "@/lib/data/images";

export async function generateStaticParams() {
  const serviceParams = services.map((s) => ({ slug: s.slug }));
  const locationParams = locations.map((l) => ({ slug: l.slug }));
  return [...serviceParams, ...locationParams];
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const service = services.find((s) => s.slug === params.slug);
  if (service) {
    return {
      title: service.title,
      description: service.metaDescription,
      alternates: { canonical: `/${service.slug}` },
      ...socialMeta(service.title, service.metaDescription, `/${service.slug}`),
    };
  }
  const location = locations.find((l) => l.slug === params.slug);
  if (location) {
    return {
      title: location.h1,
      description: location.metaDescription,
      alternates: { canonical: `/${location.slug}` },
      ...socialMeta(location.title, location.metaDescription, `/${location.slug}`),
    };
  }
  return {};
}

export default function DynamicPage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);
  if (service) return <ServicePageView slug={params.slug} />;

  const location = locations.find((l) => l.slug === params.slug);
  if (location) return <LocationPageView slug={params.slug} />;

  notFound();
}

function ServicePageView({ slug }: { slug: string }) {
  const service = services.find((s) => s.slug === slug)!;
  const related = services.filter((s) => service.relatedServiceSlugs.includes(s.slug));
  // Guides that support this service (set through each guide's relatedServiceSlugs).
  const guides = blogPosts.filter((p) => p.relatedServiceSlugs.includes(service.slug)).slice(0, 4);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: service.cluster },
    { label: service.navLabel },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicePageSchema(service)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema(service.faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbItems)) }} />

      <Breadcrumbs items={breadcrumbItems} />
      <Hero
        h1={service.h1}
        subhead={service.intro}
        primaryLabel="Request Service"
        urgent={service.slug === "emergency-plumbing-tupelo-ms"}
        image={images[service.slug]}
      />

      <div className="mx-auto max-w-6xl px-4 py-12 md:grid md:grid-cols-3 md:gap-12">
        <div className="md:col-span-2">
          <ContentBlocks blocks={service.body} />

          <h2 className="mt-10 mb-3 font-display text-xl font-bold text-navy">Frequently Asked Questions</h2>
          <FAQAccordion items={service.faqs} />
        </div>

        <aside className="mt-10 md:mt-0">
          {related.length > 0 && (
            <div className="rounded-xl border border-black/10 bg-white p-5">
              <h3 className="mb-3 font-display font-bold text-navy">Related Services</h3>
              <div className="space-y-3">
                {related.map((r) => (
                  <ServiceCard key={r.slug} service={r} />
                ))}
              </div>
            </div>
          )}

          {guides.length > 0 && (
            <div className="mt-6 rounded-xl border border-black/10 bg-white p-5">
              <h3 className="mb-3 font-display font-bold text-navy">Helpful Guides</h3>
              <ul className="space-y-2 text-sm">
                {guides.map((g) => (
                  <li key={g.slug}>
                    <a href={`/blog/${g.slug}`} className="font-medium text-brand hover:underline">
                      {g.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      <CTABand label={service.ctaLabel} />
    </>
  );
}

function LocationPageView({ slug }: { slug: string }) {
  const location = locations.find((l) => l.slug === slug)!;
  const neighbors = locations.filter((l) => location.neighborSlugs.includes(l.slug));

  // Prefer this town's curated, relevant services; fall back to a general spread
  // so towns without featuredServiceSlugs still show something.
  const linkedServices = location.featuredServiceSlugs
    ? location.featuredServiceSlugs
        .map((slug) => services.find((s) => s.slug === slug))
        .filter((s): s is (typeof services)[number] => Boolean(s))
    : services.slice(0, 8);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Areas We Serve", href: "/#areas" },
    { label: location.name },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(locationWebPageSchema(location)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbItems)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema(location.faqs)) }} />

      <Breadcrumbs items={breadcrumbItems} />
      <Hero h1={location.h1} subhead={location.distanceNote} primaryLabel="Request Service" />

      <div className="mx-auto max-w-6xl px-4 py-12">
        <p className="mb-6 max-w-prose leading-relaxed text-ink/90">{location.reasoning}</p>

        {/* Town-specific content — real local context, unique per page */}
        {location.localBody && <ContentBlocks blocks={location.localBody} />}

        {!location.brief && (
          <>
            <h2 className="mb-3 mt-8 font-display text-xl font-bold text-navy">
              Plumbing Services in {location.name}
            </h2>
            {/* Links only: repeating service descriptions here makes the town pages near-duplicates. */}
            <ul className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {linkedServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/${s.slug}`}
                    className="flex h-full items-center justify-between rounded-lg border border-black/10 bg-white px-4 py-3 font-medium text-navy transition hover:border-brand hover:text-brand"
                  >
                    {location.serviceNotes?.[s.slug] ? (
                      <span>
                        {s.navLabel}
                        <span className="mt-0.5 block text-sm font-normal text-muted">{location.serviceNotes[s.slug]}</span>
                      </span>
                    ) : (
                      s.navLabel
                    )}
                    <span aria-hidden="true" className="text-brand">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}

        {location.brief && (
          <p className="mb-8 max-w-prose text-ink/90">
            The same full range of residential and commercial plumbing service available throughout Tupelo and the
            surrounding area is available in {location.name} as well.{" "}
            <a href="/#services" className="font-medium text-brand">
              View all services →
            </a>
          </p>
        )}

        {neighbors.length > 0 && (
          <>
            <h2 className="mb-3 font-display text-xl font-bold text-navy">Nearby Areas</h2>
            <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {neighbors.map((n) => (
                <AreaCard key={n.slug} location={n} />
              ))}
            </div>
          </>
        )}

        <h2 className="mb-3 font-display text-xl font-bold text-navy">What to Expect When You Call</h2>
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-black/10 bg-white p-5">
            <p className="mb-1 font-display font-bold text-navy">1. Describe the Problem</p>
            <p className="text-sm text-muted">
              Call or request service and describe what&rsquo;s happening — that&rsquo;s enough to get the right next
              step moving, even without knowing the exact cause yet. Include your street or road name so coverage can
              be confirmed.
            </p>
          </div>
          <div className="rounded-xl border border-black/10 bg-white p-5">
            <p className="mb-1 font-display font-bold text-navy">
              2. Talk It Through With a Local Plumber
            </p>
            <p className="text-sm text-muted">
              We pass your request to a local plumber. The plumber discusses the problem with you, assesses it, and
              explains the options. Ask about the cost before you approve any work.
            </p>
          </div>
          <div className="rounded-xl border border-black/10 bg-white p-5">
            <p className="mb-1 font-display font-bold text-navy">3. Same-Day Repairs & 24/7 Emergencies</p>
            <p className="text-sm text-muted">
              Emergency plumbing is available around the clock, and same-day appointments are available for routine
              repairs in {location.name}. Call to discuss the problem and confirm a time.
            </p>
          </div>
        </div>

        <h2 className="mb-3 font-display text-xl font-bold text-navy">Frequently Asked Questions</h2>
        <FAQAccordion items={location.faqs} />
      </div>

      <CTABand label={`Need a Plumber in ${location.name}?`} />
    </>
  );
}