import { ServicePage } from "@/lib/types";
import { SITE } from "@/lib/site";

export const services: ServicePage[] = [
  // ---------- CORE PLUMBING ----------
  {
    slug: "plumbing-repair-tupelo-ms",
    cluster: "Core Plumbing",
    navLabel: "Plumbing Repair",
    title: "Plumbing Repair in Tupelo, MS",
    metaDescription:
      "Plumbing problem in Tupelo, MS? From running toilets to minor leaks, get it diagnosed and repaired — or find the right specific service below.",
    h1: "Plumbing Repair in Tupelo, MS",
    intro:
      "Everyday repairs for homes and businesses throughout Tupelo and the surrounding area.",
    body: [
      {
        type: "p",
        text: "Not every plumbing problem is an emergency, and not every problem needs a specialized service. A running toilet, a dripping faucet, a slow leak under a sink, or a valve that's stuck — these are the everyday repairs most homes need at some point, and most are straightforward to diagnose and fix.",
      },
      { type: "h2", text: "Is This an Emergency?" },
      {
        type: "p",
        text: "If water is actively flooding, a pipe has burst, or sewage is backing up, that's an emergency — see Emergency Plumbing instead. Most other plumbing issues can be scheduled as a standard repair.",
      },
      { type: "h2", text: "Common Plumbing Repairs" },
      {
        type: "list",
        items: [
          "Running or leaking toilets — usually a worn flapper, fill valve, or flush mechanism, often an inexpensive part-level fix",
          "Dripping faucets — typically a worn washer, cartridge, or O-ring that wears out gradually with normal use",
          "Minor leaks under sinks or at fittings — loose connections or worn seals, sometimes just a matter of tightening or resealing a joint",
          "Slow or stuck shut-off valves — common in older homes where a valve hasn't been operated in years and has partially seized",
          "Inconsistent water flow at a single fixture — often a clogged aerator, a partially closed valve, or a fixture-specific blockage rather than a whole-house issue",
          "Running water sounds with no fixture in use — can be a stuck fill valve, a small leak, or a fixture cycling on its own",
        ],
      },
      { type: "h2", text: "What Plumbing Repair Covers" },
      {
        type: "p",
        text: "Plumbing repair is the general category for issues that don't fall neatly into a more specific service — not every problem is a drain clog, a water heater issue, or a fixture replacement. If something in the house's plumbing isn't working the way it should and it's not clear which specific service applies, that's exactly what a general repair call is for. A plumber can identify the actual cause during the visit rather than requiring a precise diagnosis beforehand.",
      },
      { type: "h2", text: "Repair or Replace?" },
      {
        type: "p",
        text: "Most everyday plumbing issues are repairable — a worn part gets replaced, a loose connection gets resealed, a stuck valve gets freed or swapped. Replacement becomes the better option when a fixture or component has failed in multiple ways, is old enough that replacement parts are hard to source, or when the cost of repeated repairs starts to approach the cost of simply replacing it. An in-person look is the most reliable way to know which applies to a specific situation.",
      },
      { type: "h2", text: "Not Sure What's Wrong?" },
      {
        type: "p",
        text: "Some problems point toward a more specific service: clogged or slow drains, no hot water or water heater issues, a specific fixture needing repair, or a leak you can't locate. If it's not clear which category fits, that's a normal thing to describe over the phone — describing the symptoms is enough to get started.",
      },
    ],
    faqs: [
      {
        q: "What's the difference between a plumbing repair and an emergency?",
        a: "An emergency is active, worsening damage — a burst pipe, major leak, or sewage backup. A repair is something that needs fixing but can be scheduled.",
      },
      {
        q: "What are the most common plumbing repairs?",
        a: "Running toilets, dripping faucets, minor leaks at fittings, and stuck shut-off valves are among the most frequent.",
      },
      {
        q: "I'm not sure what's wrong — how do I know who to call?",
        a: "Describing the symptoms is enough to start — a specific diagnosis doesn't need to happen before calling.",
      },
      {
        q: "Is it cheaper to repair or replace a fixture?",
        a: "Usually repair, for an otherwise sound fixture with a single worn part. Replacement tends to make more sense once a fixture has failed in multiple ways or parts are hard to find.",
      },
      {
        q: "How long does a typical plumbing repair take?",
        a: "Most everyday repairs — a running toilet, a dripping faucet, a stuck valve — are completed in a single visit.",
      },
      {
        q: "Do I need to know exactly what's wrong before calling?",
        a: "No — describing the symptoms is enough. The specific cause gets identified during the visit.",
      },
    ],
    relatedServiceSlugs: [
  "emergency-plumbing-tupelo-ms",
  "drain-cleaning-tupelo-ms",
  "water-heater-repair-tupelo-ms",
  "water-filtration-tupelo-ms",
  "sump-pump-tupelo-ms",
],
    ctaLabel: "Have a Plumbing Problem That Needs Fixing?",
  },
  {
    slug: "emergency-plumbing-tupelo-ms",
    cluster: "Core Plumbing",
    navLabel: "Emergency Plumbing",
    title: "24/7 Emergency Plumber in Tupelo, MS",
    metaDescription:
      "Burst pipe, sewage backup, or no water in Tupelo, MS? 24/7 emergency plumbing with a 60-minute arrival target and no call-out fee.",
    h1: "24/7 Emergency Plumbing in Tupelo, MS",
    intro:
      "Available 24/7 for urgent plumbing problems, including burst pipes, active leaks, and sewage backups.",
    body: [
      {
        type: "p",
        text: "Some plumbing problems can wait for a scheduled appointment. Others are actively damaging your home or leaving you without water right now — that's what emergency plumbing service is for, available 24 hours a day, 7 days a week.",
      },
      { type: "h2", text: "Do I Need an Emergency Plumber Right Now?" },
      {
        type: "p",
        text: "Not every plumbing problem needs to be treated the same way. A rough guide:",
      },
      {
        type: "list",
        items: [
          "Call immediately — a burst pipe, an uncontrolled active leak, a sewage backup, water near electrical equipment, or water intruding through a ceiling or wall",
          "Shut off water and arrange prompt service — a leaking water heater, no water anywhere in the home, or a leak that's visibly worsening",
          "Can usually wait for scheduled service — a dripping faucet, a slow drain, a minor running toilet, or a cosmetic fixture issue",
        ],
      },
      { type: "h2", text: "What Counts as a Plumbing Emergency" },
      {
        type: "list",
        items: [
          "A burst or actively leaking supply pipe",
          "Sewage backing up into a sink, tub, or floor drain",
          "Complete loss of water service",
          "A water heater leaking significantly, especially near electrical components",
          "An overflowing toilet that won't stop with the shutoff valve closed",
          "Water coming through a ceiling, wall, or spreading rapidly",
          "Any leak near electrical outlets, wiring, or a breaker panel",
        ],
      },
      { type: "h2", text: "Shutting Off Your Water" },
      {
        type: "p",
        text: "Most homes have a main shut-off valve near where the water line enters the house — often in a basement, crawl space, utility closet, or near the water meter. Turning this off stops water flow to the entire home, which is the right first move for almost any active leak or burst pipe while help is on the way. If you don't already know where yours is, it's worth locating it before an emergency happens, not during one.",
      },
      { type: "h2", text: "A Burst Pipe" },
      {
        type: "p",
        text: "Shut off the main water valve first, then the water heater if the burst section is on the hot-water side. Open a nearby faucet to relieve pressure in the line, and move anything valuable away from the area. A single burst pipe can be an isolated failure, but repeated failures, visible corrosion, or discolored water afterward can be signs the surrounding piping has aged out more broadly — see Repiping if that pattern sounds familiar.",
      },
      { type: "h2", text: "A Sewage Backup" },
      {
        type: "p",
        text: "Stop using drains and toilets in the affected area immediately — running more water through a backed-up line makes the problem worse. Keep people and pets away from the affected area, since sewage backups are a health hazard, not just a mess. A backup that keeps recurring, or affects more than one fixture at once, often points to the main sewer line rather than a single clog — see Sewer Line Repair for how that's diagnosed.",
      },
      { type: "h2", text: "An Overflowing Toilet" },
      {
        type: "p",
        text: "Stop flushing — each flush adds more water to an already-overflowing bowl. If accessible, close the toilet's own shutoff valve, usually on the wall or floor behind it; if you can't find it or it doesn't stop the flow, shut off the home's main water valve instead. A toilet that overflows repeatedly, rather than as a one-time clog, is worth having looked at — see Plumbing Repair.",
      },
      { type: "h2", text: "A Water Heater Leaking or Failing Suddenly" },
      {
        type: "p",
        text: "Shut off the water supply to the unit and, if it's electric, the breaker; if it's gas, the gas shut-off valve at the unit. Where the leak is coming from matters: a leak from the tank body itself usually means the tank has failed and needs replacement, while a leak from a connection, valve, or fitting is often repairable without replacing the whole unit. See Water Heater Repair for how that distinction gets made.",
      },
      { type: "h2", text: "Complete Loss of Water" },
      {
        type: "p",
        text: "If every fixture in the house has lost water at the same time, the cause can be a few different things — a municipal water interruption, the main shutoff having been closed, a failed pressure regulator, a frozen or damaged line, or the underground water line from the street. If an underground line turns out to be the cause, see Water Line Services for how that's diagnosed and repaired.",
      },
      { type: "h2", text: "If You Smell Gas" },
      {
        type: "p",
        text: "A suspected gas leak is a safety emergency, not a standard plumbing call. Leave the property immediately, don't operate light switches or anything that could create a spark, and call your gas utility's emergency line or 911 from outside the home. Don't return until it's been confirmed safe.",
      },
      { type: "h2", text: "If Water Reaches Electrical Equipment" },
      {
        type: "p",
        text: "This is the one situation where electrical safety comes before the plumbing problem itself. Do not enter standing water near outlets, a breaker panel, or wiring. Do not touch any electrical switch or outlet with wet hands or while standing in water. If power can be shut off at the breaker box without stepping into water, do so; if it can't be reached safely, leave the area and wait for help rather than risk it.",
      },
      { type: "h2", text: "Residential vs. Commercial Emergencies" },
      {
        type: "p",
        text: "The response is the same 24/7 service either way, but a business emergency often comes with added considerations — protecting inventory, limiting customer-facing disruption, or coordinating around operating hours. See Commercial Plumbing for how that's handled specifically.",
      },
      { type: "h2", text: "What Happens When You Call" },
      {
        type: "p",
        text: `Call ${SITE.phoneDisplay} and describe what's happening — a specific diagnosis isn't needed to get started. Emergency calls target a ${SITE.emergencyArrivalMinutes}-minute arrival, and there's no charge just for someone to come look at the problem.`,
      },
      { type: "h2", text: "What Affects Emergency Plumbing Cost" },
      {
        type: "p",
        text: "There's no call-out fee and no extra charge for nights, weekends, or holidays. The cost of the repair itself depends on factors like the type of emergency, how accessible the problem is, parts needed, and whether excavation or specialized equipment is involved. Ask the plumber for a price before you approve any work.",
      },
      { type: "h2", text: "Emergency Plumbing Near Tupelo" },
      {
        type: "p",
        text: "Emergency plumbing service is available in Tupelo and the surrounding communities served, including Saltillo, Verona, Shannon, Mooreville, Guntown, Baldwyn, Fulton, Pontotoc, and Nettleton. See the full list of service areas for coverage further out.",
      },
    ],
    faqs: [
      {
        q: "What counts as a plumbing emergency?",
        a: "Active leaks, burst pipes, sewage backups, and a total loss of water are the clearest examples.",
      },
      {
        q: "Should I shut off my home's water during a plumbing emergency?",
        a: "In most active-leak situations, yes — shutting off the main valve stops the damage from getting worse while help is on the way.",
      },
      {
        q: "What should I do if a pipe bursts?",
        a: "Shut off the main water valve, then the water heater if the burst is on the hot side, open a nearby faucet to relieve pressure, and move valuables away from the area.",
      },
      {
        q: "What should I do if sewage is backing up?",
        a: "Stop using drains and toilets in the affected area right away, and keep people and pets clear — it's a health hazard, not just a mess.",
      },
      {
        q: "Can a plumbing emergency happen without a visible leak?",
        a: "Yes — a complete loss of water, a sudden water heater failure, or a hidden slab leak can all be genuine emergencies with little or no visible water at first.",
      },
      {
        q: "Where is my main water shut-off valve?",
        a: "Most commonly near where the water line enters the home — a basement, crawl space, utility closet, or near the water meter outside.",
      },
      {
        q: "Is it safe to touch anything electrical during a plumbing emergency?",
        a: "Only if it can be done without entering standing water or touching anything while wet — if there's any doubt, leave power off and wait for help.",
      },
      {
        q: "How quickly can someone get here for an emergency?",
        a: `Emergency calls target a ${SITE.emergencyArrivalMinutes}-minute arrival.`,
      },
      {
        q: "Is there a charge just to have someone come look at an emergency?",
        a: "No — there's no call-out fee, and no extra charge for nights, weekends, or holidays.",
      },
      {
        q: "Do you provide emergency plumbing for businesses?",
        a: "Yes — commercial emergency plumbing is available with the same 24/7 response as residential service.",
      },
      {
        q: "What areas around Tupelo do you serve for emergency plumbing?",
        a: "Tupelo and the surrounding communities, including Saltillo, Verona, Shannon, Mooreville, Guntown, Baldwyn, Fulton, Pontotoc, and Nettleton.",
      },
      {
        q: "Is emergency service available nights and weekends?",
        a: "Yes — emergency plumbing service is available 24/7, including nights, weekends, and holidays.",
      },
    ],
    relatedServiceSlugs: [
  "plumbing-repair-tupelo-ms",
  "sewer-line-repair-tupelo-ms",
  "water-heater-repair-tupelo-ms",
  "sump-pump-tupelo-ms",
  "commercial-plumbing-tupelo-ms",
],
    ctaLabel: "Dealing With a Plumbing Emergency Right Now?",
  },
  {
    slug: "residential-plumbing-tupelo-ms",
    cluster: "Core Plumbing",
    navLabel: "Residential Plumbing",
    title: "Residential Plumbing in Tupelo, MS",
    metaDescription:
      "Plumbing services for homes in Tupelo, MS — from everyday repairs to water heaters, drains, and repiping.",
    h1: "Residential Plumbing in Tupelo, MS",
    intro: "The full range of plumbing service for homes in and around Tupelo.",
    body: [
      {
        type: "p",
        text: "Plumbing service for homes in Tupelo covers everything from everyday repairs to bigger jobs like repiping or a new water heater — the full range a homeowner might need over the life of a house.",
      },
      { type: "h2", text: "What's Covered" },
      {
        type: "list",
        items: [
          "Everyday repairs — leaks, running toilets, dripping faucets",
          "Emergency situations — active leaks, burst pipes, sewage backups",
          "Drains and sewer lines — clogs, buildup, and line issues",
          "Water heaters — repair, installation, and tankless options",
          "Leaks and pipe issues — hidden leaks, slab leaks, repiping",
          "Fixtures — faucets, toilets, sinks, garbage disposals, showers, bathtubs",
          "Water quality — filtration and treatment for taste, odor, or hardness concerns",
        ],
      },
      { type: "h2", text: "Routine Repairs and Bigger Projects" },
      {
        type: "p",
        text: "Residential plumbing spans both ends of that range — a single worn-out faucet cartridge and a whole-house repiping job are both residential plumbing work, just at very different scales.",
      },
      { type: "h2", text: "Plumbing Through the Life of a Home" },
      {
        type: "p",
        text: "A newer home and an older home tend to need different things from residential plumbing. Newer construction on PEX supply lines and a concrete slab foundation is more likely to need fixture work and the occasional slab leak check. Older homes are more likely to still have original galvanized or early copper supply lines, aging clay or cast-iron drain lines, and fixtures nearing the end of their service life — which tends to mean more repiping and sewer line conversations over time.",
      },
      { type: "h2", text: "New Homeowner and Pre-Purchase Considerations" },
      {
        type: "p",
        text: "Buying an older home is a common reason to have the plumbing looked at before or shortly after move-in — a standard home inspection doesn't always go deep into pipe material or run a sewer camera inspection, so problems that weren't obvious at the walkthrough can show up in the first year of ownership. Getting ahead of that with an inspection of the home's actual plumbing condition can avoid surprises.",
      },
      { type: "h2", text: "Rental and Landlord Plumbing" },
      {
        type: "p",
        text: "Rental properties bring their own pattern of plumbing needs — higher fixture turnover from tenant changes, and repairs that a landlord typically wants handled quickly and correctly the first time. The same residential services apply; scheduling and communication are often just handled with a property manager or landlord directly rather than the occupant.",
      },
    ],
    faqs: [
      {
        q: "What residential plumbing services are offered?",
        a: "Everything from everyday repairs and emergency plumbing to drains, sewer lines, water heaters, leak detection, repiping, fixture repair, and water filtration.",
      },
      {
        q: "Does residential plumbing include bigger jobs like repiping, or just small repairs?",
        a: "Both. Residential plumbing covers the full range.",
      },
      {
        q: "Should I have the plumbing inspected in a home I just bought?",
        a: "It's worth considering, especially for an older home — a standard home inspection doesn't always catch pipe material or sewer line issues that show up later.",
      },
      {
        q: "Do you work with rental properties and landlords?",
        a: "Yes — rental and landlord-managed properties receive the same residential plumbing service, typically coordinated through the property manager or landlord.",
      },
      {
        q: "Does an older home need different plumbing service than a newer one?",
        a: "Often, yes — older homes are more likely to have aging supply and drain line materials, while newer homes tend to have more fixture and water-heater-sizing needs.",
      },
    ],
relatedServiceSlugs: [
  "plumbing-repair-tupelo-ms",
  "emergency-plumbing-tupelo-ms",
  "drain-cleaning-tupelo-ms",
  "gas-line-services-tupelo-ms",
  "leak-detection-tupelo-ms",
  "sump-pump-tupelo-ms",
  "repiping-tupelo-ms",
],
 ctaLabel: "Looking for Plumbing Service for Your Home?",
  },
  {
    slug: "commercial-plumbing-tupelo-ms",
    cluster: "Core Plumbing",
    navLabel: "Commercial Plumbing",
    title: "Commercial Plumbing in Tupelo, MS",
    metaDescription:
      "Plumbing services for businesses and commercial properties in Tupelo, MS — repairs, drains, water heaters, and more, with minimal disruption.",
    h1: "Commercial Plumbing in Tupelo, MS",
    intro:
      "Plumbing service built around minimizing disruption to your business.",
    body: [
      {
        type: "p",
        text: "Tupelo Plumber connects Tupelo businesses with local plumbers for leaks, drains, water heaters, and emergencies. When you call, say what has stopped working and when you open. That helps the plumber plan around your customers and staff.",
      },
      { type: "h2", text: "What Commercial Plumbing Jobs Are Covered?" },
      {
        type: "list",
        items: [
          "Leaks, toilets, sinks, and other everyday repairs",
          "[Emergency plumbing](/emergency-plumbing-tupelo-ms), 24 hours a day",
          "[Drain cleaning](/drain-cleaning-tupelo-ms) and sewer lines, including kitchen drains",
          "[Water heaters](/water-heater-repair-tupelo-ms)",
          "[Remodels and new spaces](/new-construction-remodeling-plumbing-tupelo-ms)",
          "[Backflow preventers](/backflow-prevention-tupelo-ms), where the law calls for one",
        ],
      },
      { type: "h2", text: "Which Businesses Can Call?" },
      {
        type: "list",
        items: [
          "Shops and offices",
          "Restaurants and other kitchens, including grease trap problems",
          "Rental and multi-unit buildings",
          "Warehouses and light industry",
        ],
      },
      { type: "h2", text: "How Is Commercial Plumbing Different From Home Plumbing?" },
      {
        type: "p",
        text: "The pipes work the same way, but the stakes are different. More people use the fixtures, some building rules are stricter, and a closed restroom can cost you trade. A busy restaurant drain also needs more care than a home kitchen sink.",
      },
      { type: "h2", text: "Can Work Be Done Outside Business Hours?" },
      {
        type: "p",
        text: "Visits before opening or after closing can often be arranged. Ask when you call, and the plumber who takes the job will confirm the time.",
      },
      { type: "h2", text: "What to Have Ready When You Call" },
      {
        type: "list",
        items: [
          "The address and the best door to use",
          "Which fixtures are affected, and whether you can stay open",
          "Where the main water shutoff is",
          "Who can approve the work, such as the owner or landlord",
          "Any building rules on access, parking, or paperwork",
        ],
      },
      { type: "h2", text: "What to Do in a Business Plumbing Emergency" },
      {
        type: "p",
        text: "Shut off the water if you can reach the valve safely. Keep staff and customers away from wet floors, and stay clear of water near outlets or equipment. Move stock if it is safe, then call. The [emergency plumbing](/emergency-plumbing-tupelo-ms) page explains what to do while you wait.",
      },
    ],
    faqs: [
      {
        q: "What commercial plumbing services are offered?",
        a: "Repairs, emergencies, drains, sewer lines, water heaters, remodels, and backflow preventers. Describe the job when you call so it can be matched to a plumber who does that work.",
      },
      {
        q: "Can plumbing work be scheduled around business hours?",
        a: "Often, yes. Say when you open and close, and the plumber will confirm what is possible.",
      },
      {
        q: "Do you work with restaurants and commercial kitchens?",
        a: "Yes. Kitchen drains and grease traps are common reasons to call. Say whether you can still run the kitchen.",
      },
      {
        q: "Is backflow testing required for my business?",
        a: "It depends on what your water line connects to. Mississippi law requires a yearly test for high hazard devices, but it exempts many low-risk connections. Your water supplier can tell you which applies.",
      },
      {
        q: "Do you handle emergency plumbing for businesses?",
        a: "Yes. Emergency calls are answered 24/7, for businesses as well as homes.",
      },
      {
        q: "Can a tenant call, or does it have to be the landlord?",
        a: "A tenant can call. Check your lease first, because the landlord may have to approve or pay for the work.",
      },
    ],
    relatedServiceSlugs: [
      "plumbing-repair-tupelo-ms",
      "emergency-plumbing-tupelo-ms",
      "drain-cleaning-tupelo-ms",
      "hydro-jetting-tupelo-ms",
      "water-heater-repair-tupelo-ms",
      "backflow-prevention-tupelo-ms",
      "new-construction-remodeling-plumbing-tupelo-ms",
    ],
    ctaLabel: "Need Plumbing Service for Your Business?",
  },
      {
    slug: "new-construction-remodeling-plumbing-tupelo-ms",
    cluster: "Core Plumbing",
    navLabel: "New Construction & Remodeling",
    title: "New Build & Remodel Plumbing in Tupelo, MS",
    metaDescription:
      "Planning a new build, kitchen remodel, or bathroom addition in Tupelo, MS? Explore plumbing rough-ins, fixture installation, and project coordination.",
    h1: "New Construction & Remodeling Plumbing in Tupelo, MS",
    intro: "Plumbing planned around your build or renovation timeline.",
    body: [
      {
        type: "p",
        text: "Plumbing for a new build or a remodel is different from a standard repair — it's planned as part of a larger project, often coordinated with a contractor's timeline, and involves decisions that don't come up when fixing something that already exists.",
      },
      { type: "h2", text: "New Construction and Remodel Plumbing Services" },
      {
        type: "list",
        items: [
          "New construction — plumbing rough-in for a new home or addition",
          "Kitchen and bathroom remodels — relocating or updating plumbing to match a new layout",
          "Additions — extending plumbing service to a new room or structure",
          "Fixture installation — setting and connecting fixtures as part of a broader renovation",
          "Commercial build-outs and tenant improvements — plumbing for a business space",
        ],
      },
      { type: "h2", text: "Rough-In and Finish Plumbing" },
      {
        type: "p",
        text: "Most projects have two plumbing stages. Rough-in happens before walls and floors are closed up — supply and drain lines are run to where fixtures will go. Finish plumbing comes later, once surfaces are done: fixtures are set and connected and the system is tested. Planning both stages with the builder avoids opening finished walls to fix a layout issue.",
      },
      { type: "h2", text: "Kitchen and Bathroom Remodels" },
      {
        type: "p",
        text: "Keeping fixtures where they already are is usually the simplest path. Moving a sink, shower, or toilet means relocating supply and drain lines, which depends on the structure and what's under the floor. Whether the existing plumbing can be reused, or is better updated while walls are open, is worth deciding early.",
      },
      { type: "h2", text: "Additions and New Bathrooms" },
      {
        type: "p",
        text: "Adding a bathroom, laundry, or kitchen means connecting new fixtures to the home's existing supply and drain system and considering whether that system, and the water heater, can support the added demand. See Water Heater Installation if the unit may need to be upgraded, and Fixture Plumbing for fixture installation.",
      },
      { type: "h2", text: "Coordinating With Your Contractor" },
      {
        type: "p",
        text: "It helps to bring plans or a fixture list, the planned layout, and the project timeline when you call. Working directly with a general contractor or builder's schedule is normal. Permit and inspection requirements depend on the project and the local jurisdiction, so confirm them with your builder or the permitting office.",
      },
      { type: "h2", text: "Remodel Plumbing vs. Repiping an Existing Home" },
      {
        type: "p",
        text: "Repiping replaces aging pipe material in a home that isn't otherwise being renovated, while remodel plumbing is part of a broader construction project that's already relocating walls, fixtures, or layout. See Repiping if the question is the age or condition of existing pipes.",
      },
      { type: "h2", text: "Serving Tupelo and Nearby Communities" },
      {
        type: "p",
        text: "New construction and remodeling plumbing is available in Tupelo and the surrounding service area, including Saltillo, Verona, Shannon, Mooreville, Guntown, and nearby communities. Give the project address when you call so availability and scheduling can be confirmed.",
      },
    ],
    faqs: [
      {
        q: "What plumbing work is involved in a remodel?",
        a: "Relocating supply and drain lines, installing new fixtures, and coordinating rough-in work with the rest of the renovation.",
      },
      {
        q: "What is plumbing rough-in?",
        a: "Running supply and drain lines to where fixtures will go, before walls and floors are closed up. Finish plumbing follows, when fixtures are set and connected.",
      },
      {
        q: "Can plumbing be coordinated directly with my contractor?",
        a: "Yes — working directly with a general contractor or builder's timeline is normal.",
      },
      {
        q: "Do I have to move plumbing for a kitchen or bathroom remodel?",
        a: "Not necessarily. Keeping fixtures in place is usually simpler. Moving them means relocating supply and drain lines.",
      },
      {
        q: "Can you add a bathroom or plumb an addition?",
        a: "Yes — new fixtures are connected to the home's supply and drain system, with attention to whether the existing system and water heater can handle the added demand.",
      },
      {
        q: "Do you handle plumbing for commercial build-outs?",
        a: "Yes — build-outs, renovations, and tenant improvements are part of commercial plumbing. See Commercial Plumbing.",
      },
      {
        q: "Who handles permits and inspections?",
        a: "Requirements depend on the project and the local jurisdiction. Confirm them with your builder or the permitting office.",
      },
      {
        q: "Is this different from repiping my current home?",
        a: "Yes — repiping addresses aging pipe material in a home that isn't otherwise being renovated.",
      },
    ],
    relatedServiceSlugs: [
      "fixture-plumbing-tupelo-ms",
      "repiping-tupelo-ms",
      "water-heater-installation-tupelo-ms",
      "commercial-plumbing-tupelo-ms",
    ],
    ctaLabel: "Planning a Remodel or New Build?",
  },
  // ---------- DRAIN & SEWER ----------
  {
    slug: "drain-cleaning-tupelo-ms",
    cluster: "Drain & Sewer",
    navLabel: "Drain Cleaning",
    title: "Drain Cleaning in Tupelo, MS",
    metaDescription:
      "Clogged or slow drain in Tupelo, MS? Fast, thorough drain cleaning for sinks, tubs, showers, and toilets.",
    h1: "Drain Cleaning in Tupelo, MS",
    intro:
      "Clearing clogged and slow-draining sinks, tubs, showers, and toilets.",
    body: [
      {
        type: "p",
        text: "A clogged or slow-draining sink, tub, shower, or toilet is one of the most common plumbing calls — and usually one of the more straightforward to fix.",
      },
      { type: "h2", text: "Is It One Drain or Several?" },
      {
        type: "p",
        text: "Before you call, check which drains are affected. It's the quickest clue to where the blockage is.",
      },
      {
        type: "list",
        items: [
          "One fixture is slow and everything else drains normally: the clog is most likely in that fixture's trap or its own drain line",
          "The sink, tub, and shower in one bathroom are all slow: the clog may be in the branch line they share",
          "Drains in different parts of the house are slow, or flushing a toilet brings water up in a tub or floor drain: the main sewer line may be blocked. Stop running water and see [sewer line repair](/sewer-line-repair-tupelo-ms)",
        ],
      },
      {
        type: "p",
        text: "Not sure which one you have? This guide walks through a quick check: [is it a clog or a sewer line problem?](/blog/clog-or-sewer-line-problem)",
      },
      { type: "h2", text: "Common Causes of a Clogged Drain" },
      {
        type: "list",
        items: [
          "Kitchen sinks — grease, food debris, and buildup over time; grease is a particular problem because it coats the inside of the pipe rather than washing straight through",
          "Bathroom sinks and tubs — hair and soap buildup, which tends to form a mat that catches more debris as it grows",
          "Toilets — foreign objects, excess paper, or in some cases a partial blockage further down the line rather than at the toilet itself",
          "Floor drains — debris and sediment buildup, often in utility rooms, garages, or basements where they're easy to forget about",
        ],
      },
      { type: "h2", text: "Signs a Drain Needs Attention" },
      {
        type: "list",
        items: [
          "Water draining slower than normal, even if it's not fully blocked yet",
          "Gurgling sounds from a drain when another fixture is used",
          "A recurring smell from a specific drain",
          "Water backing up briefly before draining",
        ],
      },
      { type: "h2", text: "What Drain Cleaning Involves" },
      {
        type: "p",
        text: "A plumber identifies where the blockage is and clears it using the appropriate method for that drain — typically a drain snake or auger for a specific, localized clog. The goal is removing the actual blockage, not just temporarily improving flow.",
      },
      { type: "h2", text: "When It's More Than a Simple Clog" },
      {
        type: "p",
        text: "If the same drain keeps clogging despite being cleared, the cause is often buildup along the pipe itself — grease coating, mineral scale, or root intrusion — rather than a single blockage. Hydro jetting may be more appropriate for recurring buildup because it can clean along more of the pipe rather than clearing only one blockage point. For buildup caused by something other than coating or scale — a structural issue, for instance — a different diagnosis may be needed, which is where a sewer camera inspection comes in.",
      },
      { type: "h2", text: "What to Tell the Plumber About Your Drain" },
      {
        type: "p",
        text: "You don't need to know the cause. These details help the plumber work out where to start:",
      },
      {
        type: "list",
        items: [
          "Which fixture is slow or blocked, and whether any others are affected",
          "When it started, and whether it came on slowly or all at once",
          "Whether the same drain has clogged before, and how it was cleared",
          "Any gurgling, bad smell, or water coming up somewhere else",
          "Anything that may have gone down the drain, such as grease, wipes, or a small object",
          "Whether you've poured in a chemical drain cleaner. It can burn skin and eyes when the drain is opened, so always mention it",
        ],
      },
      {
        type: "h2",
        text: "Drain Cleaning vs. a DIY Plunger or Store-Bought Cleaner",
      },
      {
        type: "p",
        text: "A plunger handles many everyday clogs on its own, and there's no need to call a plumber for every slow drain. Chemical drain cleaners are worth approaching carefully — they can be hard on older pipes with repeated use, and they don't address buildup further down the line. If a clog doesn't respond to a plunger, keeps coming back, or multiple drains are affected, that's when it's worth having looked at professionally.",
      },
    ],
    faqs: [
      {
        q: "What causes a clogged drain?",
        a: "Grease and food debris in kitchen drains, hair and soap in bathroom drains, and general buildup over time.",
      },
      {
        q: "Do I need a plumber, or can I clear it myself?",
        a: "Many everyday clogs respond to a plunger. It's worth calling a plumber if the clog doesn't clear, keeps coming back, or water is backing up elsewhere.",
      },
      {
        q: "Can I keep using water while a drain is backed up?",
        a: "If only one fixture is blocked, stop using that one. If several drains are backing up, stop running water in the whole house, including the washing machine and dishwasher, because it can come back up through the lowest drain.",
      },
      {
        q: "What's the difference between drain cleaning and hydro jetting?",
        a: "Drain cleaning clears a specific blockage. Hydro jetting clears buildup along the full length of a pipe.",
      },
      {
        q: "Are chemical drain cleaners safe to use?",
        a: "They can clear minor clogs, but repeated use can be hard on older pipes, and they don't address buildup further down the line the way professional cleaning does.",
      },
      {
        q: "Why does my drain gurgle when I run another fixture?",
        a: "That's often a sign of a partial blockage or a venting issue affecting how air moves through the drain system — worth having checked if it happens regularly.",
      },
      {
        q: "How often should drains be professionally cleaned?",
        a: "There's no fixed schedule — it depends on usage and whether a specific drain has a history of slow draining or recurring clogs.",
      },
    ],
    relatedServiceSlugs: [
      "hydro-jetting-tupelo-ms",
      "sewer-camera-inspection-tupelo-ms",
      "sewer-line-repair-tupelo-ms",
    ],
    ctaLabel: "Dealing With a Clogged Drain?",
  },
  {
    slug: "hydro-jetting-tupelo-ms",
    cluster: "Drain & Sewer",
    navLabel: "Hydro Jetting",
    title: "Hydro Jetting in Tupelo, MS",
    metaDescription:
      "Hydro jetting clears stubborn clogs, grease buildup, and root intrusion that standard drain cleaning can't fully remove. Serving Tupelo, MS.",
    h1: "Hydro Jetting in Tupelo, MS",
    intro:
      "High-pressure water cleaning for buildup inside drain and sewer pipes that standard cleaning may not fully remove.",
    body: [
      {
        type: "p",
        text: "Hydro jetting uses specialized high-pressure water equipment to clean stubborn buildup from inside drain and sewer pipes, making it useful for recurring clogs, grease, scale, and other deposits that standard drain cleaning may not fully remove.",
      },
      { type: "h2", text: "How Hydro Jetting Works" },
      {
        type: "p",
        text: "A specialized nozzle feeds into the line on a pressurized hose, directing water at high pressure against the inside walls of the pipe as it moves through. This scours away buildup clinging to the pipe wall, rather than just pushing through the center of a blockage the way a drain snake does.",
      },
      { type: "h2", text: "Drain Snaking vs. Hydro Jetting" },
      {
        type: "p",
        text: "Drain snaking may be the right fit when one localized clog is blocking a single fixture, the obstruction needs to be physically broken up or retrieved, or the problem is otherwise straightforward.",
      },
      {
        type: "p",
        text: "Hydro jetting may be more appropriate when buildup keeps returning after snaking, grease has accumulated along a line, mineral scale is restricting flow, a longer section of pipe needs cleaning rather than a single point, or previous drain cleaning has only provided temporary relief.",
      },
      { type: "h2", text: "What Hydro Jetting Is Used For" },
      {
        type: "list",
        items: [
          "Recurring clogs that keep coming back after standard snaking",
          "Grease buildup, particularly in kitchen lines and commercial kitchen drains",
          "Mineral and scale buildup narrowing the inside of a pipe over time",
          "Root intrusion — jetting can cut through and clear roots that have grown into a line",
        ],
      },
      { type: "h2", text: "When Hydro Jetting Is Not the Right Solution" },
      {
        type: "p",
        text: "Jetting cleans a pipe's interior — it doesn't repair a damaged one. A structurally collapsed or severely cracked pipe, a line with a separated joint, or a pipe in unknown condition generally needs a camera inspection first, and may need repair rather than cleaning. Clearing roots from a line also doesn't fix whatever let the roots in — if root intrusion is a recurring problem at the same spot, that's usually a sign of a crack or joint issue worth having looked at directly. See Sewer Camera Inspection to find out what's actually going on inside the line, and Sewer Line Repair if a structural problem is confirmed.",
      },
      { type: "h2", text: "What Happens During Hydro Jetting" },
      {
        type: "list",
        items: [
          "The affected drain or sewer line is identified based on the symptoms described",
          "Access points are checked to confirm jetting equipment can reach the affected section",
          "If the line's condition is uncertain, a camera inspection may be recommended first",
          "The appropriate jetting equipment and nozzle are selected for that pipe and situation",
          "Controlled high-pressure water clears buildup from the interior of the pipe",
          "Flow is checked afterward to confirm the clog or buildup has actually cleared",
          "If a structural problem remains, camera inspection or sewer line repair is recommended",
        ],
      },
      { type: "h2", text: "Is Hydro Jetting Safe for Older Pipes?" },
      {
        type: "p",
        text: "Jetting is standard practice for pipe materials in good structural condition. A line that's already cracked, deteriorated, or of unknown condition may need a camera inspection first, since jetting a severely compromised pipe isn't the right approach — cleaning doesn't fix structural damage, and in a bad enough line it can make an existing problem worse.",
      },
      { type: "h2", text: "Commercial Drain Lines" },
      {
        type: "p",
        text: "Hydro jetting comes up often in commercial settings where drains see heavier use or recurring grease buildup — restaurant kitchen lines being the most common example. See Commercial Plumbing for the broader range of commercial drain and plumbing service.",
      },
    ],
    faqs: [
      {
        q: "What is hydro jetting used for?",
        a: "Clearing recurring clogs, grease buildup, mineral scale, and root intrusion that standard snaking hasn't fully resolved.",
      },
      {
        q: "Will hydro jetting damage my pipes?",
        a: "Jetting is safe for pipes in sound structural condition. Pipes that are already cracked, deteriorated, or of unknown condition are typically checked with a camera inspection first.",
      },
      {
        q: "How is hydro jetting different from a regular drain snake?",
        a: "A snake breaks up or retrieves a specific blockage by pushing through it. Jetting uses high-pressure water to scour buildup off the inside walls of the pipe along the accessible section, not just open a path through one spot.",
      },
      {
        q: "Do I need a camera inspection before hydro jetting?",
        a: "Not always, but it's common, especially when the pipe's condition isn't already known or the cause of a recurring clog hasn't been confirmed.",
      },
      {
        q: "Can hydro jetting remove grease buildup?",
        a: "Yes — grease buildup along the inside of a pipe is one of the most common reasons jetting is used, particularly in kitchen lines.",
      },
      {
        q: "Can hydro jetting remove tree roots from a pipe?",
        a: "Jetting can cut through and clear roots that have grown into a line, but it doesn't repair whatever let the roots in in the first place — a recurring root problem at the same spot is worth having inspected directly.",
      },
      {
        q: "Does hydro jetting fix a damaged sewer pipe?",
        a: "No — jetting cleans the inside of a pipe. A damaged, cracked, or collapsed pipe needs repair, not cleaning.",
      },
      {
        q: "How long does hydro jetting take?",
        a: "It depends on the length of line being cleaned and how much buildup is present — most jobs are completed in a single visit.",
      },
      {
        q: "How often should a line be hydro jetted?",
        a: "There's no fixed schedule — it depends on usage and whether a specific line has a history of recurring buildup.",
      },
    ],
    relatedServiceSlugs: [
      "drain-cleaning-tupelo-ms",
      "sewer-camera-inspection-tupelo-ms",
      "sewer-line-repair-tupelo-ms",
      "commercial-plumbing-tupelo-ms",
    ],
    ctaLabel: "Ready to Clear a Stubborn Drain?",
  },
  {
    slug: "sewer-line-repair-tupelo-ms",
    cluster: "Drain & Sewer",
    navLabel: "Sewer Line Repair",
    title: "Sewer Line Repair in Tupelo, MS",
    metaDescription:
      "Sewer backups, recurring clogs, or a damaged main line in Tupelo, MS? Sewer line repair and replacement, diagnosed correctly first.",
    h1: "Sewer Line Repair in Tupelo, MS",
    intro:
      "Repairing damaged or failing main sewer lines in Tupelo, from localized problems to partial or full replacement when the line's condition requires it.",
    body: [
      {
        type: "p",
        text: "When more than one drain backs up at once, or the same sewage backup keeps happening no matter how many times a single clog gets cleared, the problem is often the main sewer line itself.",
      },
      { type: "h2", text: "Signs of a Sewer Line Problem" },
      {
        type: "list",
        items: [
          "Multiple fixtures backing up or draining slowly at the same time",
          "Sewage odor in the yard or near the foundation",
          "An unusually green or soggy patch of lawn, often over the line's path",
          "Gurgling sounds from drains when other fixtures are used",
          "A toilet that bubbles or backs up when a washing machine drains",
        ],
      },
      { type: "h2", text: "What Causes Sewer Line Problems" },
      {
        type: "list",
        items: [
          "Tree root intrusion — roots are drawn to the moisture inside a sewer line and can work their way in through small cracks or joints",
          "Age and material — older clay or cast-iron lines are more prone to cracking, shifting, or corroding over time than modern materials",
          "Ground movement — soil that expands and contracts with wet and dry seasons can gradually shift or stress a buried line",
          "Grease and debris buildup — a heavier version of what causes drain clogs, but along the main line rather than a single fixture's drain",
        ],
      },
      { type: "h2", text: "Repair vs. Replacement" },
      {
        type: "p",
        text: "A localized issue — a root intrusion at one joint, or a single cracked section — can often be repaired directly without touching the rest of the line. More extensive damage, especially along an older line showing multiple problem areas, may call for full or partial replacement. Trenchless sewer repair is one method worth knowing about: it repairs or replaces a line without fully excavating the yard, where the situation allows.",
      },
      { type: "h2", text: "Getting an Accurate Diagnosis First" },

      {
        type: "p",
        text: "A sewer camera inspection is the most direct way to see exactly what's happening inside the line and determine the right level of repair — rather than guessing based on symptoms alone and potentially digging in the wrong spot. If sewage is actively backing up into the home or creating an immediate sanitation risk, that's an emergency — see Emergency Plumbing rather than waiting for a scheduled inspection.",
      },
      { type: "h2", text: "What to Expect From Sewer Line Repair" },
      {
        type: "p",
        text: "The process typically starts with a camera inspection to locate and assess the problem, followed by a decision on the right repair method based on what's actually found — a spot repair, a trenchless lining or bursting method, or a full dig-and-replace if the line's condition calls for it. The specific approach depends on where the problem is, how extensive it is, and what's accessible at that location.",
      },
    ],
    faqs: [
      {
        q: "How do I know if it's a sewer line problem and not just a clog?",
        a: "Multiple fixtures backing up at once, recurring backups, or signs like yard odors and soggy patches point toward the main line.",
      },
      {
        q: "What's the difference between sewer line repair and replacement?",
        a: "Repair addresses a localized issue; replacement is for more extensive damage along the line's length.",
      },
      {
        q: "What is trenchless sewer repair?",
        a: "A method of repairing or replacing a sewer line without fully excavating the yard, when the situation allows.",
      },
      {
        q: "Can hydro jetting fix a sewer line problem instead of repair?",
        a: "Sometimes — if the issue is buildup or roots rather than structural damage.",
      },
      {
        q: "What causes tree roots to get into a sewer line?",
        a: "Roots are drawn to the moisture inside the line and can work their way in through small existing cracks or joints, then grow and worsen the opening.",
      },
      {
        q: "Does my whole yard need to be dug up to fix a sewer line?",
        a: "Not always — trenchless methods can repair or replace a line in many situations without full excavation.",
      },

      {
        q: "How is a sewer line problem actually diagnosed?",
        a: "A sewer camera inspection allows the plumber to see the inside of the line directly and identify visible problems before deciding on the appropriate repair.",
      },
    ],
    relatedServiceSlugs: [
      "sewer-camera-inspection-tupelo-ms",
      "hydro-jetting-tupelo-ms",
      "drain-cleaning-tupelo-ms",
    ],
    ctaLabel: "Dealing With Recurring Backups or a Sewer Line Issue?",
  },
  {
    slug: "sewer-camera-inspection-tupelo-ms",
    cluster: "Drain & Sewer",
    navLabel: "Sewer Camera Inspection",
    title: "Sewer Camera Inspection in Tupelo, MS",
    metaDescription:
      "See what's actually happening inside your sewer line. Camera inspections diagnose recurring clogs, root intrusion, cracks, and pipe condition in Tupelo, MS.",
    h1: "Sewer Camera Inspection in Tupelo, MS",
    intro:
      "A direct visual look inside the sewer line before deciding on any repair.",
    body: [
      {
        type: "p",
        text: "A sewer line runs underground, out of sight, which makes it one of the hardest parts of a home's plumbing to diagnose by guesswork. A sewer camera inspection provides a direct visual view inside the accessible portion of the line, helping identify problems that cannot be confirmed reliably from symptoms alone.",
      },
      { type: "h2", text: "How a Sewer Camera Inspection Works" },
      {
        type: "p",
        text: "A waterproof camera, mounted on a flexible cable, is fed through an accessible cleanout or drain opening and guided through the line. The camera transmits a live video view as it travels, letting the plumber see the actual condition of the pipe's interior in real time rather than relying on symptoms alone.",
      },
      { type: "h2", text: "What a Camera Inspection Can Reveal" },
      {
        type: "list",
        items: [
          "Blockages and buildup along the pipe wall",
          "Tree root intrusion at joints or cracks",
          "Cracks and fractures in the pipe material",
          "Misaligned or separated joints",
          "Collapsed or partially collapsed sections",
          "General pipe material and condition, including signs of aging",
        ],
      },
      { type: "h2", text: "When a Camera Inspection Is Useful" },
      {
        type: "list",
        items: [
          "A drain keeps clogging in the same place despite being cleared",
          "Multiple fixtures are slow or backing up and the cause isn't obvious from the surface",
          "A wet spot, unusual growth, or odor in the yard suggests a line problem",
          "Confirming a line's condition before deciding between repair and replacement",
          "A 'before' look ahead of hydro jetting or drain cleaning on a line with an unknown history",
        ],
      },
      { type: "h2", text: "Limitations of a Camera Inspection" },
      {
        type: "p",
        text: "A camera can only travel through accessible, navigable sections of pipe — a severe blockage, a fully collapsed section, or an inaccessible access point can limit how much of the line is actually seen in a single pass. A camera inspection is a diagnostic tool, not a guarantee that every possible issue in a line has been found; it's the most direct way to confirm what's visible, not an exhaustive certification of the entire system's condition.",
      },
      { type: "h2", text: "Buying or Selling a Home With an Older Sewer Line" },
      {
        type: "p",
        text: "Standard home inspections generally focus on what's visible and accessible inside the home — underground sewer line condition typically isn't something a general inspection evaluates. A separate camera inspection gives a direct look at the line's actual condition before a sale closes, which can surface a problem that wouldn't otherwise show up until it became a bigger issue after move-in. The inspection provides information about the line's current condition — it doesn't guarantee how the line will perform in the future, especially for an older line nearing the end of its typical service life.",
      },
      { type: "h2", text: "Does It Damage the Pipe?" },
      {
        type: "p",
        text: "A sewer camera inspection is a diagnostic procedure rather than a repair method. The camera is designed to travel through the accessible sewer line to provide a visual view of its interior without affecting the pipe itself.",
      },
      { type: "h2", text: "After the Inspection" },
      {
        type: "p",
        text: "What happens next depends on what the camera shows. Buildup or a recurring clog with no structural issue may point toward hydro jetting. If the inspection identifies a crack, misalignment, root intrusion at a joint, or a collapsed section, the next step is typically a sewer line repair or replacement assessment based on what was actually found.",
      },
    ],
    faqs: [
      {
        q: "What does a sewer camera inspection find?",
        a: "Blockages, buildup, tree root intrusion, cracks, misaligned joints, and collapsed or partially collapsed sections of pipe.",
      },
      {
        q: "Do I need a camera inspection before hydro jetting?",
        a: "Not always, but it's common, especially when the cause of a recurring clog isn't already known or the pipe's condition is uncertain.",
      },
      {
        q: "Should I get a sewer camera inspection before buying a house?",
        a: "It's worth considering for any home with an older sewer line, since standard home inspections typically don't evaluate underground sewer line condition.",
      },
      {
        q: "Will the inspection damage my pipes?",
        a: "No — it's a diagnostic procedure. The camera is designed to travel through the line to provide a view of its interior without affecting the pipe.",
      },
      {
        q: "Can a camera inspection see the entire sewer line?",
        a: "It can see accessible, navigable sections of the line. A severe blockage or collapsed section can limit how much of the line is visible in a single pass.",
      },
      {
        q: "What happens after a camera inspection?",
        a: "It depends on what's found — buildup with no structural issue may point toward hydro jetting, while a crack, misalignment, or collapsed section typically points toward sewer line repair.",
      },
      {
        q: "Does a camera inspection guarantee there are no other problems in the line?",
        a: "No — it confirms what's visible in the accessible sections inspected, not an exhaustive certification of the entire line's condition.",
      },
    ],
    relatedServiceSlugs: [
      "hydro-jetting-tupelo-ms",
      "sewer-line-repair-tupelo-ms",
      "drain-cleaning-tupelo-ms",
    ],
    ctaLabel: "Want to See What's Really Going On?",
  },
  // ---------- WATER HEATERS ----------
  {
    slug: "water-heater-repair-tupelo-ms",
    cluster: "Water Heaters",
    navLabel: "Water Heater Repair",
    title: "Water Heater Repair in Tupelo, MS",
    metaDescription:
      "No hot water or a water heater acting up? Get it diagnosed and repaired in Tupelo, MS. Common causes, what to check first, and when to call.",
    h1: "Water Heater Repair in Tupelo, MS",
    intro:
      "Diagnosing and fixing no hot water, inconsistent temperature, and noisy units.",
    body: [
      {
        type: "p",
        text: "No hot water — or hot water that's inconsistent, running out fast, or making strange noises — is one of the most common reasons people call a plumber. Most water heater problems have a specific, identifiable cause, and many are repairable without replacing the whole unit.",
      },
      { type: "h2", text: "What to Check First" },
      {
        type: "list",
        items: [
          "For gas units: confirm the pilot light is lit and the gas supply is on",
          "For electric units: check that the breaker hasn't tripped",
          "For either type: check that the thermostat setting hasn't been changed",
        ],
      },
      {
        type: "p",
        text: "These are basic, safe checks only — gas valves, electrical components, and internal parts of the unit are best left to a plumber to open up or adjust.",
      },
      { type: "h2", text: "No Hot Water at All" },
      {
        type: "p",

        text: "On an electric unit, this is commonly a failed heating element — the component that actually heats the water can burn out over time, especially on an older tank. On a gas unit, a pilot light that's gone out or an ignition problem is the more typical cause. These problems can often be repaired without replacing the entire tank, depending on the condition of the unit.",
      },
      { type: "h2", text: "Inconsistent or Lukewarm Water" },
      {
        type: "p",
        text: "This is often a thermostat problem — either a faulty thermostat or one that's simply been set lower than expected. Sediment buildup in the bottom of the tank is another common cause, since it can interfere with how efficiently the unit heats and holds water.",
      },
      { type: "h2", text: "Water Heater Making Noise" },
      {
        type: "p",
        text: "Popping, rumbling, or cracking sounds are usually sediment buildup at the bottom of the tank — as water heats underneath a layer of sediment, it creates these sounds. This is common in units that haven't been flushed in a while, particularly in areas with harder water.",
      },
      { type: "h2", text: "Water Heater Leaking" },
      {
        type: "p",
        text: "Where the leak is coming from matters. A leak from a loose fitting, valve, or connection is often a straightforward repair. A leak from the tank body itself generally means the tank has corroded through, which typically means replacement rather than repair — see Water Heater Installation for what that process looks like.",
      },
      { type: "h2", text: "Should the Water Heater Be Repaired or Replaced?" },
      {
        type: "p",
        text: "A unit nearing the end of its typical service life with a significant failure — like a leaking tank — is often more cost-effective to replace than repair. Component-level issues on an otherwise sound unit, like a heating element or thermostat, are usually straightforward repairs. An in-person diagnosis is the most reliable way to know which applies to a specific unit.",
      },
      { type: "h2", text: "Gas vs. Electric Water Heater Repair" },
      {
        type: "p",
        text: "The two types fail in different ways and get diagnosed differently. Gas units involve the pilot light, thermocouple, gas valve, and venting; electric units involve heating elements, thermostats, and the electrical connection. Both are repaired by the same plumber, but the specific troubleshooting steps differ.",
      },
    ],
    faqs: [
      {
        q: "What is the most common problem with a water heater?",
        a: "For electric units, a failed heating element is common. For gas units, pilot light or ignition problems.",
      },
      {
        q: "Is it cheaper to repair a water heater or replace it?",
        a: "Depends on the unit's age and the specific issue.",
      },
      {
        q: "What is the first thing to check when there's no hot water?",
        a: "For gas units, the pilot light and gas supply. For electric units, the breaker.",
      },
      {
        q: "What is the average lifespan of a water heater?",
        a: "Usually 10 to 15 years for a standard storage tank. Water quality and upkeep can make that shorter or longer.",
      },
      {
        q: "Should I flush my water heater?",
        a: "Periodic flushing helps remove sediment buildup, particularly in areas with harder water.",
      },
      {
        q: "Why is my water heater making popping or rumbling noises?",
        a: "Usually sediment buildup at the bottom of the tank, which is common in units that haven't been flushed in a while.",
      },
      {
        q: "My water heater is leaking — does that always mean I need a new one?",
        a: "Not always. A leak from a connection or valve is often repairable; a leak from the tank body itself usually means replacement.",
      },
      {
        q: "Does it matter if my water heater is gas or electric for repair?",
        a: "The failure points and troubleshooting steps differ between the two, but the same plumber handles both.",
      },
    ],
    relatedServiceSlugs: [
      "water-heater-installation-tupelo-ms",
      "tankless-water-heaters-tupelo-ms",
    ],
    ctaLabel: "No Hot Water? Get It Diagnosed Today",
  },
  {
    slug: "water-heater-installation-tupelo-ms",
    cluster: "Water Heaters",
    navLabel: "Water Heater Installation",
    title: "Water Heater Installation in Tupelo, MS",
    metaDescription:
      "New water heater or replacement in Tupelo, MS? Get help choosing the right type, size, and fuel source, then get it installed correctly.",
    h1: "Water Heater Installation in Tupelo, MS",
    intro:
      "New water heater installation and replacement, sized and specced correctly.",
    body: [
      {
        type: "p",
        text: "Installing a water heater means choosing the right type, size, and fuel, then connecting it safely. A straight swap for the same kind of unit is usually the simplest job. Changing from gas to electric, or from a tank to tankless, takes more work.",
      },
      { type: "h2", text: "Is It Time to Replace Your Water Heater?" },
      {
        type: "p",
        text: "A tank usually lasts 10 to 15 years. Age alone is not a reason to replace it, but these signs are worth a call:",
      },
      {
        type: "list",
        items: [
          "The tank itself is leaking, not just a pipe or fitting",
          "It has needed several repairs",
          "There is rust on the tank or its connections",
          "You run out of hot water more often than you used to",
        ],
      },
      {
        type: "p",
        text: "A leaking tank usually has to be replaced. One bad part in a sound unit can often be fixed. If you do not know the cause yet, start with [water heater repair](/water-heater-repair-tupelo-ms). To find the unit's age, see [how to tell how old your water heater is](/blog/how-to-tell-how-old-your-water-heater-is).",
      },
      {
        type: "citation",
        text: "The usual tank life is from this",
        url: "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/tankless_water_heaters.pdf",
        source: "US Department of Energy Building America guide",
      },
      { type: "h2", text: "Tank or Tankless?" },
      {
        type: "p",
        text: "A tank stores hot water and usually costs less to buy. A tankless unit heats water as you use it, takes less space, and can last longer, but costs more at the start. Compare them on our [tankless water heaters](/tankless-water-heaters-tupelo-ms) page.",
      },
      { type: "h2", text: "Gas or Electric?" },
      {
        type: "p",
        text: "The easiest choice is usually the one you already have. A gas unit needs a gas line and a vent. An electric unit needs the right circuit. You can switch, but new lines or wiring add to the cost.",
      },
      { type: "h2", text: "What Size Water Heater Do You Need?" },
      {
        type: "p",
        text: "Size depends on your busiest hour, not only on how many people live there. Count the showers, laundry, and dishes that happen close together. For a tank, look at two things: how much it holds, and how fast it reheats.",
      },
      { type: "h2", text: "What Happens During Installation?" },
      {
        type: "list",
        items: [
          "The plumber checks the space, pipes, and gas or electrical supply",
          "You agree on the type, size, and price",
          "The old unit is drained and removed, if there is one",
          "The new unit is set in place and connected",
          "The plumber checks for leaks, checks the vent on a gas unit, and tests the hot water",
        ],
      },
      {
        type: "p",
        text: "Ask who takes the old unit away, and whether the job needs a permit.",
      },
      { type: "h2", text: "Why Not Install It Yourself?" },
      {
        type: "p",
        text: "A mistake can cause a gas leak, a shock, a flood, or deadly fumes from a bad vent. A tank also needs a working relief valve so pressure cannot build up. This is a job for someone trained to do it.",
      },
      { type: "h2", text: "Adding a Water Heater to a New Home or Remodel" },
      {
        type: "p",
        text: "Plan it early, before the walls are closed. The location decides where the water, gas, power, and vent lines go. See [new construction and remodeling](/new-construction-remodeling-plumbing-tupelo-ms) for how this fits with other work.",
      },
    ],
    faqs: [
      {
        q: "When should I replace my water heater instead of repairing it?",
        a: "Replace it if the tank is leaking, or if repairs keep adding up on an old unit. If one part has failed and the tank is sound, a repair is often enough.",
      },
      {
        q: "What size water heater do I need?",
        a: "It depends on how much hot water you use in your busiest hour. Tell the plumber how many people live there and what runs at the same time.",
      },
      {
        q: "Should I choose gas or electric?",
        a: "Staying with what you have is usually simplest. Switching may need a new gas line, vent, or circuit.",
      },
      {
        q: "What's the difference between a tank and a tankless water heater?",
        a: "A tank keeps hot water stored. A tankless unit heats it as you use it.",
      },
      {
        q: "Can I change to a different type of water heater?",
        a: "Often, yes. The gas, power, vent, and space need to be checked first.",
      },
      {
        q: "How long does water heater installation take?",
        a: "It depends on the job. Replacing a unit with the same type is usually quicker than adding new lines or a vent. Ask for a time when you get the price.",
      },
      {
        q: "Will I have hot water while I wait for a new unit?",
        a: "Maybe, if the old one still works safely. If the tank is leaking, turn off its water and power or gas if you can do so safely, then call.",
      },
    ],
    relatedServiceSlugs: [
      "water-heater-repair-tupelo-ms",
      "tankless-water-heaters-tupelo-ms",
      "new-construction-remodeling-plumbing-tupelo-ms",
    ],
    ctaLabel: "Ready for a New Water Heater?",
  },
  {
    slug: "tankless-water-heaters-tupelo-ms",
    cluster: "Water Heaters",
    navLabel: "Tankless Water Heaters",
    title: "Tankless Water Heaters in Tupelo, MS",
    metaDescription:
      "Considering tankless in Tupelo, MS? Advantages, tradeoffs, sizing, installation, maintenance, and repair for on-demand water heaters.",
    h1: "Tankless Water Heaters in Tupelo, MS",
    intro:
      "On-demand hot water — whether it's the right fit, installation, maintenance, and repair.",
    body: [
      {
        type: "p",
        text: "A tankless water heater heats water as it flows through, instead of keeping a tank hot. It saves space and does not run out the way a tank does, but it can only heat so much water at once. It suits homes that can meet its gas, power, and venting needs.",
      },
      { type: "h2", text: "Tankless or Tank: What Is the Difference?" },
      {
        type: "list",
        items: [
          "Space: a tankless unit is small and often hangs on a wall. A tank needs floor space.",
          "Hot water: a tankless unit keeps going, up to its flow limit. A tank gives you what is stored, then needs time to reheat.",
          "Cost: tankless usually costs more to buy and install.",
          "Life: tankless units can last more than 20 years, compared with 10 to 15 years for a tank.",
          "Energy: a tankless unit does not lose heat from a stored tank all day.",
        ],
      },
      {
        type: "citation",
        text: "The lifespan figures are from this",
        url: "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/tankless_water_heaters.pdf",
        source: "US Department of Energy Building America guide",
      },
      { type: "h2", text: "Is a Tankless Water Heater Right for Your Home?" },
      {
        type: "p",
        text: "Think about your busiest hour. If two showers and the washing machine run together, the unit must be big enough for all three. Tankless may be a good fit if:",
      },
      {
        type: "list",
        items: [
          "You plan to stay in the home for years",
          "You need the floor space",
          "You have gas service, or enough electrical capacity",
          "There is a safe route for a vent, if the unit burns gas",
        ],
      },
      {
        type: "p",
        text: "A standard tank may be the better choice if you want the lowest starting cost, or if your gas or electrical supply would need a big upgrade.",
      },
      { type: "h2", text: "What Size Tankless Water Heater Do You Need?" },
      {
        type: "p",
        text: "Size depends on two things: how many taps run at once, and how much the water must be warmed. Add up the flow of the fixtures you use together. As one example, the Energy Department guide says some gas units can heat more than five gallons a minute by 60°F, which is generally enough for two showers. Check the maker's rating before you buy.",
      },
      { type: "h2", text: "What Does Installation Involve?" },
      {
        type: "list",
        items: [
          "Check the gas or electrical supply",
          "Choose the unit size and where it will go",
          "Plan the vent, for a gas unit",
          "Connect the water lines",
          "Set the temperature and test the unit",
        ],
      },
      {
        type: "p",
        text: "Swapping a tank for a tankless unit is often possible, but it is not a simple exchange. The gas line, wiring, or vent may need to change. Ask for those costs in the estimate. Our [water heater installation](/water-heater-installation-tupelo-ms) page covers the wider process.",
      },
      { type: "h2", text: "How Do You Look After a Tankless Water Heater?" },
      {
        type: "p",
        text: "Minerals can build up inside the part that heats the water. Over time, that can slow the flow and cut the heat. Many units need to be flushed, and some have a filter to clean. Follow the schedule in the owner's manual.",
      },
      { type: "h2", text: "Tankless Water Heater Problems and Repair" },
      {
        type: "p",
        text: "Many faults come down to one part, such as a flow sensor, the igniter, or a blocked filter. Tell the plumber:",
      },
      {
        type: "list",
        items: [
          "The error code on the display",
          "Whether there is no hot water, or it runs hot and cold",
          "Whether it happens at one tap or all of them",
          "The brand and age of the unit",
        ],
      },
      {
        type: "p",
        text: "Repair often makes sense when one part has failed and the rest is sound. Replacement is worth discussing if parts are hard to get, or if the unit is too small for your home. See [water heater repair](/water-heater-repair-tupelo-ms) for problems shared by all types.",
      },
    ],
    faqs: [
      {
        q: "Are tankless water heaters worth it?",
        a: "They can be, if you value the space, the longer life, and steady hot water. They cost more at the start, so they suit people who plan to stay in the home.",
      },
      {
        q: "Can a tankless water heater run two showers at once?",
        a: "Yes, if it is sized for it. When demand goes over the unit's limit, the water runs cooler or slower.",
      },
      {
        q: "How long do tankless water heaters last?",
        a: "They can last more than 20 years, according to Energy Department guidance. A tank usually lasts 10 to 15. Water quality and upkeep affect both.",
      },
      {
        q: "Does a tankless water heater give hot water right away?",
        a: "Not always. The water still has to travel from the unit to the tap, and the unit needs a few seconds to start.",
      },
      {
        q: "Do tankless water heaters need maintenance?",
        a: "Yes. Many need regular flushing to clear mineral buildup. The owner's manual gives the schedule.",
      },
      {
        q: "Do gas tankless water heaters need special venting?",
        a: "They need a vent that suits the unit. The vent from your old tank may not be right, so have it checked.",
      },
      {
        q: "Can I replace my tank with a tankless unit?",
        a: "Often, yes. The gas supply, wiring, vent, and location need to be checked first.",
      },
      {
        q: "Why isn't my tankless water heater making enough hot water?",
        a: "The home may be using more than the unit can heat. Mineral buildup or a failed sensor can also cause it. A plumber can find out which.",
      },
    ],
    relatedServiceSlugs: [
      "water-heater-installation-tupelo-ms",
      "water-heater-repair-tupelo-ms",
    ],
    ctaLabel: "Considering Tankless, or Need an Existing Unit Serviced?",
  },

  // ---------- LEAKS & PIPES ----------
  {
    slug: "leak-detection-tupelo-ms",
    cluster: "Leaks & Pipes",
    navLabel: "Leak Detection",
    title: "Leak Detection in Tupelo, MS",
    metaDescription:
      "Unexplained water bill, damp spots, or the sound of running water in Tupelo, MS? Leak detection finds the source before it causes more damage.",
    h1: "Leak Detection in Tupelo, MS",
    intro: "Finding hidden leaks before they cause more damage.",
    body: [
      {
        type: "p",
        text: "Not every leak announces itself with a puddle. Some show up as a water bill that's crept up for no clear reason, a damp spot with no obvious source, or the sound of water running when every fixture is off. Leak detection finds where the water is actually going before the damage gets worse.",
      },
      { type: "h2", text: "Signs You May Have a Hidden Leak" },
      {
        type: "list",
        items: [
          "An increase in water usage with no change in habits",
          "The sound of running water when nothing is turned on",
          "A damp or discolored spot on a wall, ceiling, or floor",
          "A consistently damp area in the yard with no clear cause",
          "Low water pressure that developed gradually",
        ],
      },
      { type: "h2", text: "What Leak Detection Does" },
      {
        type: "p",
        text: "Leak detection is about locating the source of a hidden or hard-to-trace leak, rather than repairing a leak that's already visible. A dripping faucet or a leaking fitting under a sink is usually a straightforward plumbing repair — leak detection is for the cases where something's clearly wrong, but it isn't obvious where the water is actually coming from.",
      },
      { type: "h2", text: "How Leak Detection Works" },
      {
        type: "list",
        items: [
          "Reviewing the symptoms and where water or its effects are showing up",
          "Checking accessible plumbing and fixtures first to rule out the obvious",
          "Narrowing down the suspected leak location based on what's been found so far",
          "Using detection methods that suit the situation, such as thermal imaging, to help pinpoint the source",
          "Identifying the likely source and the area affected",
          "Recommending the appropriate repair based on what's actually found",
        ],
      },
      { type: "h2", text: "Where Hidden Leaks Can Occur" },
      {
        type: "list",
        items: [
          "Inside walls, behind fixtures or supply lines",
          "Beneath floors, including slab leaks under a concrete foundation",
          "In the underground water line between the street or meter and the house",
          "At concealed supply pipe connections not visible without investigation",
          "Around fixture connections that aren't actively dripping but are seeping slowly",
        ],
      },
      { type: "h2", text: "Could It Be a Slab Leak?" },
      {
        type: "p",
        text: "If the suspected leak is under the concrete slab or foundation — which can sometimes be associated with a warm spot on the floor, or the sound of running water near the foundation — that's a specific situation with its own considerations. Leak detection finds where a hidden leak is occurring; slab leak repair addresses a leak that's been located beneath or associated with the foundation. See Slab Leak Repair for that distinction in more detail.",
      },
      { type: "h2", text: "When Should You Consider Leak Detection?" },
      {
        type: "list",
        items: [
          "The source of dampness or moisture isn't obvious",
          "Water usage has increased without a clear reason",
          "Running water sounds continue with everything turned off",
          "A wall, floor, or ceiling keeps becoming damp despite no visible cause",
          "Water pressure has changed gradually with no obvious plumbing event behind it",
          "An underground or concealed leak is suspected but hasn't been confirmed",
        ],
      },
      { type: "h2", text: "What Happens After a Leak Is Located?" },
      {
        type: "p",
        text: "What happens next depends entirely on what's found. A leak at an accessible fitting or connection is often a straightforward repair. A leak under a slab points toward slab leak repair. A leak in an underground supply line may call for water line service, depending on where the leak is located and what the inspection finds. And if leak detection turns up more than one leak, or the pipe material itself looks like the underlying issue, that's a sign worth evaluating the home's piping more broadly — see Repiping for what that conversation looks like.",
      },
    ],
    faqs: [
      {
        q: "How do I know if I have a hidden leak?",
        a: "An increase in water usage with no change in habits, the sound of running water with everything off, or unexplained damp spots can be signs of a hidden leak, particularly when they occur without an obvious plumbing cause.",
      },
      {
        q: "What are the signs of a slab leak specifically?",
        a: "A warm spot on the floor, sounds of running water near the foundation, or water pooling near the slab's edge.",
      },
      {
        q: "How is a hidden leak found without tearing open walls?",
        a: "Depending on the location and type of leak, appropriate detection methods can help narrow down where the leak is occurring before opening walls, floors, or other areas for repair.",
      },
      {
        q: "Why did my water bill suddenly go up?",
        a: "An unexplained increase in water usage can be a sign of a hidden leak, especially when your normal water-use habits haven't changed.",
      },
      {
        q: "What's the difference between leak detection and slab leak repair?",
        a: "Leak detection finds where a hidden leak is occurring. Slab leak repair addresses a leak that's been located beneath or associated with the foundation.",
      },
      {
        q: "What happens if leak detection finds more than one leak?",
        a: "Multiple leaks, or a pipe material that looks like the underlying issue, can be a sign the home's piping needs a broader evaluation rather than another individual repair — see Repiping.",
      },
      {
        q: "Is leak detection the same as plumbing repair?",
        a: "No — leak detection is the diagnostic step that finds where a leak is coming from. The repair itself, whether it's a fitting, a slab leak, or a water line, is a separate next step based on what's found.",
      },
    ],
    relatedServiceSlugs: [
      "slab-leak-repair-tupelo-ms",
      "repiping-tupelo-ms",
      "water-line-services-tupelo-ms",
      "plumbing-repair-tupelo-ms",
    ],
    ctaLabel: "Suspect a Hidden Leak?",
  },
  {
    slug: "slab-leak-repair-tupelo-ms",
    cluster: "Leaks & Pipes",
    navLabel: "Slab Leak Repair",
    title: "Slab Leak Repair in Tupelo, MS",
    metaDescription:
      "Warm spot on the floor or water near your foundation in Tupelo, MS? Slab leak repair, diagnosis, and how it's different from a foundation issue.",
    h1: "Slab Leak Repair in Tupelo, MS",
    intro: "Repairing leaks beneath or associated with a concrete foundation.",
    body: [
      {
        type: "p",
        text: "A slab leak generally refers to a leak in plumbing located beneath or associated with a home's concrete slab foundation. Because the pipe is inaccessible without specialized detection, slab leaks tend to go unnoticed longer than other leaks — and they're often confused with foundation problems.",
      },
      { type: "h2", text: "Signs of a Slab Leak" },
      {
        type: "list",
        items: [
          "A warm or noticeably damp spot on an otherwise cool floor",
          "The sound of running water near the foundation with no fixture in use",
          "An unexplained increase in water usage",
          "Reduced water pressure that developed gradually",
          "Persistent moisture or water appearing near the slab edge",
        ],
      },
      {
        type: "p",
        text: "No single symptom on its own confirms a slab leak — these can be signs worth having looked at, particularly in combination or without another obvious explanation.",
      },
      { type: "h2", text: "What Causes Slab Leaks" },
      {
        type: "list",
        items: [
          "Pipe deterioration or corrosion over time, depending on the pipe material and condition",
          "Damaged connections or joints beneath the slab",
          "Ground shifting or movement placing stress on the piping",
          "Pressure-related stress on a section of line",
          "General age and material-related deterioration",
        ],
      },
      { type: "h2", text: "How a Slab Leak Is Diagnosed" },
      {
        type: "p",
        text: "Diagnosis typically starts the same way leak detection does more broadly — reviewing symptoms, checking accessible plumbing, and narrowing down the likely location before deciding on a repair approach. See Leak Detection for more on how that process works. Once a leak is confirmed to be under or associated with the slab, the next step is figuring out the right repair approach for that specific location and pipe condition.",
      },
      { type: "h2", text: "Slab Leak Repair Options" },
      {
        type: "p",
        text: "The right approach depends on the location and condition of the affected line. Depending on the situation, repair may involve accessing the affected area through the slab to repair or replace that section directly, or rerouting the affected water line above the slab instead, where the layout and situation allow for it. Neither approach is automatically the right call for every slab leak — the specific location, extent of damage, and plumbing layout determine which makes more sense.",
      },
      { type: "h2", text: "Does the Slab Always Need to Be Opened?" },
      {
        type: "p",
        text: "Not every slab leak requires the same repair approach. Depending on where the leak is located, the condition of the piping, and the layout of the plumbing system, repair may involve accessing the affected section directly or considering an alternate routing approach that avoids opening the slab at all. Which option applies is confirmed once the leak's location and the surrounding plumbing are actually assessed.",
      },
      {
        type: "h2",
        text: "Slab Leak vs. Foundation Problem — How to Tell Them Apart",
      },
      {
        type: "p",
        text: "A slab leak is a plumbing problem — a pipe under the slab has failed. A foundation problem is a structural issue with the slab or footing itself, which needs a foundation repair specialist instead. Water-related symptoms can point toward a plumbing leak, while cracking or structural movement without accompanying water symptoms may warrant evaluation by a foundation specialist. When the signs overlap, professional assessment is needed to determine the cause.",
      },
      { type: "h2", text: "Is a Slab Leak an Emergency?" },
      {
        type: "p",
        text: "Not always as urgent as a burst pipe, but it shouldn't be ignored — left unaddressed, it can lead to water damage, mold, and higher water bills over time. A slab leak that's actively causing significant water intrusion is worth treating with more urgency; see Emergency Plumbing if water is actively flooding or spreading.",
      },
      { type: "h2", text: "What Happens After a Slab Leak Is Located" },
      {
        type: "p",
        text: "Once the leak's location and the affected pipe's condition are confirmed, the repair options are evaluated against that specific situation — direct access and repair, or rerouting above the slab — and the appropriate approach is carried out. After the repair, the affected plumbing can be checked to verify that the leak has been addressed and the system is functioning as expected.",
      },
    ],
    faqs: [
      {
        q: "What is a slab leak?",
        a: "A leak in plumbing located beneath or associated with a home's concrete slab foundation.",
      },
      {
        q: "What are the signs of a slab leak?",
        a: "A warm or damp spot on the floor, the sound of running water near the foundation, an unexplained rise in water usage, or gradually reduced water pressure.",
      },
      {
        q: "How is a slab leak diagnosed?",
        a: "The process starts with reviewing symptoms and checking accessible plumbing, similar to leak detection generally, before narrowing down the leak's specific location beneath or near the slab.",
      },
      {
        q: "Does a slab leak always require breaking the concrete?",
        a: "Not always — depending on the leak's location and the plumbing layout, rerouting the affected line above the slab can sometimes avoid opening the slab at all.",
      },
      {
        q: "Can a slab leak be repaired without opening the slab?",
        a: "In some situations, yes, by rerouting the affected water line above the slab instead of accessing it directly — whether that's an option depends on the specific leak and layout.",
      },
      {
        q: "How serious is a slab leak?",
        a: "It's not always as urgent as a burst pipe, but it shouldn't be ignored — left unaddressed, it can lead to water damage, mold, and rising water bills over time.",
      },
      {
        q: "Is a slab leak an emergency?",
        a: "Not usually as urgent as a burst pipe, but it's worth prompt attention. If water is actively flooding or spreading, treat it as an emergency.",
      },
      {
        q: "How do I know if it's a slab leak or a foundation problem?",
        a: "Water-related symptoms point toward a plumbing leak; structural symptoms like cracking or movement with no water signs point toward a foundation issue instead.",
      },
      {
        q: "What happens after a slab leak is located?",
        a: "The repair options are evaluated based on the leak's specific location and the pipe's condition, the appropriate repair is carried out, and the surrounding plumbing is checked afterward to confirm the issue is resolved.",
      },
    ],
    relatedServiceSlugs: [
      "leak-detection-tupelo-ms",
      "water-line-services-tupelo-ms",
      "plumbing-repair-tupelo-ms",
    ],
    ctaLabel: "Suspect a Slab Leak?",
  },
  {
    slug: "repiping-tupelo-ms",
    cluster: "Leaks & Pipes",
    navLabel: "Repiping",
    title: "Repiping in Tupelo, MS",
    metaDescription:
      "Recurring leaks, low pressure, or discolored water in Tupelo, MS? Repiping evaluation, scope, and process — and how it differs from a single repair.",
    h1: "Repiping in Tupelo, MS",
    intro: "Replacing deteriorating supply piping throughout a home.",
    body: [
      {
        type: "p",
        text: "When a house has one leak, the fix is usually simple: repair that section of pipe. But when leaks keep showing up in different places, water pressure has been dropping, or the water itself looks discolored, the problem may not be limited to any single pipe — repeated issues can indicate that the existing piping is deteriorating or that broader replacement should be evaluated.",
      },
      { type: "h2", text: "Signs It May Be Time to Repipe" },
      {
        type: "list",
        items: [
          "Leaks appearing in different locations over a short span of time",
          "Water pressure that's gradually dropped throughout the whole house",
          "Discolored or rust-colored water, particularly after the water's been off",
          "Older galvanized steel, aging copper, or polybutylene piping, particularly when combined with recurring leaks or other performance problems",
        ],
      },
      { type: "h2", text: "Repiping vs. Repair" },
      {
        type: "p",
        text: "An isolated, single leak is usually a case for a standard repair — see Plumbing Repair. Repeated leaks showing up in different areas of the home over time are what starts to make repiping worth evaluating, since they can point toward the pipe material itself deteriorating rather than one unlucky fitting. Widespread deterioration across the system is where replacement tends to make more sense than continuing to chase individual repairs. A localized problem doesn't automatically mean the whole house needs repiping — that's exactly what an evaluation is for.",
      },
      { type: "h2", text: "Partial Repiping vs. Whole-House Repiping" },
      {
        type: "p",
        text: "Repiping doesn't always mean replacing every pipe in the house. The actual scope can depend on the condition of the existing piping, how extensive the deterioration is, which areas are affected, accessibility, and any piping that's already been replaced in past work. Some homes genuinely need a full whole-house repipe; others may only need specific sections addressed. What applies to a given home is determined during an evaluation, not assumed upfront.",
      },
      { type: "h2", text: "What a Repiping Evaluation Looks At" },
      {
        type: "list",
        items: [
          "The material of the existing piping",
          "The visible condition of accessible pipe sections",
          "History of repeated leaks and where they've occurred",
          "Water pressure patterns throughout the house",
          "Which fixtures or areas are affected",
          "How accessible the piping is for replacement work",
          "The overall extent of deterioration",
        ],
      },
      { type: "h2", text: "Pipe Materials That Commonly Need Replacing" },
      {
        type: "list",
        items: [
          "Galvanized steel — can corrode internally over time, narrowing the pipe and affecting pressure",
          "Polybutylene — can become brittle with age and condition, increasing the risk of failure",
          "Aging copper — can develop pinhole leaks in multiple spots as it deteriorates",
        ],
      },
      { type: "h2", text: "The Repiping Process" },
      {
        type: "list",
        items: [
          "Evaluate the existing piping's material, condition, and history",
          "Identify which sections of piping are affected and need replacement",
          "Determine the appropriate scope — partial or whole-house",
          "Plan access and routing for the new piping",
          "Replace the affected piping",
          "Test the system to confirm pressure and connections are working correctly",
        ],
      },
      { type: "h2", text: "What Homeowners Should Expect" },
      {
        type: "p",
        text: "Access to walls, ceilings, or floors may be necessary depending on how the existing piping is routed and what the project's scope ends up being. Water service is typically interrupted for portions of the work while connections are made. How much disruption a project involves — and what's needed to restore access points afterward — depends heavily on the home's layout and the actual scope of the work, which is why these details get confirmed during the evaluation rather than promised in advance.",
      },
      {
        type: "h2",
        text: "How Repiping Is Different From a Water Line Replacement",
      },
      {
        type: "p",
        text: "Repiping refers to the supply piping inside the home. The underground water line from the street or meter to the house is a separate matter — see Water Line Services for that distinction.",
      },
    ],
    faqs: [
      {
        q: "How do I know if I need repiping?",
        a: "Repeated leaks in different locations, gradually declining water pressure, or discolored water can be signs that broader piping replacement should be evaluated. An in-person evaluation helps determine whether repiping is actually appropriate.",
      },
      {
        q: "Is repiping better than repairing repeated leaks?",
        a: "It depends on the pattern — an isolated leak is usually a standard repair, while leaks recurring in different areas can point toward the pipe material itself needing replacement.",
      },
      {
        q: "Does repiping mean replacing every pipe in the house?",
        a: "Not necessarily — the scope depends on the condition and extent of deterioration, and can range from specific sections to a full whole-house repipe.",
      },
      {
        q: "Can only part of a house be repiped?",
        a: "In many cases, yes — partial repiping can be appropriate when deterioration is limited to specific areas rather than the whole system.",
      },
      {
        q: "What pipe materials typically need to be replaced?",
        a: "Galvanized steel and polybutylene are examples of piping that may warrant replacement depending on their condition; aging copper can also develop multiple leaks over time.",
      },
      {
        q: "Is repiping the same as replacing my water line?",
        a: "No — repiping is the supply piping inside the home. The underground water line between the street or meter and the house is a separate matter.",
      },
      {
        q: "What happens during a repiping project?",
        a: "The existing piping is evaluated, the appropriate scope is determined, the affected piping is replaced, and the system is tested afterward to confirm everything's working correctly.",
      },
      {
        q: "Will walls or ceilings need to be opened?",
        a: "Possibly, depending on how the existing piping is routed and the project's scope — this gets confirmed during the evaluation.",
      },
      {
        q: "How do I find out if repiping is actually needed?",
        a: "An in-person evaluation of the home's current piping — material, condition, leak history, and affected areas — is the right first step.",
      },
    ],
    relatedServiceSlugs: [
      "leak-detection-tupelo-ms",
      "water-line-services-tupelo-ms",
      "plumbing-repair-tupelo-ms",
    ],
    ctaLabel: "Noticing Repeated Leaks or Pressure Problems?",
  },
  {
    slug: "water-line-services-tupelo-ms",
    cluster: "Leaks & Pipes",
    navLabel: "Water Line Services",
    title: "Water Line Services in Tupelo, MS",
    metaDescription:
      "Whole-house pressure drop, a wet spot in the yard, or a rising water bill in Tupelo, MS? Water line repair and replacement, diagnosed correctly first.",
    h1: "Water Line Services in Tupelo, MS",
    intro:
      "Diagnosis, repair, and replacement of the buried water line serving your home, depending on where the problem is and where utility responsibility ends.",
    body: [
      {
        type: "p",
        text: "The water line is the buried pipe that carries water from the street or meter to the house — separate from the plumbing inside the home. When it fails, the symptoms can look like an interior plumbing problem at first.",
      },
      { type: "h2", text: "Signs the Water Line May Be the Problem" },
      {
        type: "list",
        items: [
          "A drop in water pressure affecting the entire house",
          "A consistently wet or unusually green patch of yard along the line's path",
          "A water bill that's risen with no leak found inside the home",
          "The sound of running water near where the line enters the property",
        ],
      },
      { type: "h2", text: "What Can Cause an Underground Water Line Problem" },
      {
        type: "list",
        items: [
          "Pipe age and material — older pipe materials can deteriorate or corrode over time",
          "Ground shifting — soil movement can stress or shift a buried line",
          "Tree root intrusion — roots can work into a line through an existing crack or joint, where conditions allow",
          "Corrosion — depending on the pipe material and soil conditions",
        ],
      },
      { type: "h2", text: "Water Line Repair vs. Replacement" },
      {
        type: "p",
        text: "The right solution depends on where the failure is, the condition of the pipe, how extensive the damage is, and the pipe material. A single, localized failure can often be repaired directly at that section. More extensive damage, or a line showing problems in multiple places, may call for full or partial replacement. A failed water line doesn't automatically mean the entire line needs replacing — that's determined by what's actually found once the line is evaluated.",
      },
      { type: "h2", text: "How a Water Line Problem Is Diagnosed" },
      {
        type: "p",
        text: "Diagnosis generally starts with the symptoms, then checking accessible interior plumbing to help determine whether the issue is inside the home or in the buried line itself. From there, the affected section is located, the pipe's condition is evaluated, and the appropriate repair or replacement scope is determined based on what's found.",
      },
      {
        type: "h2",
        text: "Underground Water Line vs. Interior Leak vs. Slab Leak",
      },
      {
        type: "p",
        text: "A water line problem can affect water pressure throughout the home and may show up as unexplained moisture or other signs outdoors — a wet yard, running water sounds near where the line enters the property, or pressure loss throughout the whole house. An interior leak tends to be more localized, affecting one fixture or area rather than the entire home. A slab leak involves plumbing beneath or associated with the home's foundation and may produce different signs depending on where the leak occurs. Symptoms alone don't always identify the exact source — see Leak Detection if it's not clear which of these applies.",
      },
      { type: "h2", text: "Water Line Repair and Replacement Process" },
      {
        type: "list",
        items: [
          "Evaluate the symptoms and the water line itself",
          "Locate the affected section",
          "Determine the pipe's condition and the appropriate scope",
          "Choose a repair or replacement approach suited to the situation",
          "Access the affected line",
          "Complete the repair or replacement",
          "Test the system afterward to confirm pressure and connections",
        ],
      },
      { type: "h2", text: "Does the Yard Have to Be Dug Up?" },
      {
        type: "p",
        text: "Not always. Depending on the location and extent of the problem, some water line repairs can be done with trenchless methods, where the situation and access allow for it. Whether that's an option for a specific line is determined during the evaluation.",
      },
    ],
    faqs: [
      {
        q: "What is a residential water line?",
        a: "The buried pipe that carries water from the street or meter to the house, separate from the plumbing inside the home.",
      },
      {
        q: "How do I know if my water line is leaking?",
        a: "A whole-house pressure drop, a wet or unusually green patch of yard along the line's path, or a rising water bill with no interior leak found are the clearest signs.",
      },
      {
        q: "How do I tell whether the problem is the water line or indoor plumbing?",
        a: "Water line problems tend to affect the whole house and show up outdoors; interior leaks are usually more localized to one area. An evaluation, or leak detection, can confirm which applies.",
      },
      {
        q: "What causes underground water lines to fail?",
        a: "Pipe age and material, ground shifting, tree root intrusion, and corrosion are the most common contributing factors.",
      },
      {
        q: "Does a water line always need to be replaced?",
        a: "No — a localized failure can often be repaired directly. More extensive or widespread damage is what tends to call for replacement.",
      },
      {
        q: "Can a water line be repaired instead of replaced?",
        a: "Yes, when the damage is localized to one section rather than affecting the line more broadly.",
      },
      {
        q: "Does the yard have to be excavated?",
        a: "Not always — trenchless methods may apply depending on the location and extent of the problem.",
      },
      {
        q: "What is trenchless water line repair?",
        a: "A method of repairing or replacing a water line without fully excavating the yard, where the situation and access allow for it.",
      },
      {
        q: "How is an underground water line problem diagnosed?",
        a: "By reviewing the symptoms, checking accessible interior plumbing to help narrow down the source, then locating and evaluating the affected section of the line.",
      },
    ],
    relatedServiceSlugs: [
      "repiping-tupelo-ms",
      "slab-leak-repair-tupelo-ms",
      "leak-detection-tupelo-ms",
    ],
    ctaLabel: "Suspect a Water Line Problem?",
  },
      {
    slug: "water-pressure-tupelo-ms",
    cluster: "Leaks & Pipes",
    navLabel: "Water Pressure",
    title: "Low Water Pressure Repair in Tupelo, MS",
    metaDescription:
      "Low, dropping, or inconsistent water pressure in Tupelo, MS? What causes it, what to check first, and who to call.",
    h1: "Low Water Pressure Repair in Tupelo, MS",
    intro: "Diagnosing and fixing weak or fluctuating water pressure.",
    body: [
      {
        type: "p",
        text: "Water pressure that's weak, has dropped gradually, or fluctuates unpredictably usually has a specific plumbing cause — and it's not always the same cause. If you're not sure who to call, a plumber can sort out whether the problem is inside the home, in the supply line, or on the water utility's side.",
      },
      { type: "h2", text: "Water Pressure vs. Water Flow" },
      {
        type: "p",
        text: "The two are related but not the same. Water pressure is the force pushing water through the plumbing system; water flow is how much comes out of a fixture over time. A clogged aerator can reduce flow at one faucet without any whole-house pressure problem, while a failing regulator affects pressure throughout the home.",
      },
      { type: "h2", text: "Where Is the Pressure Problem?" },
      {
        type: "list",
        items: [
          "One fixture only — often a clogged aerator or showerhead, or a problem with that fixture's own valve or supply line",
          "Hot water only — points toward the water heater or its connections rather than the home's supply",
          "Every fixture in the house — more likely upstream of the interior plumbing",
          "A sudden drop — often tied to a specific event, such as a leak, a failed regulator, or a closed or partially closed valve",
          "A gradual decline over months or years — can point to buildup or aging pipe",
          "Pressure that surges or fluctuates — can involve the regulator or the supply",
        ],
      },
      { type: "h2", text: "Common Causes of Low Water Pressure" },
      {
        type: "list",
        items: [
          "A faulty or poorly set pressure regulator",
          "A partially closed shut-off valve",
          "Sediment or mineral buildup in pipes or fixtures",
          "A hidden leak",
          "Aging pipe material narrowing the effective diameter",
          "A water line problem affecting the whole house",
          "A supply problem on the water utility's side",
        ],
      },
      { type: "h2", text: "What to Check First" },
      {
        type: "list",
        items: [
          "Whether the problem is at one fixture or throughout the home",
          "Whether hot water, cold water, or both are affected",
          "Whether neighbors have the same problem",
          "Whether the main shut-off valve is fully open",
        ],
      },
      {
        type: "p",
        text: "If nearby homes have the same sudden pressure drop, contact your water provider and ask whether there's a supply interruption or maintenance work — a plumber can investigate if the problem appears limited to your property. These are basic checks only; the pressure regulator, valves, and supply piping are best left to a plumber to adjust.",
      },
      { type: "h2", text: "How a Pressure Problem Is Diagnosed" },
      {
        type: "p",
        text: "Diagnosis starts with where and when the pressure drops — which fixtures, hot or cold, sudden or gradual. From there the likely sources are narrowed down: the pressure regulator and shut-off valves, accessible piping, the water heater for hot-side problems, and the supply coming into the home. What's found determines whether the fix is an adjustment or a part replacement, or points toward a larger issue.",
      },
      { type: "h2", text: "Can Old Plumbing Cause Low Water Pressure?" },
      {
        type: "p",
        text: "It can. Corrosion and mineral deposits inside older pipes can narrow them and restrict flow. That doesn't mean every older home needs new piping — many pressure problems have simpler fixes, and an evaluation shows which applies. See Repiping if aging supply piping may be the cause.",
      },
      { type: "h2", text: "When Low Pressure Points to Another Problem" },
      {
        type: "p",
        text: "A hidden leak can divert water before it reaches your fixtures — see Leak Detection. Pressure loss throughout the whole house, especially with a wet spot in the yard, can point to the buried line — see Water Line Services.",
      },
      { type: "h2", text: "Is Low Water Pressure an Emergency?" },
      {
        type: "p",
        text: "Usually not — it's a problem worth scheduling. Sudden pressure loss alongside visible water, a wet ceiling, or a spreading leak is different; see Emergency Plumbing.",
      },
    ],
    faqs: [
      {
        q: "What causes low water pressure?",
        a: "A faulty pressure regulator, a partially closed valve, sediment buildup, a hidden leak, aging pipe material, a water line problem, or a supply issue on the utility's side.",
      },
      {
        q: "Who do I call for low water pressure?",
        a: "A plumber can investigate by checking fixtures, shut-off valves, the pressure regulator, supply piping, and the incoming water line. If nearby properties have the same problem, contact your water provider first.",
      },
      {
        q: "Why did my water pressure suddenly drop?",
        a: "A sudden drop is more likely tied to a specific event — a leak starting, a regulator failing, a valve being closed, or a supply issue.",
      },
      {
        q: "Why is the pressure low at only one faucet?",
        a: "That's usually localized — often a clogged aerator or showerhead, or a problem with that fixture's valve or supply line.",
      },
      {
        q: "Why is the pressure low only on the hot side?",
        a: "That points toward the water heater or its connections rather than the home's main supply. See Water Heater Repair.",
      },
      {
        q: "Is low water pressure a sign of a leak?",
        a: "It can be — a leak diverts water that would otherwise reach your fixtures. See Leak Detection if you suspect one.",
      },
      {
        q: "Can a pressure regulator fix low water pressure?",
        a: "If the regulator itself is the cause, adjusting or replacing it can resolve the issue.",
      },
      {
        q: "Does low water pressure mean I need to repipe?",
        a: "Not necessarily. Aging pipe can be a cause, but many pressure problems have simpler fixes. An evaluation shows which applies.",
      },
    ],
    relatedServiceSlugs: [
      "leak-detection-tupelo-ms",
      "water-line-services-tupelo-ms",
      "repiping-tupelo-ms",
      "plumbing-repair-tupelo-ms",
    ],
    ctaLabel: "Dealing With Low or Inconsistent Water Pressure?",
  },

  // ---------- FIXTURES ----------
  {
    slug: "fixture-plumbing-tupelo-ms",
    cluster: "Fixtures",
    navLabel: "Fixture Plumbing",
    title: "Fixture Plumbing in Tupelo, MS",
    metaDescription:
      "Faucet, toilet, sink, or garbage disposal problem in Tupelo, MS? Fixture repair, installation, and replacement for homes and businesses.",
    h1: "Fixture Plumbing in Tupelo, MS",
    intro: "Repair and installation for faucets, toilets, sinks, and more.",
    body: [
      {
        type: "p",
        text: "Faucets, toilets, sinks, garbage disposals, showers, and bathtubs each fail or wear out in their own specific ways. Fixture plumbing covers repairing, replacing, or installing any of them.",
      },
      { type: "h2", text: "Faucets" },
      {
        type: "p",
        text: "A dripping or leaking faucet can result from a worn washer, cartridge, O-ring, valve component, connection, or another internal issue, depending on the fixture. A faucet that's outdated or damaged beyond repair is a replacement instead.",
      },
      { type: "h2", text: "Toilets" },
      {
        type: "p",
        text: "Running toilets, weak flushes, and leaks at the base can have different causes, including problems with the flapper, fill valve, flush components, or the toilet's seal.",
      },
      { type: "h2", text: "Sinks" },
      {
        type: "p",
        text: "Sink issues range from a slow drain at the fixture to a sink that's cracked, outdated, or being replaced.",
      },
      { type: "h2", text: "Garbage Disposals" },
      {
        type: "p",
        text: "A disposal that's jammed, humming without spinning, or leaking can have several causes, including an obstruction, a motor or component problem, or a failed seal.",
      },
      { type: "h2", text: "Showers and Bathtubs" },
      {
        type: "p",
        text: "Leaking showerheads, faulty diverter valves, and worn tub/shower faucets are common repairs, along with fixture replacement as part of a remodel.",
      },
      { type: "h2", text: "Fixture Installation and Replacement" },
      {
        type: "p",
        text: "Fixture installation covers putting in a new faucet, toilet, sink, garbage disposal, or shower/tub fixture — whether replacing something old or adding a new one as part of a renovation. The replacement fixture needs to be compatible with the existing plumbing connections, configuration, and available space, which is confirmed as part of the installation.",
      },
      { type: "h2", text: "Repair or Replace?" },
      {
        type: "p",
        text: "A specific worn part on an otherwise sound fixture is usually a repair. Multiple issues, repeated failures, visible cracking or corrosion, a fixture that's no longer functioning properly, or simply wanting to update an older fixture as part of a renovation or design change all point toward replacement instead.",
      },
      { type: "h2", text: "A Note on Efficiency When Replacing" },
      {
        type: "p",
        text: "When replacing a fixture, WaterSense-labeled faucets, showerheads, and toilets are worth considering for their water-efficiency benefits while maintaining performance standards established by the EPA program.",
      },
    ],
    faqs: [
      {
        q: "Should a fixture be repaired or replaced?",
        a: "A specific worn part on an otherwise sound fixture is usually a repair; multiple issues, repeated failures, or visible damage points toward replacement.",
      },
      {
        q: "What plumbing fixtures can you repair or replace?",
        a: "Faucets, toilets, sinks, garbage disposals, and shower or tub fixtures.",
      },
      {
        q: "Should I repair or replace my faucet?",
        a: "A single worn part — a washer, cartridge, or O-ring — is usually repairable. A faucet that's outdated, damaged, or failed in multiple ways is better replaced.",
      },
      {
        q: "Can you install fixtures during a bathroom remodel?",
        a: "Yes — fixture installation is a normal part of a kitchen or bathroom remodel, coordinated with the rest of the renovation.",
      },
      {
        q: "Can you replace an existing toilet or sink?",
        a: "Yes — replacement fixtures are confirmed for compatibility with the existing plumbing connections and space before installation.",
      },
      {
        q: "What should I consider when choosing a replacement fixture?",
        a: "Compatibility with existing plumbing connections and space, along with water efficiency — WaterSense-labeled fixtures are worth considering for that.",
      },
      {
        q: "Can a plumbing fixture problem actually be a drain problem?",
        a: "Yes — a slow drain at a sink, tub, or shower can look like a fixture issue but actually be a clog. See Drain Cleaning if that's the case.",
      },
      {
        q: "Are new fixtures more water-efficient?",
        a: "Often, yes — WaterSense-labeled fixtures use less water while maintaining normal performance, worth factoring in when replacement is already on the table.",
      },
    ],
    relatedServiceSlugs: [
      "drain-cleaning-tupelo-ms",
      "new-construction-remodeling-plumbing-tupelo-ms",
      "plumbing-repair-tupelo-ms",
    ],
    ctaLabel: "Have a Fixture That Needs Repair or Replacement?",
  },
  // ---------- SPECIALIZED ----------
  {
    slug: "gas-line-services-tupelo-ms",
    cluster: "Specialized",
    navLabel: "Gas Line Services",
    title: "Gas Line Services in Tupelo, MS",
    metaDescription:
      "Gas line installation, repair, and appliance connections in Tupelo, MS — plus clear safety guidance if you suspect a gas leak.",
    h1: "Gas Line Services in Tupelo, MS",
    intro:
      "Gas line installation and repair — with clear safety guidance for suspected leaks.",
    body: [
      {
        type: "p",
        text: "Gas line work covers everything from installing a new line for a gas appliance to repairing an existing one — most of which is routine, planned work. A suspected gas leak is different, and it's important to be clear about that distinction upfront.",
      },
      { type: "h2", text: "If You Smell Gas Right Now" },
      {
        type: "list",
        items: [
          "Leave the property immediately — don't operate switches, appliances, or anything that could spark",
          "Call your gas utility's emergency line or 911 from outside the home",
          "Do not return until it's confirmed safe",
        ],
      },
      { type: "h2", text: "Gas Line Services" },
      {
        type: "list",
        items: [
          "New gas line installation for a range, dryer, water heater, or outdoor feature",
          "Gas line extensions for a new appliance or addition",
          "Gas line repair for a damaged, corroded, or improperly installed line",
          "Gas appliance connections",
        ],
      },
      { type: "h2", text: "Signs a Gas Line May Need Attention" },
      {
        type: "p",
        text: "Visible corrosion or damage to accessible piping, concerns about an appliance's connection, a suspicion of damaged piping after work elsewhere in the home, or needing to evaluate existing piping after a remodel or appliance relocation are all reasons to have a gas line looked at. If there's ever an actual smell of gas, treat that as the emergency above rather than something to evaluate casually — don't inspect or attempt to manipulate gas piping yourself.",
      },
      { type: "h2", text: "Gas Line Installation and Extension" },
      {
        type: "p",
        text: "Installation and extension work covers adding new gas piping — for a new appliance, an addition to the home, or an outdoor feature like a grill or fire pit — or extending existing piping to reach a new location. This is planned work, coordinated around what's being added and where it needs to connect.",
      },
      { type: "h2", text: "Gas Line Repair" },
      {
        type: "p",
        text: "Repair addresses an existing gas line that's damaged, corroded, or was improperly installed. Unlike installation, repair starts with evaluating what's actually wrong with the existing piping before determining the right fix.",
      },
      { type: "h2", text: "Gas Appliance Connections" },
      {
        type: "p",
        text: "Connecting a range, dryer, water heater, or other gas appliance to the existing gas line is routine work, whether it's a new appliance or replacing an existing one.",
      },
      { type: "h2", text: "How Gas Line Service Works" },
      {
        type: "list",
        items: [
          "Understand the appliance, project, or reported problem",
          "Evaluate accessible gas piping and connections",
          "Determine whether installation, extension, repair, or replacement is appropriate",
          "Complete the required gas line work",
          "Test the completed work as appropriate",
        ],
      },
      {
        type: "h2",
        text: "Gas Line Work During Remodeling or Appliance Changes",
      },
      {
        type: "p",
        text: "Adding a gas appliance, relocating one, or changing a kitchen or outdoor layout during a remodel often means the existing gas piping needs to be extended, rerouted, or evaluated for the new configuration. See New Construction & Remodeling for how gas line work coordinates with a broader renovation project.",
      },
      { type: "h2", text: "Gas Utility vs. Plumber" },
      {
        type: "p",
        text: "Gas utility responsibility typically includes the meter and utility-side service equipment, while a plumber may handle gas piping on the customer side of the meter. Exact responsibility can vary by utility and location.",
      },
    ],
    faqs: [
      {
        q: "What should I do if I smell gas?",
        a: "Leave the property immediately, avoid anything that could create a spark, and call your gas utility's emergency line or 911 from outside.",
      },
      {
        q: "Can a gas line be extended for a new appliance?",
        a: "Yes — extending an existing line to reach a new appliance or addition is a common, routine gas line service.",
      },
      {
        q: "What's the difference between gas line installation and repair?",
        a: "Installation adds new piping for an appliance or project. Repair addresses an existing line that's damaged, corroded, or was improperly installed.",
      },
      {
        q: "What gas line work does a plumber handle versus the gas utility?",
        a: "The utility typically handles the meter and utility-side equipment, while a plumber may handle gas piping on the customer side — exact responsibility can vary by utility and location.",
      },
      {
        q: "Can gas line work be done during a kitchen or outdoor remodel?",
        a: "Yes — relocating or extending gas piping for a new layout or appliance is a normal part of remodeling work.",
      },
      {
        q: "How do I know if my gas line needs repair?",
        a: "Visible corrosion or damage to accessible piping, concerns about an appliance connection, or changes to the gas piping after other work in the home may be reasons to have the system professionally evaluated. If you smell gas, leave the property and follow the emergency steps above rather than inspecting or manipulating the piping yourself.",
      },
      {
        q: "Can a gas appliance be connected to an existing line?",
        a: "Yes — connecting a new or replacement gas appliance to existing gas piping is routine work.",
      },
      {
        q: "Is it safe to try to find a gas leak myself?",
        a: "No — if you smell gas, leave the property and call your gas utility's emergency line or 911 rather than trying to locate or address it yourself.",
      },
    ],
    relatedServiceSlugs: [
      "new-construction-remodeling-plumbing-tupelo-ms",
      "plumbing-repair-tupelo-ms",
      "emergency-plumbing-tupelo-ms",
    ],
    ctaLabel: "Need Gas Line Installation or Repair?",
  },
  {
    slug: "backflow-prevention-tupelo-ms",
    cluster: "Specialized",
    navLabel: "Backflow Prevention",
    title: "Backflow Prevention in Tupelo, MS",
    metaDescription:
      "Backflow preventer testing and repair in Tupelo, MS — for compliance requirements or a malfunctioning device.",
    h1: "Backflow Prevention in Tupelo, MS",
    intro: "Backflow preventer testing and repair for homes and businesses.",
    body: [
      {
        type: "p",
        text: "A backflow preventer keeps used or dirty water from flowing back into the clean water supply. You may need one where a water line connects to a system that holds chemicals or other hazards. In Mississippi, state law decides which connections need a device and which devices need a yearly test.",
      },
      { type: "h2", text: "Who Needs a Backflow Test in Mississippi?" },
      {
        type: "p",
        text: "The law looks at how dangerous the connection is. Devices on high hazard connections must be tested at least once a year. Several common systems are exempt when they were professionally installed on a public water system:",
      },
      {
        type: "list",
        items: [
          "Lawn sprinklers that do not inject or store lawn chemicals and are not connected to wastewater",
          "Fire sprinklers that hold only water, or a dry pipe, with no chemicals",
          "Swimming pools",
        ],
      },
      {
        type: "p",
        text: "Sprinklers that inject or store lawn chemicals count as high hazard and are not exempt. If you have a letter from your water supplier, have it with you when you call.",
      },
      {
        type: "citation",
        text: "The exemptions and the yearly test are set out in",
        url: "https://codes.findlaw.com/ms/title-41-public-health/ms-code-sect-41-26-14/",
        source: "Mississippi Code § 41-26-14",
      },
      { type: "h2", text: "Who Can Do the Test?" },
      {
        type: "p",
        text: "State law says the test must be done by a certified tester. Before you book, ask for the tester's name and proof of certification. Ask for a copy of the result too, because your water supplier may want it.",
      },
      { type: "h2", text: "What Happens if the Device Fails?" },
      {
        type: "p",
        text: "A failed test does not always mean a new device. Often a worn part can be repaired. The law sets a time limit: 30 days from the first test for a high hazard device, and 90 days from the failure for a low hazard one. A repaired high hazard device must be tested again.",
      },
      { type: "h2", text: "Signs a Backflow Preventer Needs Attention" },
      {
        type: "list",
        items: [
          "Water leaks or sprays from the device",
          "The device was damaged in a freeze",
          "Parts are rusted or broken",
          "It failed its last test, or you cannot find any test record",
        ],
      },
      {
        type: "p",
        text: "If your water suddenly looks or tastes different, call your water supplier first. That can have many causes.",
      },
      { type: "h2", text: "Common Types of Backflow Preventer" },
      {
        type: "list",
        items: [
          "RPZ (reduced pressure zone): used where the hazard is higher",
          "DCVA (double check valve): used on some lower hazard connections",
          "PVB (pressure vacuum breaker): often seen on sprinkler systems",
        ],
      },
      {
        type: "p",
        text: "The right type depends on the connection and the rules that apply to it. Do not swap one type for another without checking.",
      },
      {
        type: "citation",
        text: "To learn why these connections matter, read",
        url: "https://www.epa.gov/system/files/documents/2021-12/ds-toolbox-fact-sheets_ccc.pdf",
        source: "EPA's cross-connection control fact sheet",
      },
    ],
    faqs: [
      {
        q: "What is backflow, and why does it matter?",
        a: "Backflow is water moving the wrong way, from a building or sprinkler system back into the clean supply. It can carry chemicals or germs with it.",
      },
      {
        q: "Does my lawn sprinkler system need a backflow preventer in Mississippi?",
        a: "Usually not under state law, if it was professionally installed on a public water system and does not use lawn chemicals or wastewater. Systems that inject or store lawn chemicals do need one. Ask your water supplier if you are not sure.",
      },
      {
        q: "How often does a backflow preventer need to be tested?",
        a: "At least once a year for a high hazard device in Mississippi. For other devices, ask your water supplier what applies.",
      },
      {
        q: "Who can test a backflow preventer?",
        a: "A certified tester. Mississippi law requires it, so ask for proof before the visit.",
      },
      {
        q: "Can a backflow preventer that fails its test be repaired?",
        a: "Often, yes. It depends on which part failed and the condition of the device. A repaired high hazard device must be tested again.",
      },
      {
        q: "Does every home need a backflow preventer?",
        a: "No. It depends on what is connected to the water line and how much risk it brings.",
      },
      {
        q: "Can my water be shut off if I skip a required test?",
        a: "Yes. State law lets the public water supplier stop service until a required device is installed or tested.",
      },
    ],
    relatedServiceSlugs: [
      "commercial-plumbing-tupelo-ms",
      "water-filtration-tupelo-ms",
    ],
    ctaLabel: "Need Backflow Testing or Repair?",
  },
  {
    slug: "water-filtration-tupelo-ms",
    cluster: "Specialized",
    navLabel: "Water Filtration",
    title: "Water Filtration in Tupelo, MS",
    metaDescription:
      "Water tastes or smells off, or feels hard in Tupelo, MS? Whole-house filtration and treatment system installation, repair, and maintenance.",
    h1: "Water Filtration in Tupelo, MS",
    intro: "Water treatment and filtration installation and repair.",
    body: [
      {
        type: "p",
        text: "The right water filter depends on what is in your water, so test before you buy. A carbon filter can help with some tastes and smells, a sediment filter catches grit, and a softener treats hard water. A free basic water test is available, so ask for one when you call.",
      },
      { type: "h2", text: "Which Treatment Fits Which Problem?" },
      {
        type: "list",
        items: [
          "Bad taste or smell: a carbon filter may help, once you know the cause",
          "Grit or cloudy water: a sediment filter",
          "White crust on taps, or soap that will not lather: a water softener",
          "A certain chemical or germ: a lab test first, then a system made to remove it",
        ],
      },
      {
        type: "p",
        text: "No single system fixes everything. Some homes need more than one.",
      },
      { type: "h2", text: "Why Test the Water First?" },
      {
        type: "p",
        text: "Two homes can have the same smell for different reasons. One may have a worn water heater, and the other a supply problem. A test keeps you from paying for a filter that does not solve it. The free test is a basic one, so checking for a certain contaminant may need a certified lab.",
      },
      {
        type: "p",
        text: "On city water, start with your supplier's yearly report. Our guide shows you [how to read your water quality report](/blog/how-to-read-your-water-quality-report).",
      },
      { type: "h2", text: "Whole-House Filter or a Filter at One Tap?" },
      {
        type: "p",
        text: "A whole-house system treats all the water that comes in. A tap filter treats one place, such as the kitchen sink. If the problem is only in your drinking water, a tap filter may be enough. If it affects showers and laundry too, look at the whole house.",
      },
      { type: "h2", text: "Water Softener or Water Filter?" },
      {
        type: "p",
        text: "They do different jobs. A softener removes the minerals that make water hard. A filter deals with taste, smell, grit, or certain contaminants.",
      },
      { type: "h2", text: "What Does Installation Involve?" },
      {
        type: "p",
        text: "The plumber checks where the system will go, how it joins your pipes, and how you will reach it to change filters. Ask what the filters cost and how often they need changing. That is part of the real price.",
      },
      { type: "h2", text: "Water Filter Repair and Upkeep" },
      {
        type: "p",
        text: "A clogged filter is a common reason for weak flow. Leaks around the housing and a return of the old taste are other signs. Follow the maker's schedule for new filters, because an old one can stop working without any clear sign.",
      },
      { type: "h2", text: "Do You Have a Private Well?" },
      {
        type: "p",
        text: "No water company tests a private well for you, so testing is up to the owner. Have the water tested by a certified lab before you choose treatment. A filter does not always make unsafe well water safe to drink.",
      },
      {
        type: "citation",
        text: "For advice on wells and testing, see",
        url: "https://www.epa.gov/privatewells/protect-your-homes-water",
        source: "EPA's guide to protecting your home's water",
      },
    ],
    faqs: [
      {
        q: "Why does my water taste or smell bad?",
        a: "It can come from the supply, your pipes, or your water heater. Check whether it is in the hot water, the cold water, or both. Then have the water tested before you buy a filter.",
      },
      {
        q: "What's the difference between a water softener and a water filter?",
        a: "A softener treats hard water. A filter treats taste, smell, grit, or certain contaminants.",
      },
      {
        q: "Do I need whole-house filtration or just a filter at the tap?",
        a: "A tap filter may be enough if you only want better drinking water. Choose a whole-house system if the problem affects every tap.",
      },
      {
        q: "Is water treatment different for well water?",
        a: "Yes. A private well is not tested by a water company, so it needs its own lab test. That result decides the treatment.",
      },
      {
        q: "Can a water filter fix hard water?",
        a: "Not a standard one. Hard water is usually treated with a softener.",
      },
      {
        q: "Is the water test really free?",
        a: "Yes, the basic test is free. A lab test for a certain contaminant is separate and may have a cost.",
      },
      {
        q: "How often do water filters need to be replaced?",
        a: "It depends on the filter, your water, and how much you use. Follow the maker's schedule.",
      },
    ],
    relatedServiceSlugs: ["repiping-tupelo-ms", "plumbing-repair-tupelo-ms"],
    ctaLabel: "Dealing With Water Quality Issues?",
  },
  {
    slug: "sump-pump-tupelo-ms",
    cluster: "Specialized",
    navLabel: "Sump Pump",
    title: "Sump Pump Installation & Repair",
    metaDescription:
      "Basement or crawl space water problems in Tupelo, MS? Sump pump installation, repair, and battery backup options.",
    h1: "Sump Pump Installation & Repair in Tupelo, MS",
    intro:
      "Keeping basements and crawl spaces dry, including battery backup options.",
    body: [
      {
        type: "p",
        text: "A sump pump moves water away from a basement or crawl space before it accumulates into standing water or damage.",
      },
      { type: "h2", text: "When You May Need a Sump Pump" },
      {
        type: "p",
        text: "Recurring water in a basement or crawl space, water accumulating in an existing sump pit, a high water table, previous water intrusion, or drainage conditions that direct groundwater toward the foundation are all reasons a sump pump may be worth considering. Not every home with one of these conditions automatically needs a pump — whether one makes sense depends on the specific property and situation.",
      },
      { type: "h2", text: "Sump Pump Installation" },
      {
        type: "p",
        text: "Installation involves considering whether a suitable sump pit already exists, the right pump capacity for the application, how the discharge line will be routed, available power at the location, whether a battery backup is needed, and how the system will be accessed for future maintenance. These factors are confirmed as part of the installation rather than assumed in advance.",
      },
      { type: "h2", text: "Why a Sump Pump Stops Working" },
      {
        type: "list",
        items: [
          "Power loss — a sump pump can't run without electricity",
          "A stuck or failed float switch",
          "A worn-out motor",
          "A clogged or frozen discharge line",
        ],
      },
      { type: "h2", text: "Sump Pump Repair" },
      {
        type: "p",
        text: "Troubleshooting a sump pump that's stopped working or isn't performing as expected can involve checking the power supply, the float switch, the pump motor, the discharge line, and the check valve or other components where applicable. The goal is distinguishing a repairable component issue from a pump that's reached the end of its usable life.",
      },
      { type: "h2", text: "When Replacement May Make More Sense" },
      {
        type: "p",
        text: "A sump pump may need replacement when the motor or pump assembly has failed, the unit has become repeatedly unreliable, or the existing pump is no longer appropriate for the application's needs. A single failure doesn't automatically mean the entire system needs replacement — that depends on what's actually found during repair.",
      },
      { type: "h2", text: "Battery Backup Sump Pumps" },
      {
        type: "p",
        text: "A primary sump pump handles normal pumping, typically running on household power. A battery backup provides pumping capability when the primary pump can't operate because of a power outage or certain primary-pump failures, depending on the system. Storms can increase the need for sump pump operation while power outages can prevent a primary electric pump from running, which is why battery backup can be valuable — though backup runtime varies by system and isn't unlimited.",
      },
      { type: "h2", text: "What Happens During Sump Pump Service" },
      {
        type: "p",
        text: "Service starts with understanding the symptom — a pump that's stopped running, isn't keeping up, or a system that needs to be installed from scratch. From there, the relevant components are checked, the cause is identified, and the appropriate repair, part replacement, or new installation is carried out.",
      },
      {
        type: "p",
        text: "Emergency plumbing service, including sump pump failures during a storm, is available 24/7.",
      },
    ],
    faqs: [
      {
        q: "What does a sump pump do?",
        a: "It moves water away from a basement or crawl space before it accumulates into standing water or damage.",
      },
      {
        q: "Why did my sump pump stop working?",
        a: "Common causes include power loss, a stuck float switch, a worn motor, or a clogged discharge line.",
      },
      {
        q: "When does a home need a sump pump?",
        a: "Recurring basement or crawl space water, a high water table, previous water intrusion, or drainage that directs groundwater toward the foundation are the clearest indicators — whether one's actually needed depends on the specific property.",
      },
      {
        q: "What is a battery backup sump pump, and do I need one?",
        a: "It keeps a sump pump running during a power outage, when the primary pump otherwise couldn't operate. Whether one makes sense depends on how reliant the home is on sump pump operation during storms.",
      },
      {
        q: "Should I repair or replace my sump pump?",
        a: "A component-level issue — the float switch, motor, or discharge line — is often repairable. A pump that's failed repeatedly or is no longer right for the application may be a better candidate for replacement.",
      },
      {
        q: "How urgent is sump pump repair during a storm?",
        a: "A failed pump during active water intrusion is a genuinely urgent situation.",
      },
      {
        q: "Can a sump pump protect against all basement flooding?",
        a: "A sump pump can help manage groundwater entering a sump pit, but it isn't designed to prevent every possible source of basement or crawl space water intrusion.",
      },
    ],
    relatedServiceSlugs: [
      "emergency-plumbing-tupelo-ms",
      "plumbing-repair-tupelo-ms",
    ],
    ctaLabel: "Dealing With a Failed Sump Pump or Basement Water?",
  },
];
