import type { Metadata } from "next";
import { Hero, SectionHeading, CTABand } from "@/components/Common";
import { ServiceCard, AreaCard, FAQAccordion } from "@/components/Content";
import {
  TrustStats,
  WhyChooseUs,
  QuickContact,
  QuickLinks,
  LocationMap,
  FromTheBlog,
} from "@/components/HomeSections";
import { PriceGuide } from "@/components/PriceGuide";
import { BeforeYouCall } from "@/components/BeforeYouCall";
import { services } from "@/lib/data/services";
import { locations } from "@/lib/data/locations";
import { SITE } from "@/lib/site";
import { faqPageSchema, socialMeta } from "@/lib/schema";
import { images } from "@/lib/data/images";
import { Reveal } from "@/components/Reveal";

const homeTitle = "Plumber in Tupelo, MS | Local Plumbing Services";
const homeDescription = `Plumber in Tupelo, MS: emergency repairs, drain cleaning, water heaters, leaks and sewer lines. See typical local prices, then call ${SITE.phoneDisplay}.`;

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: "/" },
  ...socialMeta(homeTitle, homeDescription, "/"),
};

const clusters = [
  "Core Plumbing",
  "Drain & Sewer",
  "Water Heaters",
  "Leaks & Pipes",
  "Fixtures",
  "Specialized",
];

export default function HomePage() {
  const tier1 = locations.filter((l) => l.tier === 1);
  const emergency = services.find(
    (s) => s.slug === "emergency-plumbing-tupelo-ms",
  )!;

  // Each answer opens with a direct 40-60 word reply (used for the page and the FAQ schema).
  const homeFaqs = [
    {
      q: "What plumbing services are available in Tupelo, MS?",
      a: "Tupelo Plumber connects you with local plumbers for emergency plumbing, drain cleaning, hydro jetting, sewer line repair, water heater repair and installation, leak detection, repiping, water lines, fixtures, gas lines, filtration, and sump pumps for homes and businesses in Tupelo and nearby Lee County towns.",
    },
    {
      q: "How much does a plumber cost in Tupelo, MS?",
      a: "Typical Tupelo-area ranges: drain cleaning $100–$300, water heater repair $100–$450, tank water heater replacement $800–$2,700, leak detection and minor leak repair $150–$500, and localized sewer line repair $1,000–$5,500. These are estimates, not quotes. Home age, access, and parts change the final price, so ask the plumber for a price before you approve any work.",
    },
    {
      q: "When should I call an emergency plumber?",
      a: "Call right away for a burst pipe, a leak you can't stop, sewage backing up into drains, or a complete loss of water. Shut off the main water valve first to limit damage. If you smell gas, leave the home and call 911 or the gas utility before calling a plumber.",
    },
    {
      q: "Is there a call-out fee?",
      a: `No. There's no call-out fee, so nothing is charged just for someone to come look at the problem. There's also no extra charge for nights, weekends, or holidays. Call ${SITE.phoneDisplay} to get started.`,
    },
    {
      q: "Why is my water cold when it should be hot?",
      a: "Most often it's a water heater problem: a tripped breaker or pilot light, a failed heating element or thermostat, or a tank full of sediment. A faulty mixing valve can also cause it. Our guide to cold water explains each cause and what to check before you call.",
    },
    {
      q: "What areas near Tupelo do you serve?",
      a: "Tupelo plus Saltillo, Verona, Shannon, Mooreville, Guntown, Baldwyn, Fulton, Pontotoc, Nettleton, and other nearby Lee County communities. Give your street or road name when you call so coverage for your address can be confirmed before anyone is sent.",
    },
    {
      q: "How do I request plumbing service?",
      a: `Call ${SITE.phoneDisplay}. Emergency calls target a ${SITE.emergencyArrivalMinutes}-minute arrival. For routine work, use the request form. Describe what's happening and your address or nearest road. You don't need to know the exact cause.`,
    },
    {
      q: "Can I fix a clog or leak myself, or do I need a plumber?",
      a: "A plunger or a new washer is fine for simple clogs and drips. Call a plumber when a clog keeps returning, several drains back up together, you see sewage, water pressure drops suddenly, or you suspect a hidden leak. Those usually mean a problem further down the line.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPageSchema(homeFaqs)),
        }}
      />
      <Hero
        eyebrow="24/7 Plumbing Services in Tupelo, MS"
        h1="Plumber in Tupelo, MS"
        subhead="Burst pipe, backed-up drain, or no hot water? We answer every call, day or night, and connect you fast with a local plumber in Tupelo, MS and nearby towns."
        primaryLabel="Request Service"
        image={images.hero}
      />

      <TrustStats />

      {/* At a Glance — single Who/What/Where/When answer block. This is the ONLY place this appears. */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeading kicker="At a Glance">
          Plumbing Service in Tupelo, MS
        </SectionHeading>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="mb-2 font-display font-bold text-navy">
              Who We Serve
            </h3>
            <p className="text-ink/80">
              Tupelo Plumber connects homes and businesses in and around Tupelo, MS with local plumbers, covering everyday repairs,
              emergencies, and the full range of drain, water heater, and
              fixture work. The plumber who takes your job does the work.
            </p>
          </div>
          <div>
            <h3 className="mb-2 font-display font-bold text-navy">
              What We Handle
            </h3>
            <p className="text-ink/80">
              Everything from a running toilet or dripping faucet to burst
              pipes, sewer line problems, water heater failures, and low water
              pressure. The full service list is below — each service has its
              own dedicated page with more detail.
            </p>
          </div>
          <div>
            <h3 className="mb-2 font-display font-bold text-navy">
              Where We Work
            </h3>
            <p className="text-ink/80">
              Tupelo and the surrounding Lee County area, including Saltillo,
              Verona, Shannon, Mooreville, Guntown, Baldwyn, Fulton, Pontotoc,
              and Nettleton, plus several smaller communities further out. See
              the full service area list below.
            </p>
          </div>
          <div>
            <h3 className="mb-2 font-display font-bold text-navy">
              When We&rsquo;re Available
            </h3>
            <p className="text-ink/80">
              Emergency plumbing service is available 24/7, including nights,
              weekends, and holidays. Routine repairs can typically be scheduled
              same-day.
            </p>
          </div>
        </div>
      </section>

      <QuickContact />

      {/* Emergency — brief introduction + link ONLY. The dedicated emergency page owns this intent. */}
      <section className="border-b border-black/5 bg-red-50">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="mb-3 font-display text-xl font-bold text-red-900">
            Is This a Plumbing Emergency?
          </h2>
          <p className="mb-4 max-w-2xl text-red-900/80">
            A burst pipe, an active leak, or a sewage backup needs attention
            right away — waiting can turn a repair into a much larger job, or
            cause damage to floors, walls, and belongings.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`tel:${SITE.phoneTel}`}
              className="rounded-full bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700"
            >
              Call the Emergency Line: {SITE.phoneDisplay}
            </a>
            <a
              href={`/${emergency.slug}`}
              className="text-sm font-semibold text-red-900 underline"
            >
              Emergency Plumbing in Tupelo →
            </a>
            <a
              href="/plumbing-repair-tupelo-ms"
              className="text-sm font-semibold text-red-900 underline"
            >
              Something that can be scheduled instead? See Plumbing Repair →
            </a>
          </div>
        </div>
      </section>

      {/* Common Plumbing Problems — symptom → service diagnostic gateway. */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeading kicker="Not Sure Where to Start?">
          Common Plumbing Problems in Tupelo Homes
        </SectionHeading>
        <p className="mb-6 max-w-2xl text-ink/80">
          A few issues account for most plumbing calls — knowing which category
          a problem falls into gets you to the right page faster.
        </p>
        <ul className="space-y-3 text-ink/90">
          <li>
            <strong>Drains that clog repeatedly in the same spot</strong>{" "}
            usually mean buildup along the pipe wall, not just a single blockage
            — see{" "}
            <a href="/drain-cleaning-tupelo-ms" className="text-brand underline">
              Drain Cleaning
            </a>{" "}
            and{" "}
            <a href="/hydro-jetting-tupelo-ms" className="text-brand underline">
              Hydro Jetting
            </a>
            .
          </li>
          <li>
            <strong>
              No hot water, or water that&rsquo;s lukewarm and inconsistent
            </strong>
            , often points to a water heater problem — see{" "}
            <a
              href="/water-heater-repair-tupelo-ms"
              className="text-brand underline"
            >
              Water Heater Repair
            </a>
            , or read{" "}
            <a href="/blog/why-is-my-water-cold" className="text-brand underline">
              why your water is running cold
            </a>
            .
          </li>
          <li>
            <strong>A rising water bill with no obvious cause</strong> often
            points to a hidden leak — see{" "}
            <a href="/leak-detection-tupelo-ms" className="text-brand underline">
              Leak Detection
            </a>
            .
          </li>
          <li>
            <strong>Multiple drains backing up at once</strong>, or sewage odor
            in the yard, usually means the main sewer line — see{" "}
            <a
              href="/sewer-line-repair-tupelo-ms"
              className="text-brand underline"
            >
              Sewer Line Repair
            </a>
            .
          </li>
          <li>
            <strong>Leaks that show up in different places over time</strong>,
            or discolored water, can indicate the pipe material itself is aging
            out — see{" "}
            <a href="/repiping-tupelo-ms" className="text-brand underline">
              Repiping
            </a>
            .
          </li>
          <li>
            <strong>Weak or fluctuating water pressure</strong> can come from
            several different causes — see{" "}
            <a href="/water-pressure-tupelo-ms" className="text-brand underline">
              Low Water Pressure Repair
            </a>
            .
          </li>
        </ul>
        <p className="mt-6 text-sm text-muted">
          If none of these match what you&rsquo;re seeing,{" "}
          <a
            href="/plumbing-repair-tupelo-ms"
            className="font-medium text-brand"
          >
            Plumbing Repair
          </a>{" "}
          is the right starting point — or call and describe what&rsquo;s
          happening.
        </p>
      </section>

      <PriceGuide />

      <WhyChooseUs />

      {/* Plumbing Services — the ONE comprehensive service grid on this page. */}
      <section id="services" className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading kicker="What We Do">
            Plumbing Services in Tupelo, MS
          </SectionHeading>
          {clusters.map((cluster) => (
            <div key={cluster} className="mb-10 last:mb-0">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink/80">
                {cluster}
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {services
                  .filter((s) => s.cluster === cluster)
                  .map((s, i) => (
                    <Reveal key={s.slug} delay={i * 60}>
                      <ServiceCard service={s} />
                    </Reveal>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <BeforeYouCall />

      {/* How It Works — the ONE process explanation on this page. */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeading kicker="How It Works">
          What Happens When You Call
        </SectionHeading>
        <div className="grid gap-6 sm:grid-cols-3">
          <div>
            <p className="mb-1 font-display font-bold text-navy">
              1. Describe the Problem
            </p>
            <p className="text-sm text-muted">
              Call {SITE.phoneDisplay} or use the contact form. Knowing roughly
              where the problem is, whether it&rsquo;s getting worse, and having
              your address ready helps — but a specific diagnosis isn&rsquo;t
              needed to get started.
            </p>
          </div>
          <div>
            <p className="mb-1 font-display font-bold text-navy">
              2. Get an Accurate Diagnosis
            </p>
            <p className="text-sm text-muted">
              The actual cause gets identified before recommending a fix — not a
              guess based on symptoms alone.
            </p>
          </div>
          <div>
            <p className="mb-1 font-display font-bold text-navy">
              3. Same-Day or 24/7 for Emergencies
            </p>
            <p className="text-sm text-muted">
              Emergency plumbing is available around the clock, and same-day
              scheduling applies to routine repairs too.
            </p>
          </div>
        </div>
        <p className="mt-6 max-w-2xl text-sm text-ink/80">
          Curious what common jobs cost? See the{" "}
          <a href="#prices" className="font-medium text-brand underline">
            typical prices above
          </a>
          , or the{" "}
          <a href="/faq" className="font-medium text-brand underline">
            Costs and Estimates section of the FAQ
          </a>
          .
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <SectionHeading kicker="Why It Matters">
          Why a Professional Diagnosis Matters
        </SectionHeading>
        <p className="max-w-3xl leading-relaxed text-ink/80">
          Some plumbing issues are genuinely simple — a plunger clears most
          everyday clogs, and a worn washer is an easy fix. Others aren&rsquo;t
          as simple as they look: a slow leak that seems minor can be a sign of
          pipe material failing throughout a home, and a drain that clears
          temporarily but keeps coming back is usually a symptom of a bigger
          blockage further down the line. Knowing the difference — and having it
          diagnosed correctly the first time — is usually what separates a quick
          fix from a repeat call for the same problem a few months later.
        </p>
      </section>

      <section id="areas" className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading kicker="Where We Work">Areas We Serve</SectionHeading>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {tier1.map((l) => (
              <AreaCard key={l.slug} location={l} />
            ))}
          </div>

          <div className="mt-8 overflow-x-auto rounded-xl border border-black/10 bg-white">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-black/10 text-muted">
                  <th className="px-4 py-3 font-semibold">Town</th>
                  <th className="px-4 py-3 font-semibold">
                    Distance from Tupelo
                  </th>
                </tr>
              </thead>
              <tbody>
                {tier1.map((l) => (
                  <tr
                    key={l.slug}
                    className="border-b border-black/5 last:border-0"
                  >
                    <td className="px-4 py-2.5">
                      <a
                        href={`/${l.slug}`}
                        className="font-medium text-brand hover:underline"
                      >
                        {l.name}
                      </a>
                    </td>
                    <td className="px-4 py-2.5 text-ink/70">
                      {l.distanceNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-sm text-ink/80">
            Service also extends to New Albany, Amory, Booneville, Mantachie,
            Okolona, Belden, Plantersville, and several smaller communities
            throughout the area.{" "}
            <a
              href="/communities-we-also-serve"
              className="font-medium text-brand"
            >
              See all service areas →
            </a>
          </p>
          <p className="mt-4 text-sm text-ink/80">
            Also serving Joyner, Highland Circle, Barnes Crossing, West Jackson
            Street, South Tupelo/Eason Boulevard, and Downtown Tupelo within
            Tupelo itself.
          </p>
        </div>
      </section>

      <LocationMap />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeading kicker="Questions">
          Frequently Asked Questions
        </SectionHeading>
        <div className="max-w-2xl">
          <FAQAccordion items={homeFaqs} />
        </div>
        <a
          href="/faq"
          className="mt-4 inline-block text-sm font-medium text-brand"
        >
          View All FAQs →
        </a>
      </section>

      <FromTheBlog />

      <QuickLinks />

      <CTABand label="Ready to Schedule Service?" />
    </>
  );
}