import Link from "next/link";
import { SectionHeading } from "@/components/Common";
import { SITE } from "@/lib/site";

const checks = [
  {
    q: "Where is the water coming from, and is it still running?",
    a: "Note the spot and whether it's a drip, a spray, or a flood. An active, worsening leak is an emergency.",
  },
  {
    q: "Is it one fixture or several?",
    a: "One slow drain is usually a local clog. Several fixtures at once point toward the main sewer line.",
  },
  {
    q: "Can you reach the main shut-off valve?",
    a: "If water is actively leaking, shutting off the main valve limits damage while help is on the way.",
  },
  {
    q: "When did it start, and is it changing?",
    a: "A sudden change, such as a pressure drop after a storm or a freeze, helps narrow down the cause.",
  },
  {
    q: "Is it a home or a business?",
    a: "Say which, and give your street address or nearest road so coverage and timing can be confirmed.",
  },
];

export function BeforeYouCall() {
  return (
    <section className="bg-surface py-16">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading kicker="Before You Call">What to Know Before You Call a Plumber</SectionHeading>
        <p className="mb-8 max-w-2xl text-ink/80">
          You don&rsquo;t need to know what&rsquo;s wrong to call. These five details help the call go faster and get
          the right help sent.
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {checks.map((c, i) => (
            <div key={c.q} className="rounded-xl border border-black/10 bg-white p-5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-3 font-display font-bold text-navy">{c.q}</h3>
              <p className="mt-1 text-sm text-ink/70">{c.a}</p>
            </div>
          ))}
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 sm:col-span-2 lg:col-span-1">
            <h3 className="font-display font-bold text-red-900">Safety first</h3>
            <p className="mt-1 text-sm text-red-900/80">
              Don&rsquo;t walk into standing water near outlets, a breaker panel, or wiring. If you smell gas, leave
              the property and call 911 or your gas utility from outside.
            </p>
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-sm text-ink/80">
          More help:{" "}
          <Link href="/blog/what-to-do-before-the-plumber-arrives" className="font-medium text-brand underline">
            what to do before the plumber arrives
          </Link>
          ,{" "}
          <Link href="/blog/clog-or-sewer-line-problem" className="font-medium text-brand underline">
            is it a clog or a sewer line problem
          </Link>
          , and{" "}
          <Link href="/blog/how-to-check-for-a-hidden-water-leak" className="font-medium text-brand underline">
            how to check for a hidden leak
          </Link>
          .
        </p>

        <a
          href={`tel:${SITE.phoneTel}`}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-extrabold text-black shadow-lg transition hover:brightness-95"
        >
          Call Now — {SITE.phoneDisplay}
        </a>
      </div>
    </section>
  );
}