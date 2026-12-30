import { SITE } from "@/lib/site";

// Every answer here is published AND copied into FAQPage schema, so never leave
// placeholder text in this file. Comments (like these) are never published.
// Keep price ranges identical to PriceGuide.tsx and the homepage FAQ.

export const faqCategories = [
  {
    category: "General",
    items: [
      {
        q: "What areas do you serve?",
        a: "Tupelo and nearby Lee County communities, including Saltillo, Verona, Shannon, Mooreville, Guntown, Baldwyn, Fulton, Pontotoc, and Nettleton, plus New Albany, Amory, Booneville, Mantachie, Okolona, Belden, and Plantersville. Give your street or road name when you call so coverage at your address can be confirmed.",
      },
      {
        q: "Do you serve both residential and commercial customers?",
        a: "Yes. Tupelo Plumber connects both homes and businesses with local plumbers, from everyday repairs and drain cleaning to water heaters, sewer lines, and emergency calls. Commercial jobs are scheduled to limit disruption to your business. See the Residential Plumbing and Commercial Plumbing pages for what each includes.",
      },
      {
        q: "Who does the plumbing work?",
        a: "A local plumber. Tupelo Plumber takes your call or request and connects you with a plumber who covers your area. That plumber does the work and sets the price, so you can ask them any questions before work begins.",
      },
      {
        q: "What plumbing services do you offer?",
        a: "Emergency plumbing, everyday repairs, drain cleaning, hydro jetting, sewer line repair and camera inspection, water heater repair and installation, leak detection, repiping, water lines, fixtures, gas lines, backflow prevention, water filtration, and sump pumps. Each service has its own page with common causes and what to expect.",
      },
    ],
  },
  {
    category: "Emergencies",
    items: [
      {
        q: "What counts as a plumbing emergency?",
        a: "Call right away for a burst pipe, an active leak you can't stop, sewage backing up into drains, or a complete loss of water. A leak spreading toward outlets, wiring, or a ceiling also counts. If the problem is getting worse and you can't contain it, treat it as an emergency.",
      },
      {
        q: "What should I do before the plumber arrives?",
        a: "Shut off the water at the main valve if you can reach it safely. Turn off electricity to any area where water is near outlets or wiring. Move belongings out of the way if it's safe, and don't attempt a rushed repair under pressure. Then call and describe where the water is coming from.",
      },
      {
        q: "How quickly can a plumber get here in an emergency?",
        a: `Emergency calls target a ${SITE.emergencyArrivalMinutes}-minute arrival, 24/7. There's no call-out fee, so nothing is charged just for someone to come look. Call ${SITE.phoneDisplay} and give your address so timing can be confirmed.`,
      },
      {
        q: "What should I do if I smell gas?",
        a: "Leave the property immediately, avoid switches, appliances, or anything that could spark, and call your gas utility's emergency line or 911 from outside. Don't treat it as a standard plumbing call, and don't go back in until it's confirmed safe.",
      },
    ],
  },
  {
    category: "Scheduling and Service",
    items: [
      {
        q: "How do I request service?",
        a: `Call ${SITE.phoneDisplay} for emergencies, or use the request form for routine work. Describe what's happening, whether it's getting worse, and your address or nearest road. That's enough to start. You don't need to know the exact cause.`,
      },
      {
        q: "What if I'm not happy with the repair?",
        a: `Tell us within 30 days and the plumber will come back to look at it again at no charge. Call ${SITE.phoneDisplay} and describe what is still wrong.`,
      },
      {
        q: "Is emergency service available outside regular hours?",
        a: `Yes. Emergency plumbing is available 24 hours a day, including nights, weekends, and holidays. Call ${SITE.phoneDisplay}, describe what's happening, and say whether water is still running so the right help can be arranged.`,
      },
    ],
  },
  {
    category: "Costs and Estimates",
    items: [
      {
        q: "Do you provide free estimates?",
        // Based on SITE.hasNoCallOutFee in lib/site.ts. Keep in sync.
        a: "Yes. There's no call-out fee, so nothing is charged just for someone to come look at the problem. Ask the plumber for a price before you approve any work. Simple problems can often be described by phone first.",
      },
      {
        q: "How much does a plumber cost in Tupelo, MS?",
        a: "Typical Tupelo-area ranges: drain cleaning $100–$300, water heater repair $100–$450, tank water heater replacement $800–$2,700, leak detection and minor leak repair $150–$500, and localized sewer line repair $1,000–$5,500. These are estimates, not quotes. Home age, access, and parts change the final price, so ask for it before approving work.",
      },
      {
        q: "Do you charge extra for emergency or after-hours calls?",
        // Confirmed by the site owner: no after-hours surcharge. Re-confirm with your partner.
        a: `No. There is no extra charge for nights, weekends, or holidays. Call ${SITE.phoneDisplay} any time and ask when you book.`,
      },
      {
        q: "What makes a plumbing job cost more?",
        a: "The biggest factors are access (crawl spaces and slabs), the age and material of your pipes, parts, and permits. A job that looks simple can turn out larger once the cause is found. Ask for the price before you approve work, and for big jobs, ask what the options are.",
      },
      // Payment question removed until the accepted methods are confirmed. Add it back as:
      // { q: "What forms of payment do you accept?", a: "<confirmed methods>" },
    ],
  },
  {
    category: "Common Problems",
    items: [
      {
        q: "Why is my water cold when it should be hot?",
        a: "Most often it's a water heater problem: a tripped breaker or pilot light, a failed heating element or thermostat, or a tank full of sediment. A faulty mixing valve can also cause it. Our guide to cold water explains each cause and what to check before you call.",
      },
      {
        q: "Is it a clog or a sewer line problem?",
        a: "One slow drain is usually a local clog. If several fixtures back up at once, you smell sewage, or the same clog returns within weeks, the problem is more likely further down the line or in the main sewer line. A camera inspection shows what's actually happening.",
      },
      {
        q: "Can I fix a clog or leak myself, or do I need a plumber?",
        a: "A plunger or a new washer is fine for simple clogs and drips. Call a plumber when a clog keeps returning, several drains back up together, you see sewage, water pressure drops suddenly, or you suspect a hidden leak. Those usually mean a problem further down the line.",
      },
    ],
  },
];