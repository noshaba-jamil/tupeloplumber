import { LocationPage } from "@/lib/types";

// Each town page covers one different, practical topic. Do not copy a section from one town to another:
// near-identical town pages compete with each other. Town facts need a source (cited on the page where quoted).
// Distances are approximate road miles from downtown Tupelo.
export const locations: LocationPage[] = [
  {
    slug: "plumber-saltillo-ms",
    tier: 1,
    name: "Saltillo",
    title: "Plumber in Saltillo, MS | Tupelo Plumber",
    h1: "Plumber in Saltillo, MS",
    metaDescription:
      "Need a plumber in Saltillo, MS? Help with slow drains, backups, water heaters and leaks, about 9 miles north of Tupelo. Same-day & emergency service.",
    distanceNote: "Saltillo is in Lee County, about 9 miles north of downtown Tupelo by road along the US-45 corridor.",
    reasoning:
      "Tupelo Plumber connects Saltillo homes and businesses with local plumbers for drain problems, water heaters, leaks, and fixture repairs. Same-day appointments are available for routine repairs, and emergency plumbing is available 24/7.",
    neighborSlugs: ["plumber-guntown-ms", "plumber-mantachie-ms", "plumber-belden-ms"],
    featuredServiceSlugs: [
      "emergency-plumbing-tupelo-ms",
      "drain-cleaning-tupelo-ms",
      "water-heater-repair-tupelo-ms",
      "sewer-line-repair-tupelo-ms",
      "fixture-plumbing-tupelo-ms",
      "leak-detection-tupelo-ms",
    ],
    localBody: [
      { type: "h2", text: "Slow Drain in Saltillo? Check Whether It's One or All of Them" },
      {
        type: "p",
        text: "Before you call, run water at a sink, a tub, and a toilet in different parts of the house. What happens tells a plumber where to start.",
      },
      {
        type: "list",
        items: [
          "Only one fixture is slow: the clog is usually close to that fixture, and [drain cleaning](/drain-cleaning-tupelo-ms) at that spot is the usual first step.",
          "The toilet bubbles when the sink or washer drains: air is trapped behind a blockage that more than one fixture shares.",
          "Water rises in the tub or shower when you flush: the main line is the likely problem. Stop using water, because everything you send down has nowhere to go.",
        ],
      },
      {
        type: "p",
        text: "Also say whether the house is on city sewer or a septic tank. The two can show the same symptoms inside the house but need different work outside it. If the line keeps clogging after it has been cleared, a [sewer camera inspection](/sewer-camera-inspection-tupelo-ms) can show why.",
      },
      { type: "h2", text: "Many Saltillo Homes Are Reaching Replacement Age for Water Heaters" },
      {
        type: "p",
        text: "About half of the homes in Saltillo were built in 2000 or later. A house from the early 2000s that still has its first tank water heater has a very old one. Check the date on the label before paying for a repair, and see [how to tell how old your water heater is](/blog/how-to-tell-how-old-your-water-heater-is). If the tank itself is leaking, it needs replacing rather than repairing.",
      },
      {
        type: "citation",
        text: "Home ages are survey estimates for homes inside the town limits, from the US Census Bureau's 2020–2024 American Community Survey:",
        url: "https://censusreporter.org/profiles/16000US2864840-saltillo-ms/",
        source: "Saltillo profile at Census Reporter",
      },
      { type: "h2", text: "Who Supplies Your Water?" },
      {
        type: "p",
        text: "Saltillo's own water system uses three wells and also buys water from the regional supplier. Homes outside town may be served by a different water association. If your pressure drops, look at the name on your water bill and ask that supplier about work in the area first. If neighbors have normal pressure, the cause is probably on your side of the meter.",
      },
      {
        type: "citation",
        text: "Water source:",
        url: "http://www.saltilloms.org/wp-content/uploads/2025/05/24CCR.pdf",
        source: "Saltillo Water Works 2024 water quality report",
      },
    ],
    faqs: [
      {
        q: "Why does my toilet bubble when the washing machine drains?",
        a: "The two share a drain line, and something is slowing that line down. Air pushes back up through the toilet as the water tries to get past. Hold off on laundry and have the shared line checked before it backs up.",
      },
      {
        q: "Is it worth repairing a 20-year-old water heater?",
        a: "Usually not if the tank is leaking. A small part, such as a thermostat or heating element, can sometimes be replaced, but at that age it makes sense to compare the repair with the cost of a new unit.",
      },
      {
        q: "Should I tell the plumber if my Saltillo home has a septic tank?",
        a: "Yes. Mention it when you call, along with when the tank was last pumped if you know. It helps the plumber decide whether the trouble is in the house plumbing or beyond it.",
      },
      {
        q: "Can I get an emergency plumber in Saltillo at night?",
        a: "Yes. Emergency calls are taken 24/7, including weekends and holidays. If water is escaping, close the main shutoff valve first, then call.",
      },
      {
        q: "Do you help businesses in Saltillo?",
        a: "Yes. Commercial plumbing is available, and visits can be planned around your opening hours where needed.",
      },
    ],
  },
  {
    slug: "plumber-verona-ms",
    tier: 1,
    name: "Verona",
    title: "Plumber in Verona, MS | Tupelo Plumber",
    h1: "Plumber in Verona, MS",
    metaDescription:
      "Plumber in Verona, MS for homeowners, landlords and renters: water line leaks, repiping, drains and water heaters. Same-day & emergency service available.",
    distanceNote: "Verona is in Lee County, just south of Tupelo and about 6 miles from downtown by road.",
    reasoning:
      "Verona is one of the closest towns to Tupelo. Tupelo Plumber connects homeowners, landlords, tenants, and small businesses here with local plumbers. Same-day appointments are available for routine repairs, and emergency plumbing is available 24/7.",
    neighborSlugs: ["plumber-shannon-ms", "plumber-plantersville-ms", "plumber-nettleton-ms"],
    featuredServiceSlugs: [
      "emergency-plumbing-tupelo-ms",
      "water-line-services-tupelo-ms",
      "repiping-tupelo-ms",
      "plumbing-repair-tupelo-ms",
      "drain-cleaning-tupelo-ms",
      "commercial-plumbing-tupelo-ms",
    ],
    localBody: [
      { type: "h2", text: "Renting in Verona? Who Should Call the Plumber" },
      {
        type: "p",
        text: "Most occupied homes in Verona are rented, so the person who finds the leak is often not the person who approves the repair. Sorting that out early saves time.",
      },
      {
        type: "list",
        items: [
          "Tenants: tell your landlord or property manager as soon as you see the problem, in writing if you can, and send a photo. Check your lease or ask before booking work you expect them to pay for.",
          "Water is escaping right now: shut off the water first, then contact both your landlord and a plumber.",
          "Landlords: give the plumber the tenant's phone number, say who will unlock the door, and say who approves the cost.",
          "Shared buildings: mention whether other units have the same problem. That can point to a shared line.",
        ],
      },
      {
        type: "citation",
        text: "Owner and renter figures are survey estimates from the US Census Bureau's 2020–2024 American Community Survey:",
        url: "https://censusreporter.org/profiles/16000US2876560-verona-ms/",
        source: "Verona profile at Census Reporter",
      },
      { type: "h2", text: "Signs of a Water Line Leak in Verona" },
      {
        type: "p",
        text: "The water line runs underground from the meter to the house, so a leak can go unseen for a while. Look for these signs:",
      },
      {
        type: "list",
        items: [
          "A soft or wet strip of yard between the meter and the house, even in dry weather",
          "A water bill that jumps without a change in use",
          "Weaker flow at every tap, not just one",
          "Muddy or cloudy water that was not there before",
        ],
      },
      {
        type: "p",
        text: "If you see any of these, ask about [water line repair](/water-line-services-tupelo-ms). One damaged spot can often be repaired. A line that has leaked several times may be better replaced.",
      },
      { type: "h2", text: "Older Pipes: Repair One Leak or Repipe?" },
      {
        type: "p",
        text: "The age of a house does not prove what pipe is inside it, because many homes have been partly updated. Start by [identifying your pipes](/blog/how-to-identify-your-homes-pipes). Rusty water, repeated leaks in different places, and falling pressure together are good reasons to ask about [repiping](/repiping-tupelo-ms).",
      },
    ],
    faqs: [
      {
        q: "Can a tenant request a plumber in Verona?",
        a: "Yes, anyone can call and describe the problem. If the landlord is expected to pay, get their approval before work starts so there is no dispute later.",
      },
      {
        q: "Can one plumber look at several rental units in one visit?",
        a: "Ask when you call. Give the number of units, the address of each, and the problem in each one, so enough time can be planned.",
      },
      {
        q: "My house in Verona is older. Should I worry about galvanized pipes?",
        a: "Not automatically. Some older homes still have galvanized steel, and others have been repiped. Low pressure, rusty water, or repeated leaks are reasons to have the pipes checked.",
      },
      {
        q: "Do you handle plumbing for small businesses in Verona?",
        a: "Yes. Commercial plumbing is available for shops, offices, and other small businesses, with visits planned around business hours where needed.",
      },
      {
        q: "What should I do about a leak in Verona after hours?",
        a: "Close the main shutoff valve, move belongings out of the water, and call. Emergency plumbing is available at any hour.",
      },
    ],
  },
  {
    slug: "plumber-shannon-ms",
    tier: 1,
    name: "Shannon",
    title: "Plumber in Shannon, MS | Tupelo Plumber",
    h1: "Plumber in Shannon, MS",
    metaDescription:
      "Plumber in Shannon, MS 38868 for hidden leaks, water lines, low pressure and wells, about 11 miles south of Tupelo. Same-day & emergency service available.",
    distanceNote: "Shannon is in southern Lee County, about 11 miles south of downtown Tupelo along the US-45 corridor.",
    reasoning:
      "Tupelo Plumber connects Shannon homes and businesses with local plumbers for water line repair, leak detection, drain cleaning, water heaters, and water filtration. Same-day appointments are available for routine repairs, and emergency plumbing is available 24/7.",
    neighborSlugs: ["plumber-verona-ms", "plumber-nettleton-ms", "plumber-okolona-ms"],
    featuredServiceSlugs: [
      "emergency-plumbing-tupelo-ms",
      "leak-detection-tupelo-ms",
      "water-line-services-tupelo-ms",
      "water-pressure-tupelo-ms",
      "water-filtration-tupelo-ms",
      "drain-cleaning-tupelo-ms",
    ],
    localBody: [
      { type: "h2", text: "A Simple Meter Test for a Hidden Leak" },
      {
        type: "p",
        text: "If your Shannon water bill has jumped and you cannot see a leak, your water meter can help you find out where the water is going.",
      },
      {
        type: "list",
        items: [
          "Turn off every tap, the washing machine, the ice maker, and any outdoor water.",
          "Open the meter box and watch the small leak indicator for two minutes. If it moves, water is still flowing somewhere.",
          "Close the main shutoff at the house and look again.",
          "If the meter stops, the leak is probably inside the house. If it keeps moving, it is probably in the line between the meter and the house.",
        ],
      },
      {
        type: "p",
        text: "Tell the plumber the result. It decides whether the visit starts with indoor [leak detection](/leak-detection-tupelo-ms) or with the underground [water line](/water-line-services-tupelo-ms). There is a longer version in our guide to [checking for a hidden water leak](/blog/how-to-check-for-a-hidden-water-leak).",
      },
      { type: "h2", text: "On a Private Well? Check These First" },
      {
        type: "p",
        text: "Some properties outside the center of Shannon may use a well instead of public water. A house on a well has no utility meter to test, and a pressure problem can start at the pump or pressure tank rather than in the pipes.",
      },
      {
        type: "list",
        items: [
          "See whether the breaker for the well pump has tripped.",
          "Read the pressure gauge near the tank, if there is one.",
          "Listen for a pump that switches on and off every few seconds.",
          "Tell the plumber you are on a well when you book, so the right person and parts can be sent.",
        ],
      },
      {
        type: "p",
        text: "For taste, smell, or staining, test the water before you buy equipment. The result shows which type of [water filtration](/water-filtration-tupelo-ms) would help, if any.",
      },
    ],
    faqs: [
      {
        q: "My water meter moves with everything turned off. What does that mean?",
        a: "Water is leaving the system somewhere. A running toilet is a common cause, so check those first. If the toilets are fine, close the house shutoff and watch the meter again to see which side of the valve the leak is on.",
      },
      {
        q: "Do you serve homes outside Shannon's town limits?",
        a: "Yes. The 38868 mailing area reaches past the center of town. Give your road name when you call so coverage and timing can be confirmed.",
      },
      {
        q: "Does it matter whether my Shannon home has a well or public water?",
        a: "Yes, for pressure and water quality problems. A well has its own pump and tank that may need checking, while public water problems may involve the supplier.",
      },
      {
        q: "Who repairs an underground water line in Shannon?",
        a: "It depends on where the leak is. The water supplier normally looks after its main and meter, and the property owner looks after the line from the meter to the house. A plumber can repair the owner's side.",
      },
      {
        q: "Is emergency plumbing available in Shannon?",
        a: "Yes, 24/7. For a burst pipe, shut off the main valve before you call. On a well, switch off the pump as well.",
      },
    ],
  },
  {
    slug: "plumber-mooreville-ms",
    tier: 1,
    name: "Mooreville",
    title: "Plumber in Mooreville, MS | Tupelo Plumber",
    h1: "Plumber in Mooreville, MS",
    metaDescription:
      "Plumber in Mooreville, MS 38857 for county-road homes and businesses: leaks, drains, water heaters and pressure. Same-day & emergency service available.",
    distanceNote: "Mooreville is an unincorporated community in eastern Lee County, about 7 miles east of Tupelo on Highway 178.",
    reasoning:
      "Tupelo Plumber connects people in and around Mooreville with local plumbers for repairs, drains, water heaters, and leaks. Same-day appointments are available for routine repairs, and emergency plumbing is available 24/7.",
    neighborSlugs: ["plumber-fulton-ms", "plumber-mantachie-ms", "plumber-plantersville-ms"],
    featuredServiceSlugs: [
      "emergency-plumbing-tupelo-ms",
      "plumbing-repair-tupelo-ms",
      "water-heater-repair-tupelo-ms",
      "drain-cleaning-tupelo-ms",
      "water-pressure-tupelo-ms",
      "water-filtration-tupelo-ms",
    ],
    localBody: [
      { type: "h2", text: "Four Things to Tell a Plumber About a Mooreville Property" },
      {
        type: "p",
        text: "Mooreville has its own ZIP code, 38857, but no town limits. Water and waste arrangements can change from one road to the next, so a few details at the start make a real difference.",
      },
      {
        type: "list",
        items: [
          "Your road and nearest crossroads. Say if the house sits back from the road, has a gate, or is hard to find in the dark.",
          "Where your water comes from. The Mooreville-Richmond Water Association runs public systems here, and some properties may have a well.",
          "Where your waste goes. Say if you have a septic tank and whether you know where its lid is.",
          "What fuel your water heater uses: electric, natural gas, or propane.",
        ],
      },
      {
        type: "citation",
        text: "Public water systems are listed in the",
        url: "https://echo.epa.gov/facilities/facility-search?mediaSelected=sdwa",
        source: "EPA public water system search",
      },
      { type: "h2", text: "Find Your Shutoffs Before You Need Them" },
      {
        type: "p",
        text: "On a larger lot, the meter can be a long walk from the house. Find the main shutoff now, clear the grass or soil away from the box, and check that everyone at home knows how to close it. If the valve will not turn, do not force it. Ask for it to be replaced during a [plumbing repair](/plumbing-repair-tupelo-ms) visit.",
      },
      {
        type: "p",
        text: "Pipes in crawl spaces, sheds, and outdoor taps freeze first in a cold spell. Our guide on [preventing frozen pipes](/blog/how-to-prevent-frozen-pipes) shows what to cover and when to let a tap drip.",
      },
    ],
    faqs: [
      {
        q: "Can I get a plumber in Mooreville even though it isn't a town?",
        a: "Yes. Coverage depends on your street or county road, not on town limits. Give the full address when you call.",
      },
      {
        q: "Do you serve the whole 38857 area?",
        a: "Service covers Mooreville and nearby properties, including homes on Highway 178 and the county roads off it. Your exact address is confirmed when you call.",
      },
      {
        q: "I have propane, not natural gas. Can my water heater still be repaired?",
        a: "Water heater repair is available, but say that it is a propane unit when you call because the parts differ. If you smell gas, leave the house first and call your gas supplier or 911 from outside.",
      },
      {
        q: "Do you repair furnaces in Mooreville?",
        a: "No. This is a plumbing service only. Water heaters are covered, but furnaces and air conditioning need a heating and cooling company.",
      },
      {
        q: "What if a pipe bursts in Mooreville overnight?",
        a: "Close the main shutoff and call. Emergency plumbing is available 24/7. Good directions to the house help more than anything else at night.",
      },
    ],
  },
  {
    slug: "plumber-guntown-ms",
    tier: 1,
    name: "Guntown",
    title: "Plumber in Guntown, MS | Tupelo Plumber",
    h1: "Plumber in Guntown, MS",
    metaDescription:
      "Plumber in Guntown, MS 38849. Is your 2000s home due for a new water heater, valves or supply hoses? Same-day repairs & emergency service available.",
    distanceNote: "Guntown is in northern Lee County, about 15 miles north of downtown Tupelo along the US-45 corridor, past Saltillo.",
    reasoning:
      "Tupelo Plumber connects Guntown homes with local plumbers for water heaters, fixtures, leaks, and drains. Same-day appointments are available for routine repairs, and emergency plumbing is available 24/7.",
    neighborSlugs: ["plumber-saltillo-ms", "plumber-baldwyn-ms"],
    featuredServiceSlugs: [
      "emergency-plumbing-tupelo-ms",
      "water-heater-installation-tupelo-ms",
      "water-heater-repair-tupelo-ms",
      "fixture-plumbing-tupelo-ms",
      "leak-detection-tupelo-ms",
      "drain-cleaning-tupelo-ms",
    ],
    localBody: [
      { type: "h2", text: "What Wears Out First in a 2000s Guntown Home" },
      {
        type: "p",
        text: "Guntown's housing is newer than most of the area, with more than half of its homes built in 2000 or later. The pipes in a home that age may be fine for years. The parts attached to them often are not.",
      },
      {
        type: "list",
        items: [
          "Water heater: many tanks last around 10 to 15 years. Rust near the base, popping sounds, or hot water that runs out sooner are warnings.",
          "Washing machine hoses: rubber hoses get brittle. Look for bulges and cracks, and ask about braided steel.",
          "Toilet parts: a worn flapper lets water run silently into the bowl. See [why your toilet keeps running](/blog/why-is-my-toilet-running).",
          "Shutoff valves under sinks: they seize when nobody uses them. Turn each one gently once a year.",
          "Faucet cartridges: a drip that returns after you tighten the handle usually means a worn cartridge.",
        ],
      },
      {
        type: "citation",
        text: "Home ages are survey estimates for homes inside the city limits, from the US Census Bureau's 2020–2024 American Community Survey:",
        url: "https://censusreporter.org/profiles/16000US2829940-guntown-ms/",
        source: "Guntown profile at Census Reporter",
      },
      { type: "h2", text: "Group Small Jobs into One Visit" },
      {
        type: "p",
        text: "Several parts of the same age tend to fail within a few years of each other. Walk through the house with a notepad, list every drip, slow drain, and stiff valve, and read out the whole list when you call. A plumber can then bring parts for several [fixture repairs](/fixture-plumbing-tupelo-ms) together. If the heater is on the list, ask about [water heater installation](/water-heater-installation-tupelo-ms) before it fails, while you still have time to choose.",
      },
    ],
    faqs: [
      {
        q: "When should I replace the water heater in a home built around 2005?",
        a: "If it is the original tank, plan for it now. It is past the usual lifespan, and replacing it on your schedule is easier than after it leaks.",
      },
      {
        q: "My Guntown mailing address is outside the city. Do you still come out?",
        a: "The 38849 ZIP code covers more than the city. Give your street address when you call and coverage can be confirmed.",
      },
      {
        q: "Why won't the valve under my sink turn?",
        a: "Valves that sit unused for years can seize. Do not force the handle, because it can snap or start leaking. A plumber can replace the valve with the water shut off at the main.",
      },
      {
        q: "Can I get same-day or emergency plumbing in Guntown?",
        a: "Yes. Same-day appointments are available for routine repairs, and emergencies are answered 24/7. Call rather than using the form if water is leaking now.",
      },
    ],
  },
  {
    slug: "plumber-baldwyn-ms",
    tier: 1,
    name: "Baldwyn",
    title: "Plumber in Baldwyn, MS | Tupelo Plumber",
    h1: "Plumber in Baldwyn, MS",
    metaDescription:
      "Plumber in Baldwyn, MS 38824 for homes and downtown businesses: restrooms, drains, leaks and water heaters. Same-day & emergency service available.",
    distanceNote: "Baldwyn sits on the Lee and Prentiss county line, about 19 miles north of downtown Tupelo.",
    reasoning:
      "Tupelo Plumber connects Baldwyn homes, shops, and offices with local plumbers on both sides of the county line. Same-day appointments are available for routine repairs, and emergency plumbing is available 24/7.",
    neighborSlugs: ["plumber-guntown-ms", "plumber-booneville-ms", "plumber-saltillo-ms"],
    featuredServiceSlugs: [
      "emergency-plumbing-tupelo-ms",
      "commercial-plumbing-tupelo-ms",
      "drain-cleaning-tupelo-ms",
      "plumbing-repair-tupelo-ms",
      "water-heater-repair-tupelo-ms",
      "backflow-prevention-tupelo-ms",
    ],
    localBody: [
      { type: "h2", text: "Plumbing Trouble at a Baldwyn Business" },
      {
        type: "p",
        text: "Baldwyn has a downtown of older commercial buildings and local shops. When the only restroom stops working, the goal is to limit the damage and get open again. Before the plumber arrives:",
      },
      {
        type: "list",
        items: [
          "Close the affected restroom or sink and put a sign on the door.",
          "Turn off the small valve behind the toilet or under the sink. If that does not stop the water, use the main shutoff for the building.",
          "Move stock and paper goods off the floor.",
          "Ask next door whether they have the same problem. Shared walls sometimes mean shared pipes.",
          "Find out who approves repairs, you or the building's owner, and have their number ready.",
        ],
      },
      {
        type: "p",
        text: "Work can be planned before opening or after closing where needed. See [commercial plumbing](/commercial-plumbing-tupelo-ms) for the types of jobs covered.",
      },
      { type: "h2", text: "Plumbing Help for Baldwyn Homes" },
      {
        type: "p",
        text: "At home, the most useful clue is whether a problem comes and goes or is getting worse. A drain that slows a little more each week can often be cleared before it blocks. A water heater that suddenly makes less hot water may need only one part. Write down when it started and what you have tried, including any drain cleaner, because the chemicals can burn whoever opens the pipe. Our guide on [what to do before the plumber arrives](/blog/what-to-do-before-the-plumber-arrives) covers the rest.",
      },
    ],
    faqs: [
      {
        q: "Does it matter whether my Baldwyn address is in Lee or Prentiss County?",
        a: "Not for requesting service. Both sides of the county line can call. Give your street address so coverage and timing can be confirmed.",
      },
      {
        q: "Can a plumber come before my Baldwyn shop opens?",
        a: "Ask for the time you need when you call. Commercial visits can be scheduled around business hours where needed.",
      },
      {
        q: "Do you serve rural addresses with a Baldwyn ZIP code?",
        a: "The 38824 ZIP code reaches well beyond the city, and nearby communities such as Kirkville are part of the wider service range. Your address is confirmed when you call.",
      },
      {
        q: "I used drain cleaner and the sink is still blocked. What now?",
        a: "Stop there and do not add a second product, because some are dangerous when mixed. Keep the water off, keep children and pets away, and tell the plumber exactly what you used.",
      },
      {
        q: "Is there emergency plumbing in Baldwyn on weekends?",
        a: "Yes. Emergency calls are answered 24/7, including weekends and holidays.",
      },
    ],
  },
  {
    slug: "plumber-fulton-ms",
    tier: 1,
    name: "Fulton",
    title: "Plumber in Fulton, MS | Tupelo Plumber",
    h1: "Plumber in Fulton, MS",
    metaDescription:
      "Plumber in Fulton, MS 38843 for homes and businesses: discolored water, water heaters, drains and leaks. Same-day & emergency service available.",
    distanceNote: "Fulton is the seat of Itawamba County, about 21 miles east of downtown Tupelo by road along the I-22/US-78 corridor.",
    reasoning:
      "Tupelo Plumber connects Fulton homes, rentals, and small businesses with local plumbers for repairs, water heaters, drains, and water quality concerns. Same-day appointments are available for routine repairs, and emergency plumbing is available 24/7.",
    neighborSlugs: ["plumber-mooreville-ms", "plumber-mantachie-ms"],
    featuredServiceSlugs: [
      "emergency-plumbing-tupelo-ms",
      "water-filtration-tupelo-ms",
      "water-heater-repair-tupelo-ms",
      "plumbing-repair-tupelo-ms",
      "drain-cleaning-tupelo-ms",
      "commercial-plumbing-tupelo-ms",
    ],
    localBody: [
      { type: "h2", text: "Water Looks, Smells, or Tastes Different? Compare Your Taps" },
      {
        type: "p",
        text: "The City of Fulton's public system uses treated surface water that it buys from another supplier, while many nearby towns use wells. When the water changes at your house, a quick comparison helps separate a supply issue from a plumbing one.",
      },
      {
        type: "list",
        items: [
          "Only the hot water is affected: look at the water heater first. Sediment or a worn anode rod can cause color and smell.",
          "Only one faucet is affected: unscrew the small screen on its tip and rinse it. That fixture is the likely cause.",
          "Every tap is affected, hot and cold: ask your water supplier whether it has been flushing lines or repairing a main.",
          "The first water of the morning is rusty, then clears: pipes inside the house may be corroding.",
        ],
      },
      {
        type: "p",
        text: "Our guide on [reading your water quality report](/blog/how-to-read-your-water-quality-report) explains the supplier's yearly results. If you still want treatment after that, a plumber can explain which [water filtration](/water-filtration-tupelo-ms) fits the problem.",
      },
      {
        type: "citation",
        text: "Fulton's water source type is listed in the",
        url: "https://echo.epa.gov/facilities/facility-search?mediaSelected=sdwa",
        source: "EPA public water system search",
      },
      { type: "h2", text: "Homes, Rentals, and Businesses in Fulton" },
      {
        type: "p",
        text: "As the county seat and home of Itawamba Community College, Fulton has houses, rentals, offices, and shops close together. Say which kind of building it is when you call. A leaking tank in a house and one above a shop ceiling may need different access, timing, and shutoffs.",
      },
    ],
    faqs: [
      {
        q: "Why does only my hot water smell bad?",
        a: "When the cold water is fine, the water heater is the likely source. Bacteria reacting with the tank's anode rod can cause a rotten-egg smell. If you might be smelling gas instead, leave the house and call your gas company or 911 from outside.",
      },
      {
        q: "Is discolored water in Fulton a plumbing problem?",
        a: "Sometimes. If every tap is affected and your neighbors see it too, call the water supplier first. If it is only in your house, or only in the hot water, a plumber should look at it.",
      },
      {
        q: "Do you serve properties outside Fulton's city limits?",
        a: "Yes, Fulton and the surrounding area are covered. Give your road name when you call so the address can be confirmed.",
      },
      {
        q: "Do you work on commercial buildings in Fulton?",
        a: "Yes. Commercial plumbing is available, with visits planned around business hours where needed.",
      },
      {
        q: "Can I reach an emergency plumber in Fulton late at night?",
        a: "Yes. Emergency plumbing is available 24/7. Shut the water off first if you can reach the valve safely.",
      },
    ],
  },
  {
    slug: "plumber-pontotoc-ms",
    tier: 1,
    name: "Pontotoc",
    title: "Plumber in Pontotoc, MS | Tupelo Plumber",
    h1: "Plumber in Pontotoc, MS",
    metaDescription:
      "Plumber in Pontotoc, MS 38863. Repair the leak or repipe the house? Clear advice, plus drains and water heaters. Same-day & emergency service available.",
    distanceNote: "Pontotoc is the seat of Pontotoc County, about 19 miles west of downtown Tupelo on Highway 6.",
    reasoning:
      "Tupelo Plumber connects Pontotoc homeowners and businesses with local plumbers for leaks, repiping, water heaters, and drains. Same-day appointments are available for routine repairs, and emergency plumbing is available 24/7.",
    neighborSlugs: ["plumber-new-albany-ms", "plumber-belden-ms", "plumber-okolona-ms"],
    featuredServiceSlugs: [
      "emergency-plumbing-tupelo-ms",
      "repiping-tupelo-ms",
      "leak-detection-tupelo-ms",
      "plumbing-repair-tupelo-ms",
      "water-heater-repair-tupelo-ms",
      "commercial-plumbing-tupelo-ms",
    ],
    localBody: [
      { type: "h2", text: "Older Pontotoc Home: Fix the Leak or Repipe?" },
      {
        type: "p",
        text: "About two-thirds of the homes inside Pontotoc were built before 1980, and roughly a third before 1960. Many will have had plumbing work since, so go by the condition of the pipe rather than the age of the house.",
      },
      {
        type: "list",
        items: [
          "One leak at a joint, with good pipe around it: a repair normally makes sense.",
          "A second or third leak in a different place: ask for the rest of the pipe to be checked before paying for another patch.",
          "Weak flow at every tap plus rusty water: steel pipe may be closing up inside. Patching one spot will not bring the flow back.",
          "Walls already open for a remodel: the easiest time to replace old pipe, because access is much of the work.",
        ],
      },
      {
        type: "p",
        text: "[Repiping](/repiping-tupelo-ms) does not always mean the whole house. Sometimes one branch, such as a bathroom, can be replaced first. Ask for both options so you can compare them.",
      },
      {
        type: "citation",
        text: "Home ages are survey estimates for homes inside the city limits, from the US Census Bureau's 2020–2024 American Community Survey:",
        url: "https://censusreporter.org/profiles/16000US2859160-pontotoc-ms/",
        source: "Pontotoc profile at Census Reporter",
      },
      { type: "h2", text: "Questions to Ask Before Any Big Pipe Job" },
      {
        type: "list",
        items: [
          "Which pipes will be replaced, and which will stay?",
          "What material will be used, and why?",
          "Where will walls or floors be opened, and who closes them up?",
          "How long will the water be off each day?",
          "Does the work need a permit?",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I know if my Pontotoc house needs repiping?",
        a: "Look for a pattern: leaks in different places, falling pressure across the house, and rusty water. One leak alone is rarely enough reason. A plumber should look at the pipe itself before recommending it.",
      },
      {
        q: "Can I repipe one bathroom instead of the whole house?",
        a: "Often, yes. It depends on how the pipes branch and what they are made of. Ask whether the new section can be extended later.",
      },
      {
        q: "Do you serve Ecru, Algoma, and other places near Pontotoc?",
        a: "Communities such as Ecru and Algoma are part of the wider service range. Give your address when you call and coverage can be confirmed.",
      },
      {
        q: "Do you handle plumbing for businesses in Pontotoc?",
        a: "Yes. Commercial plumbing is available, including visits planned around opening hours where needed.",
      },
      {
        q: "What if a pipe bursts in Pontotoc on a holiday?",
        a: "Call. Emergency plumbing is available 24/7, holidays included. Turn off the main valve and open a low tap to drain the pressure while you wait.",
      },
    ],
  },
  {
    slug: "plumber-nettleton-ms",
    tier: 1,
    name: "Nettleton",
    title: "Plumber in Nettleton, MS | Tupelo Plumber",
    h1: "Plumber in Nettleton, MS",
    metaDescription:
      "Plumber in Nettleton, MS 38858 for low water pressure, leaks, drains and water heaters, in Lee and Monroe counties. Same-day & emergency service available.",
    distanceNote: "Nettleton sits on the Lee and Monroe county line, about 16 miles southeast of downtown Tupelo.",
    reasoning:
      "Tupelo Plumber connects Nettleton homes with local plumbers for pressure problems, leaks, drains, and water heaters. Same-day appointments are available for routine repairs, and emergency plumbing is available 24/7.",
    neighborSlugs: ["plumber-amory-ms", "plumber-plantersville-ms", "plumber-shannon-ms"],
    featuredServiceSlugs: [
      "emergency-plumbing-tupelo-ms",
      "water-pressure-tupelo-ms",
      "plumbing-repair-tupelo-ms",
      "leak-detection-tupelo-ms",
      "water-heater-repair-tupelo-ms",
      "drain-cleaning-tupelo-ms",
    ],
    localBody: [
      { type: "h2", text: "Low Water Pressure in Nettleton: Narrow It Down" },
      {
        type: "p",
        text: "Low pressure has very different causes depending on where you notice it. Try the taps in this order:",
      },
      {
        type: "list",
        items: [
          "One faucet is weak: clean the screen on the end of the spout. Grit there is the simplest cause.",
          "Hot water is weak but cold is strong: the trouble is around the water heater or the hot pipes.",
          "One bathroom is weak: a valve may be partly closed, or the branch feeding that room may be restricted.",
          "The whole house is weak: check that the main shutoff is fully open, then call your water supplier.",
          "Pressure is strong but drops when a second tap opens: the supply pipe may be too small or clogging inside.",
        ],
      },
      {
        type: "p",
        text: "A gauge that screws onto an outdoor tap gives you a real number to report. See [how to check your home water pressure](/blog/how-to-check-your-home-water-pressure), then read more about [water pressure repairs](/water-pressure-tupelo-ms).",
      },
      { type: "h2", text: "Know Which Water Supplier You Have" },
      {
        type: "p",
        text: "The City of Nettleton runs its own water system, and separate associations such as Wren and Cason also have Nettleton mailing addresses. The name on your bill tells you whom to ask about a main break or planned work. Two neighbors on different systems can have very different pressure on the same day.",
      },
      {
        type: "citation",
        text: "Public water systems are listed in the",
        url: "https://echo.epa.gov/facilities/facility-search?mediaSelected=sdwa",
        source: "EPA public water system search",
      },
    ],
    faqs: [
      {
        q: "Why did my water pressure drop suddenly?",
        a: "A sudden drop at every tap often means a main break, a valve that has been closed, or a leak on your line. Ask a neighbor or your supplier first. If only your house is affected, look for wet ground and call a plumber.",
      },
      {
        q: "Can water pressure be too high?",
        a: "Yes. Banging pipes, dripping relief valves, and hoses that fail early can all come from high pressure. A plumber can test it and check or fit a pressure-reducing valve.",
      },
      {
        q: "Do you cover both the Lee and Monroe County sides of Nettleton?",
        a: "Yes. The city sits across the county line, and both sides can request service. Give your street address when you call.",
      },
      {
        q: "Do you serve Nettleton addresses outside the city?",
        a: "The 38858 ZIP code includes addresses outside the city. Coverage is confirmed from your street or road name.",
      },
      {
        q: "No water at all in Nettleton. Is that an emergency?",
        a: "Check with your supplier for an outage first. If there isn't one, call any time, day or night. Turn off an electric water heater at the breaker so it does not run without water.",
      },
    ],
  },
  {
    slug: "plumber-new-albany-ms",
    tier: 2,
    name: "New Albany",
    title: "Plumber in New Albany, MS | Tupelo Plumber",
    h1: "Plumber in New Albany, MS",
    metaDescription:
      "Plumber in New Albany, MS 38652 for planned jobs and urgent repairs: water heaters, kitchens, leaks and drains. Same-day & emergency service available.",
    distanceNote: "New Albany is the seat of Union County, about 29 miles northwest of downtown Tupelo by road along the I-22/US-78 corridor.",
    reasoning:
      "Tupelo Plumber connects New Albany homes and businesses with local plumbers. Same-day appointments are available for routine repairs and emergency plumbing is available 24/7, though planning ahead gives you more choice of times for larger jobs.",
    neighborSlugs: ["plumber-pontotoc-ms", "plumber-belden-ms"],
    featuredServiceSlugs: [
      "emergency-plumbing-tupelo-ms",
      "commercial-plumbing-tupelo-ms",
      "water-heater-installation-tupelo-ms",
      "new-construction-remodeling-plumbing-tupelo-ms",
      "drain-cleaning-tupelo-ms",
      "leak-detection-tupelo-ms",
    ],
    localBody: [
      { type: "h2", text: "Planning a Bigger Plumbing Job in New Albany" },
      {
        type: "p",
        text: "Replacing a water heater, moving a sink, or adding a bathroom goes better when the plumber knows the details before setting out. Have these ready:",
      },
      {
        type: "list",
        items: [
          "Water heater: a photo of the label, the fuel type, and the measurements of the space it sits in",
          "Remodel: a simple sketch with the old and new positions of each fixture",
          "New fixtures: model numbers, and whether you are buying them yourself",
          "Access: crawl space or slab, attic, and where the main shutoff is",
          "Timing: dates you must avoid, and how long you can manage without water",
        ],
      },
      {
        type: "p",
        text: "For a kitchen or bathroom, decide the layout before any walls come down. Our guide on [what to decide first in a remodel](/blog/remodel-plumbing-what-to-decide-first) lists the choices that affect cost most. You can also read about [remodel and new construction plumbing](/new-construction-remodeling-plumbing-tupelo-ms).",
      },
      { type: "h2", text: "Kitchen Drains at New Albany Restaurants and Cafes" },
      {
        type: "p",
        text: "In a busy kitchen, grease cools inside the pipe and narrows it a little at a time. Floor drains that smell or drain slowly after the rush are an early sign. Read about [grease trap warning signs](/blog/restaurant-grease-trap-warning-signs), and book [commercial plumbing](/commercial-plumbing-tupelo-ms) help before the line closes completely.",
      },
    ],
    faqs: [
      {
        q: "How far ahead should I book a plumber in New Albany?",
        a: "For a repair, call the same day. For a planned job such as a remodel or a new water heater, call as early as you can so the visit, parts, and dates can be agreed on.",
      },
      {
        q: "Can I buy the faucet or toilet myself?",
        a: "Ask before you order. Check the size, the connections, and who is responsible if a part you supplied is faulty.",
      },
      {
        q: "Do you serve Blue Springs, Alpine, and other parts of Union County?",
        a: "Communities such as Blue Springs and Alpine are part of the wider service range. Give your address when you call so coverage can be confirmed.",
      },
      {
        q: "How long does an emergency plumber take to reach New Albany?",
        a: "It depends on where the plumber is coming from, so ask for an expected time when you call. The drive from downtown Tupelo is usually more than half an hour. Shut the water off while you wait.",
      },
    ],
  },
  {
    slug: "plumber-amory-ms",
    tier: 2,
    name: "Amory",
    title: "Plumber in Amory, MS | Tupelo Plumber",
    h1: "Plumber in Amory, MS",
    metaDescription:
      "Plumber in Amory, MS 38821. Use our 10-minute plumbing walk-through to spot leaks and aging parts early. Same-day & emergency service available.",
    distanceNote: "Amory is in northern Monroe County, about 30 miles southeast of downtown Tupelo, past Nettleton.",
    reasoning:
      "Tupelo Plumber connects Amory homes and businesses with local plumbers for repairs, leaks, water heaters, and drains. Same-day appointments are available for routine repairs, and emergency plumbing is available 24/7.",
    neighborSlugs: ["plumber-nettleton-ms", "plumber-okolona-ms"],
    featuredServiceSlugs: [
      "emergency-plumbing-tupelo-ms",
      "residential-plumbing-tupelo-ms",
      "leak-detection-tupelo-ms",
      "plumbing-repair-tupelo-ms",
      "water-heater-repair-tupelo-ms",
      "sewer-camera-inspection-tupelo-ms",
    ],
    localBody: [
      { type: "h2", text: "A 10-Minute Plumbing Walk-Through for Amory Homes" },
      {
        type: "p",
        text: "More than a quarter of Amory's homes date from before 1960. In a house that has seen decades of repairs, small clues usually appear before a big failure. Once or twice a year, take a flashlight and check:",
      },
      {
        type: "list",
        items: [
          "Under each sink: feel the pipes and the cabinet floor for dampness, not just drips.",
          "Around toilets: press gently near the base. A soft floor or a rocking toilet can mean a slow leak.",
          "Ceilings below bathrooms: a brown ring that grows is an active leak, and one that never changes may be old.",
          "The water heater: look for rust, damp ground, or a relief pipe that drips.",
          "Joints where two different metals meet: green or white crust shows corrosion.",
          "Outside: look for a patch of grass that stays greener or wetter than the rest.",
        ],
      },
      {
        type: "p",
        text: "Take a photo of anything odd and compare it a month later. If it has grown, book [leak detection](/leak-detection-tupelo-ms). Our [home plumbing maintenance checklist](/blog/home-plumbing-maintenance-checklist) covers the rest of the year.",
      },
      {
        type: "citation",
        text: "Home ages are survey estimates for homes inside the city limits, from the US Census Bureau's 2020–2024 American Community Survey:",
        url: "https://censusreporter.org/profiles/16000US2801260-amory-ms/",
        source: "Amory profile at Census Reporter",
      },
      { type: "h2", text: "Buying a House in Amory?" },
      {
        type: "p",
        text: "Ask the seller what plumbing work has been done and when. A general home inspection does not usually look inside the sewer line, so consider a [sewer camera inspection](/sewer-camera-inspection-tupelo-ms) before you close on an older place.",
      },
    ],
    faqs: [
      {
        q: "How often should plumbing in an older Amory home be checked?",
        a: "A look around once or twice a year is sensible, plus a professional check if you find damp spots, corrosion, or falling pressure. Newly bought homes are worth checking straight away.",
      },
      {
        q: "Is a water stain on the ceiling always a plumbing leak?",
        a: "No. It can also come from the roof or an air conditioner drain. If it grows after someone showers rather than after rain, plumbing is more likely.",
      },
      {
        q: "Do you serve Hatley and places around Amory?",
        a: "Communities such as Hatley are part of the wider service range. The 38821 ZIP code is large, so give your address when you call.",
      },
      {
        q: "Is emergency plumbing available as far out as Amory?",
        a: "Yes, 24/7. The drive from downtown Tupelo can take around 40 minutes, so call right away, ask for an expected arrival time, and close the main valve in the meantime.",
      },
    ],
  },
  {
    slug: "plumber-booneville-ms",
    tier: 2,
    name: "Booneville",
    title: "Plumber in Booneville, MS | Tupelo Plumber",
    h1: "Plumber in Booneville, MS",
    metaDescription:
      "Plumber in Booneville, MS 38829. What to shut off and do first in a leak, backup or no-hot-water call. Same-day & 24/7 emergency service available.",
    distanceNote: "Booneville is the seat of Prentiss County, about 32 miles north of downtown Tupelo on US-45, past Baldwyn.",
    reasoning:
      "Tupelo Plumber connects Booneville homes and businesses with local plumbers for urgent and routine work. Same-day appointments are available for routine repairs, and emergency plumbing is available 24/7. Call early in the day for the widest choice of times.",
    neighborSlugs: ["plumber-baldwyn-ms", "plumber-guntown-ms"],
    featuredServiceSlugs: [
      "emergency-plumbing-tupelo-ms",
      "plumbing-repair-tupelo-ms",
      "water-heater-repair-tupelo-ms",
      "drain-cleaning-tupelo-ms",
      "sump-pump-tupelo-ms",
      "commercial-plumbing-tupelo-ms",
    ],
    localBody: [
      { type: "h2", text: "What to Do First While a Plumber Heads to Booneville" },
      {
        type: "p",
        text: "Booneville is one of the longer drives from Tupelo, so the first few minutes are in your hands. Find your problem below.",
      },
      {
        type: "list",
        items: [
          "Burst or leaking pipe: close the main shutoff, then open the lowest tap in the house to drain what is left. Keep away from water near outlets or the electrical panel.",
          "Sewage coming up: stop all water use, including the dishwasher and washing machine. Keep children and pets out, and do not run fans across it.",
          "Water heater leaking: turn off its power at the breaker, or set the gas control to off. Then close the cold valve above the tank.",
          "No hot water: check the breaker once. If it trips again, leave it off.",
          "Toilet overflowing: lift the tank lid and push the flapper down, then close the valve behind the toilet.",
          "Gas smell: leave straight away. Call your gas company or 911 from outside, not a plumber first.",
        ],
      },
      {
        type: "p",
        text: "Once it is under control, take photos for your insurance company. More steps are on our [emergency plumbing](/emergency-plumbing-tupelo-ms) page.",
      },
      { type: "h2", text: "Urgent or Able to Wait Until Morning?" },
      {
        type: "p",
        text: "Call at once if water cannot be stopped, if sewage is inside, or if the only toilet is unusable. A dripping faucet, one slow sink, or a running toilet with its valve closed can normally wait for a routine [plumbing repair](/plumbing-repair-tupelo-ms) visit. If you are not sure, call and describe it.",
      },
    ],
    faqs: [
      {
        q: "How long will it take a plumber to reach Booneville?",
        a: "The drive from downtown Tupelo is usually over 40 minutes, and the plumber may be starting from somewhere else. Ask for an expected time when you call.",
      },
      {
        q: "Where is my main water shutoff?",
        a: "Look where the water pipe enters the house, near the water heater, or in the box by the meter. If you cannot find it, your water supplier can tell you how to shut off the supply.",
      },
      {
        q: "Should I turn off the water heater when the main water is off?",
        a: "Yes, for an electric unit, because the heating elements can burn out in an empty tank. For gas, turn the control to pilot or off, and follow the label on the heater.",
      },
      {
        q: "Do you serve rural addresses around Booneville?",
        a: "The 38829 ZIP code covers a large area, and communities such as Pine Grove are part of the wider service range. Coverage is confirmed from your address.",
      },
      {
        q: "Can a Booneville business book a plumber?",
        a: "Yes. Commercial plumbing is available for both urgent and planned work, scheduled around business hours where needed.",
      },
    ],
  },
  {
    slug: "plumber-mantachie-ms",
    tier: 2,
    name: "Mantachie",
    title: "Plumber in Mantachie, MS | Tupelo Plumber",
    h1: "Plumber in Mantachie, MS",
    metaDescription:
      "Plumber in Mantachie, MS 38855 for homes from the 1980s and 1990s: pipe checks, valves, water heaters and leaks. Same-day & emergency service available.",
    distanceNote: "Mantachie is in western Itawamba County, about 15 miles northeast of downtown Tupelo where Highways 363 and 371 meet.",
    reasoning:
      "Tupelo Plumber connects Mantachie homes with local plumbers for pipe repairs, water heaters, fixtures, and drains. Same-day appointments are available for routine repairs, and emergency plumbing is available 24/7.",
    neighborSlugs: ["plumber-mooreville-ms", "plumber-fulton-ms", "plumber-saltillo-ms"],
    featuredServiceSlugs: [
      "emergency-plumbing-tupelo-ms",
      "residential-plumbing-tupelo-ms",
      "repiping-tupelo-ms",
      "plumbing-repair-tupelo-ms",
      "water-heater-repair-tupelo-ms",
      "fixture-plumbing-tupelo-ms",
    ],
    localBody: [
      { type: "h2", text: "Is There Gray Plastic Pipe in Your Mantachie Home?" },
      {
        type: "p",
        text: "Roughly four in ten Mantachie homes were built in the 1980s and 1990s. Across the country, some homes from about 1978 to 1995 were plumbed with polybutylene, a flexible plastic pipe that is no longer used because of its history of leaks. That does not mean your home has it, but it is quick to check.",
      },
      {
        type: "list",
        items: [
          "Look where pipe is exposed: near the water heater, under sinks, or in the crawl space.",
          "Polybutylene is usually gray, bends slightly, and may be stamped PB2110.",
          "Do not confuse it with PEX, which is commonly red, blue, or white, or with rigid white PVC and cream CPVC.",
          "Leave the fittings alone. Old ones can crack when they are moved.",
        ],
      },
      {
        type: "p",
        text: "If you find it, there is no need to panic. Send a photo or describe it when you call, ask about its condition, and compare spot repairs with [repiping](/repiping-tupelo-ms). Our guide helps you [identify other pipe types](/blog/how-to-identify-your-homes-pipes).",
      },
      {
        type: "citation",
        text: "Home ages are survey estimates with a wide margin for a town this size, from the US Census Bureau's 2020–2024 American Community Survey:",
        url: "https://censusreporter.org/profiles/16000US2844920-mantachie-ms/",
        source: "Mantachie profile at Census Reporter",
      },
      { type: "h2", text: "Other Parts Worth Checking at 30 to 40 Years Old" },
      {
        type: "p",
        text: "Original shower valves, bathtub drains, and shutoffs have often reached the end of their life by now. If you are already redoing a bathroom, replacing the valve in the wall at the same time avoids cutting new tile later. See [fixture plumbing](/fixture-plumbing-tupelo-ms) for common replacements.",
      },
    ],
    faqs: [
      {
        q: "Do I have to replace polybutylene pipe right away?",
        a: "Not always, but have it looked at. Its condition, the type of fittings, and any past leaks all matter. Some insurers also ask about it, so check your policy.",
      },
      {
        q: "How can I tell polybutylene from PEX?",
        a: "Read the printing on the pipe. PEX is normally labeled PEX, while polybutylene often shows PB or PB2110. Color is only a hint.",
      },
      {
        q: "Is my address outside Mantachie covered?",
        a: "The 38855 ZIP code covers more than the town. Give your road name when you call and coverage can be confirmed.",
      },
      {
        q: "Can I get urgent plumbing help in Mantachie?",
        a: "Yes, at any hour. If a pipe is leaking, turn off the main valve and avoid touching brittle plastic fittings while you wait.",
      },
    ],
  },
  {
    slug: "plumber-okolona-ms",
    tier: 2,
    name: "Okolona",
    title: "Plumber in Okolona, MS | Tupelo Plumber",
    h1: "Plumber in Okolona, MS",
    metaDescription:
      "Plumber in Okolona, MS 38860 for older homes: aging drain pipes, repeat clogs, leaks and water heaters. Same-day & emergency service available.",
    distanceNote: "Okolona is one of the two county seats of Chickasaw County, about 21 miles south of downtown Tupelo by road.",
    reasoning:
      "Tupelo Plumber connects Okolona homes and businesses with local plumbers for drains, sewer lines, leaks, and water heaters. Same-day appointments are available for routine repairs, and emergency plumbing is available 24/7.",
    neighborSlugs: ["plumber-shannon-ms", "plumber-amory-ms", "plumber-pontotoc-ms"],
    featuredServiceSlugs: [
      "emergency-plumbing-tupelo-ms",
      "sewer-camera-inspection-tupelo-ms",
      "sewer-line-repair-tupelo-ms",
      "drain-cleaning-tupelo-ms",
      "hydro-jetting-tupelo-ms",
      "residential-plumbing-tupelo-ms",
    ],
    localBody: [
      { type: "h2", text: "Older Drain Pipes in Okolona Homes" },
      {
        type: "p",
        text: "About three in four Okolona homes were built before 1980, one of the oldest mixes in the area. Drain and sewer pipes of that era were often cast iron or clay. Some are still working well, and others have worn from the inside where nobody can see.",
      },
      {
        type: "list",
        items: [
          "Cast iron can rust and flake inside, which leaves a rough surface that catches paper and grease.",
          "Clay pipe comes in short sections, and each joint is a place where roots can enter or the pipe can shift.",
          "Later repairs may join plastic to the old pipe, and a poor connection can sag or leak.",
        ],
      },
      {
        type: "citation",
        text: "Home ages are survey estimates for homes inside the city limits, from the US Census Bureau's 2020–2024 American Community Survey:",
        url: "https://censusreporter.org/profiles/16000US2853680-okolona-ms/",
        source: "Okolona profile at Census Reporter",
      },
      { type: "h2", text: "When the Same Drain Keeps Clogging" },
      {
        type: "p",
        text: "If a line has been cleared twice in a year, find the reason before paying for a third visit. A [sewer camera inspection](/sewer-camera-inspection-tupelo-ms) shows whether it is buildup, roots, or a damaged section. That matters because strong jetting is not right for every old pipe, and a plumber should know its condition first. Our comparison of [hydro jetting and drain snaking](/blog/hydro-jetting-vs-drain-snaking) explains the difference.",
      },
      {
        type: "p",
        text: "Ask to see the video, and ask how far the problem is from the house. A single bad section can often be repaired without replacing the full [sewer line](/sewer-line-repair-tupelo-ms).",
      },
    ],
    faqs: [
      {
        q: "How do I know what my sewer pipe is made of?",
        a: "Look at any exposed drain in the crawl space or basement. Heavy dark metal is likely cast iron, and white or black plastic is newer. Underground sections may differ, so a camera is the sure way to tell.",
      },
      {
        q: "Is hydro jetting safe for old pipes?",
        a: "It can be, if the pipe is sound. Badly corroded or cracked pipe may be damaged, which is why the line should be looked at first.",
      },
      {
        q: "Why do my drains smell even when they are not blocked?",
        a: "A dry trap in a sink or floor drain you rarely use is the simplest cause, so run some water into it. If the smell stays, a cracked drain or vent pipe may need checking.",
      },
      {
        q: "Do you serve Okolona addresses outside the city?",
        a: "The 38860 ZIP code covers a large area beyond the city. Give your address when you call so coverage can be confirmed.",
      },
      {
        q: "Sewage is backing up in my Okolona home. What should I do?",
        a: "Stop using all water, stay out of the affected area, and call right away. Emergency plumbing is available 24/7.",
      },
    ],
  },
  {
    slug: "plumber-belden-ms",
    tier: 2,
    name: "Belden",
    title: "Plumber in Belden, MS | Tupelo Plumber",
    h1: "Plumber in Belden, MS",
    metaDescription:
      "Plumber in Belden, MS 38826, inside or outside the Tupelo city limits. Repairs, drains, water heaters and gas lines. Same-day & emergency service.",
    distanceNote: "Belden is northwest of downtown Tupelo in Lee County, and much of it lies inside the Tupelo city limits.",
    reasoning:
      "Belden is among the closest areas served. Tupelo Plumber connects homes and businesses here with local plumbers for repairs, drains, water heaters, and gas lines. Same-day appointments are available for routine repairs, and emergency plumbing is available 24/7.",
    neighborSlugs: ["plumber-saltillo-ms", "plumber-pontotoc-ms", "plumber-new-albany-ms"],
    featuredServiceSlugs: [
      "emergency-plumbing-tupelo-ms",
      "plumbing-repair-tupelo-ms",
      "drain-cleaning-tupelo-ms",
      "gas-line-services-tupelo-ms",
      "water-heater-repair-tupelo-ms",
      "new-construction-remodeling-plumbing-tupelo-ms",
    ],
    localBody: [
      { type: "h2", text: "Is Your Belden Address in Tupelo or the County?" },
      {
        type: "p",
        text: "A Belden mailing address does not tell you which side of the city line you are on. The 38826 ZIP code covers both. It is worth knowing before a plumbing project, because it can change who you deal with:",
      },
      {
        type: "list",
        items: [
          "Permits: larger jobs, such as a new gas line or an addition, may need a permit. Ask the City of Tupelo first if you are inside the limits, and Lee County if you are not.",
          "Water: your bill names your supplier. That is whom to call about an outage or a leak at the meter.",
          "Waste: homes on city sewer and homes with a septic tank need different checks when several drains back up.",
        ],
      },
      {
        type: "p",
        text: "You do not need these answers to book a repair. If you have them, share them when you call.",
      },
      { type: "h2", text: "Adding a Gas Appliance, Bathroom, or Outdoor Kitchen" },
      {
        type: "p",
        text: "If you plan to add something, start with what the current plumbing can support. A new gas stove or generator needs a supply that is large enough for everything running together. Our guide on [a gas line for a new appliance](/blog/gas-line-for-a-new-appliance) explains what to check, and [gas line services](/gas-line-services-tupelo-ms) covers the work. For extra bathrooms, ask early whether the drain has enough slope to reach the main line.",
      },
    ],
    faqs: [
      {
        q: "Is Belden part of Tupelo?",
        a: "Much of it lies inside the Tupelo city limits, but Belden is also a community with its own ZIP code, and some addresses are outside the city.",
      },
      {
        q: "Do you serve Belden homes outside the city limits?",
        a: "Yes, the wider Belden area can request service. Give your street address and coverage will be confirmed.",
      },
      {
        q: "Do I need a permit to add a gas line in Belden?",
        a: "You may. Rules depend on whether the property is inside the city, so check with the local building office before work starts.",
      },
      {
        q: "I smell gas at my Belden home. Should I call a plumber?",
        a: "Not first. Leave the house without touching switches, then call the gas company or 911 from outside. A plumber can repair the line on your side once it is declared safe.",
      },
    ],
  },
  {
    slug: "plumber-plantersville-ms",
    tier: 2,
    name: "Plantersville",
    title: "Plumber in Plantersville, MS | Tupelo Plumber",
    h1: "Plumber in Plantersville, MS",
    metaDescription:
      "Plumber in Plantersville, MS 38862. Leak near the water meter? See who is responsible and what to do next. Same-day & emergency service available.",
    distanceNote: "Plantersville is a small Lee County town about 6 miles southeast of downtown Tupelo along Highway 6.",
    reasoning:
      "Tupelo Plumber connects Plantersville homes with local plumbers for leaks, water lines, drains, and water heaters. Same-day appointments are available for routine repairs, and emergency plumbing is available 24/7.",
    neighborSlugs: ["plumber-verona-ms", "plumber-nettleton-ms", "plumber-mooreville-ms"],
    featuredServiceSlugs: [
      "emergency-plumbing-tupelo-ms",
      "water-line-services-tupelo-ms",
      "leak-detection-tupelo-ms",
      "plumbing-repair-tupelo-ms",
      "water-heater-repair-tupelo-ms",
      "drain-cleaning-tupelo-ms",
    ],
    localBody: [
      { type: "h2", text: "Leak Near the Water Meter: Yours or the Utility's?" },
      {
        type: "p",
        text: "Water in the yard raises one question first: who fixes it? The exact point can vary, so confirm it with the supplier named on your bill, but the usual split looks like this.",
      },
      {
        type: "list",
        items: [
          "Water in the street or on the utility's side of the meter: report it to the water supplier.",
          "Water inside the meter box: call the supplier first. The meter is normally theirs, but a fitting on the house side may not be.",
          "Water between the meter and the house: this is usually the property owner's line, and a plumber can repair it.",
          "Water against the foundation: it could be the supply line, an outdoor tap, or a drain, so have it traced before anyone digs.",
        ],
      },
      { type: "h2", text: "Before Anyone Digs in Your Yard" },
      {
        type: "p",
        text: "Call 811 or make sure your contractor has. The service is free and marks buried public utility lines so they are not cut. It does not normally mark private lines, such as a pipe to a shed or a sprinkler system, so point those out yourself.",
      },
      {
        type: "p",
        text: "After an underground leak is repaired, ask your water supplier whether it adjusts bills for leaks. Some do and may want to see the repair receipt. Read more about [water line services](/water-line-services-tupelo-ms) or [leak detection](/leak-detection-tupelo-ms).",
      },
    ],
    faqs: [
      {
        q: "Who pays for a leak between the meter and my house?",
        a: "Usually the property owner. Your water supplier can confirm exactly where its responsibility ends. If you rent, contact your landlord before arranging the repair.",
      },
      {
        q: "Will homeowners insurance cover a broken water line?",
        a: "It depends on your policy. Many standard policies treat the pipe itself and the damage it causes differently, so ask your insurer and keep photos.",
      },
      {
        q: "Does the whole yard need to be dug up?",
        a: "Not usually for one leak. If the spot can be located first, digging can often be kept to a small area.",
      },
      {
        q: "Do you serve all of the 38862 ZIP code?",
        a: "Service covers Plantersville and the surrounding area. Give your address when you call and coverage can be confirmed.",
      },
      {
        q: "Water is flooding my Plantersville yard right now. Who do I call?",
        a: "Close the shutoff at your house or meter if you can. If the water keeps coming, call the water supplier. If it stops, the leak is on your side and an emergency plumber can help at any hour.",
      },
    ],
  },
];

export const extendedCommunities: { name: string; county?: string }[] = [
  { name: "Alpine", county: "Union County" },
  { name: "Algoma", county: "Pontotoc County" },
  { name: "Ballardsville" },
  { name: "Barrett Ridge" },
  { name: "Blue Springs", county: "Union County" },
  { name: "Carolina" },
  { name: "Chestersville" },
  { name: "Eggville" },
  { name: "Endville" },
  { name: "Mt. Vernon" },
  { name: "Sherman" },
  { name: "Troy" },
  { name: "Richmond" },
  { name: "Brewer" },
  { name: "Pumpkin Center" },
  { name: "Ingomar" },
  { name: "Ecru" },
  { name: "Friendship" },
  { name: "New Houlka" },
  { name: "Pine Grove" },
  { name: "Hatley" },
  { name: "Turon" },
  { name: "Marietta" },
  { name: "Kirkville", county: "Itawamba County" },
  { name: "Fairview" },
];