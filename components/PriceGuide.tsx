import Link from "next/link";
import { SectionHeading } from "@/components/Common";
import { SITE } from "@/lib/site";

// Market ranges from published Tupelo and Mississippi cost guides, not our own quotes. Re-check them, then update "REVIEWED" whenever you change them.
const REVIEWED = "December 2026";

const prices = [
  {
    service: "Drain cleaning (single clog)",
    href: "/drain-cleaning-tupelo-ms",
    range: "$100 – $300",
    note: "Costs more for main-line clogs or hard-to-reach cleanouts. A drain that keeps clogging may need hydro jetting instead.",
  },
  {
    service: "Water heater repair",
    href: "/water-heater-repair-tupelo-ms",
    range: "$100 – $450",
    note: "Thermostats, elements, and valves sit at the low end. Gas control or tank leaks cost more, and a leaking tank is usually a replacement.",
  },
  {
    service: "Water heater replacement (tank, installed)",
    href: "/water-heater-installation-tupelo-ms",
    range: "$800 – $2,700",
    note: "Depends on tank size, gas vs. electric, and code updates. Tankless units cost more.",
  },
  {
    service: "Leak detection and minor leak repair",
    href: "/leak-detection-tupelo-ms",
    range: "$150 – $500",
    note: "Finding the leak is separate from repairing it. Leaks under a slab or inside walls cost more to reach.",
  },
  {
    service: "Sewer line repair (localized)",
    href: "/sewer-line-repair-tupelo-ms",
    range: "$1,000 – $5,500",
    note: "Depends on depth, length, and whether digging is needed. Full line replacement costs more. A camera inspection first shows what you need.",
  },
];

const factors = [
  "Home age: older Tupelo-area homes may have galvanized supply lines or cast-iron drains that corrode and take longer to repair.",
  "Access: crawl-space homes are common in north Mississippi, and tight access adds labor.",
  "Soil: clay-heavy soil can shift between wet and dry seasons and stress buried water and sewer lines.",
  "Cold snaps: freezing weather can burst pipes and damage water heaters, which turns a small repair into a bigger one.",
  "Water source: outside town, private wells can change how pressure, filtration, and water heater problems are diagnosed.",
];

export function PriceGuide() {
  return (
    <section id="prices" className="bg-surface py-16">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading kicker="Typical Costs">What Plumbing Costs in Tupelo, MS</SectionHeading>
        <p className="mb-6 max-w-3xl text-ink/80">
          Typical price ranges for common jobs in the Tupelo area, based on published cost guides and reviewed {REVIEWED}. These are estimates, not
          quotes. The final price depends on what the diagnosis finds and is set by the plumber who does the work.
        </p>

        <div className="overflow-x-auto rounded-xl border border-black/10 bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-black/10 text-muted">
                <th className="px-4 py-3 font-semibold">Service</th>
                <th className="px-4 py-3 font-semibold">Typical range</th>
                <th className="px-4 py-3 font-semibold">What changes the price</th>
              </tr>
            </thead>
            <tbody>
              {prices.map((p) => (
                <tr key={p.service} className="border-b border-black/5 align-top last:border-0">
                  <td className="px-4 py-3">
                    <Link href={p.href} className="font-medium text-brand hover:underline">
                      {p.service}
                    </Link>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-navy">{p.range}</td>
                  <td className="px-4 py-3 text-ink/70">{p.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mb-3 mt-10 font-display text-lg font-bold text-navy">Why prices vary around Tupelo</h3>
        <ul className="max-w-3xl list-disc space-y-2 pl-5 text-ink/80">
          {factors.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>

        <a
          href={`tel:${SITE.phoneTel}`}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-extrabold text-black shadow-lg transition hover:brightness-95"
        >
          Call for a Price — {SITE.phoneDisplay}
        </a>
      </div>
    </section>
  );
}