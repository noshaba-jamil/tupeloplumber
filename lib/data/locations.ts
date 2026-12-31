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
      { type: "h2", text: "Slow Drain in Saltillo? Notice Which Fixtures Are Affected" },
      {
        type: "p",
        text: "You do not need to run any tests before you call. If a line is already backing up, more water can make it overflow. Just think about what you have seen so far.",
      },
      {
        type: "list",
        items: [
          "One sink, tub, or toilet is slow: the clog is usually near that fixture, and [drain cleaning](/drain-cleaning-tupelo-ms) there is the usual first step.",
          "A toilet bubbles when something else drains: a shared pipe may be partly blocked, or a vent may not be letting air in.",
          "Several fixtures are slow, or dirty water rises in the tub or shower: the main line may be blocked. Stop using water and call.",
        ],
      },
      {
        type: "p",
        text: "If a line clogs again soon after it has been cleared, a [sewer camera inspection](/sewer-camera-inspection-tupelo-ms) can help show why.",
      },
      { type: "h2", text: "City Sewer or Septic Tank? Tell the Plumber" },
      {
        type: "p",
        text: "Homes in and around Saltillo can be on either one. Inside the house, a blocked sewer line and a full septic tank can look the same. Outside, they need different work. If you have a tank, mention when it was last pumped and whether the ground near it is wet. The plumber can check the house side and tell you if you also need a septic company.",
      },
      { type: "h2", text: "Saltillo Water Supply: What to Check When Pressure Changes" },
      {
        type: "p",
        text: "Saltillo's water system uses three wells and also buys water from the regional supplier. In its 2024 report, the city said it was replacing older water lines with larger ones. Homes outside town may be on a different water association.",
      },
      {
        type: "list",
        items: [
          "Ask a neighbor first. If several homes have low pressure, call the supplier named on your water bill and ask about work or a line break.",
          "If only your home is affected, check that the main shutoff is fully open.",
          "If it still has not come back, a plumber can check the line from the meter, the pressure regulator if you have one, and the pipes inside.",
        ],
      },
      {
        type: "citation",
        text: "Water source and line work:",
        url: "http://www.saltilloms.org/wp-content/uploads/2025/05/24CCR.pdf",
        source: "Saltillo Water Works 2024 water quality report",
      },
      { type: "h2", text: "Repair or Replace Your Saltillo Water Heater?" },
      {
        type: "p",
        text: "About half of Saltillo's homes were built in 2000 or later, but that does not tell you how old the heater is, because it may have been changed since. The label does. See [how to tell how old your water heater is](/blog/how-to-tell-how-old-your-water-heater-is).",
      },
      {
        type: "list",
        items: [
          "Water at the base: find the source first. It may be a connection, a valve, or the relief pipe, which can often be repaired.",
          "The tank itself is confirmed to be leaking: it generally needs replacing.",
          "Hot water runs out sooner than it used to: a heating part or sediment may be the cause, so age alone does not decide it.",
        ],
      },
      {
        type: "citation",
        text: "Home ages are survey estimates for homes inside the town limits, from the US Census Bureau's 2020–2024 American Community Survey:",
        url: "https://censusreporter.org/profiles/16000US2864840-saltillo-ms/",
        source: "Saltillo profile at Census Reporter",
      },
    ],
    faqs: [
      {
        q: "Why does my toilet bubble when the washing machine drains?",
        a: "The two probably share a drain or vent pipe. A partial blockage or a vent problem can push air back through the toilet. It does not always mean the main sewer line is blocked, but hold off on laundry until it has been checked.",
      },
      {
        q: "Does an old water heater have to be replaced?",
        a: "Not because of age alone. Its condition, its performance, and the cost of the repair all matter. If an old unit needs an expensive part, ask for the price of a replacement too.",
      },
      {
        q: "Should I tell the plumber if my Saltillo home has a septic tank?",
        a: "Yes. Slow drains can have different causes on septic and on city sewer. The plumber can check the plumbing in the house and tell you whether a septic company is needed as well.",
      },
      {
        q: "What should I say when I call about a blocked drain?",
        a: "Say which fixtures are slow, when it started, whether a toilet bubbles, and whether dirty water has come up anywhere. Mention any drain cleaner you have used.",
      },
      {
        q: "Can I get an emergency plumber in Saltillo at night?",
        a: "Yes. Emergency calls are taken 24/7, including weekends and holidays. If clean water is escaping, close the main shutoff. If sewage is backing up, stop using water and keep people away from it.",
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
      "Wet yard, weak water pressure, or a drain that won't clear? Tupelo Plumber connects Verona homeowners, tenants, landlords, and small businesses with local plumbers who do the work. Same-day appointments are available for routine repairs, and emergency plumbing is available 24/7.",
    neighborSlugs: ["plumber-shannon-ms", "plumber-plantersville-ms", "plumber-nettleton-ms"],
    featuredServiceSlugs: [
      "emergency-plumbing-tupelo-ms",
      "water-line-services-tupelo-ms",
      "repiping-tupelo-ms",
      "plumbing-repair-tupelo-ms",
      "drain-cleaning-tupelo-ms",
      "commercial-plumbing-tupelo-ms",
    ],
    serviceNotes: {
      "emergency-plumbing-tupelo-ms": "Burst pipes, sewage backups, and leaks you can't stop",
      "water-line-services-tupelo-ms": "The buried pipe from the meter to the building",
      "repiping-tupelo-ms": "Replacing worn supply pipes inside the walls",
      "plumbing-repair-tupelo-ms": "Dripping taps, running toilets, and visible leaks",
      "drain-cleaning-tupelo-ms": "Slow or blocked sinks, tubs, and toilets",
      "commercial-plumbing-tupelo-ms": "Shops, offices, and multi-unit buildings",
    },
    localBody: [
      { type: "h2", text: "Renting in Verona? Who Should Call the Plumber" },
      {
        type: "p",
        text: "Roughly seven in ten occupied homes in Verona are rented. When something leaks in a rental, the tenant, the landlord, and the property manager may each have a part in reporting it, approving the work, and paying for it. Knowing who does what helps avoid delays.",
      },
      {
        type: "list",
        items: [
          "Tenants: report the problem to your landlord or manager promptly, in writing if you can, with a photo. Get their approval before booking work you expect them to pay for.",
          "Landlords and managers: give the plumber the tenant's phone number, say who will unlock the door, and say who can approve the cost.",
          "Shared buildings: mention whether other units have the same problem. It can point to a shared pipe.",
          "Water is escaping now: shut it off if you can do so safely, then contact both the landlord and a plumber.",
        ],
      },
      {
        type: "citation",
        text: "Source: US Census Bureau, 2020–2024 American Community Survey. The estimate is 73% renter-occupied, with a margin of error of about 11 points:",
        url: "https://censusreporter.org/profiles/16000US2876560-verona-ms/",
        source: "Verona profile at Census Reporter",
      },
      { type: "h2", text: "Signs of a Water Line Leak in Verona" },
      {
        type: "p",
        text: "The water line runs underground from the meter to the building, so a leak can go unseen for weeks. These signs are worth checking, although each one can have another cause:",
      },
      {
        type: "list",
        items: [
          "A strip of yard that stays wet in dry weather. A drain, a sprinkler, or poor drainage can do the same.",
          "A water bill that jumps without a change in use. A running toilet is another common reason.",
          "Weaker flow at every tap. The supplier may be working on a main, or a valve may be partly closed.",
          "Dirt or air in the water. Ask your water supplier whether neighbors have reported it too.",
        ],
      },
      { type: "h2", text: "Water Meter Still Moving With Everything Off?" },
      {
        type: "p",
        text: "Turn off every tap and water-using appliance, make sure no toilet is refilling, and watch the meter for a few minutes. If it still moves, water is being used or lost somewhere after the meter. The test does not show where.",
      },
      {
        type: "p",
        text: "In a duplex or apartment, first find out whether one meter serves more than one unit, because a neighbor's shower would move it too. Our guide to [checking for a hidden water leak](/blog/how-to-check-for-a-hidden-water-leak) has the full test.",
      },
      { type: "h2", text: "What a Plumber Looks for Before Recommending a Repair" },
      {
        type: "list",
        items: [
          "Which side of the building's shutoff valve the leak is on",
          "Whether the wet ground is supply water or drain water",
          "What the pipe is made of, and its condition near the leak",
          "Whether the line has been repaired before",
        ],
      },
      {
        type: "p",
        text: "One damaged spot can often be repaired. A line in poor condition, or one that keeps leaking, may be better replaced. Location matters for cost too: the water supplier normally looks after its side of the meter and the owner looks after the rest, but confirm the exact point with the supplier. Read more about [water line services](/water-line-services-tupelo-ms).",
      },
      { type: "h2", text: "Older Pipes: Repair One Leak or Repipe?" },
      {
        type: "p",
        text: "Rusty water, repeated leaks, or falling pressure can point to worn pipes, but they do not tell you what the pipes are made of. Rust can also come from a water heater or from the public main. A plumber can look at the pipe you can reach and tell you whether one repair is enough.",
      },
      {
        type: "p",
        text: "To get a head start, see [how to identify your pipes](/blog/how-to-identify-your-homes-pipes). If leaks keep appearing in different places, ask for a [repiping](/repiping-tupelo-ms) assessment and compare it with the cost of more patches.",
      },
    ],
    faqs: [
      {
        q: "Who pays for plumbing repairs in a Verona rental?",
        a: "It depends on the lease, the cause of the problem, and the housing rules that apply. Tell the landlord or manager promptly, and agree on who approves and pays before any paid work starts.",
      },
      {
        q: "Can one plumber look at several rental units in one visit?",
        a: "Ask when you call. Give the number of units, the address of each, and the problem in each one, so enough time can be planned.",
      },
      {
        q: "My house in Verona is older. Should I worry about galvanized pipes?",
        a: "Not automatically. Some older homes still have galvanized steel, and others have been repiped. If you have repeated leaks, low pressure, or rusty water, ask a plumber to check what is there.",
      },
      {
        q: "Do you handle plumbing for small businesses in Verona?",
        a: "Yes, shops, offices, and other small businesses can request a plumber. Say which fixture or system is affected, whether it is stopping you from opening, and which hours suit you. Visits can be planned around business hours where needed.",
      },
      {
        q: "What should I do about a leak in Verona after hours?",
        a: "Stay out of the area if water is near outlets, appliances, or the electrical panel. If it is safe, close the main shutoff valve, then call. Emergency plumbing is available at any hour.",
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
      { type: "h2", text: "On Public Water? Use Your Meter to Look for a Hidden Leak" },
      {
        type: "p",
        text: "If your Shannon water bill has jumped and you cannot see a leak, the meter can help narrow it down.",
      },
      {
        type: "list",
        items: [
          "Turn off every tap, the washing machine, the ice maker, and any outdoor water. Make sure no toilet is refilling.",
          "Open the meter box and watch the small leak indicator for a few minutes. If it moves, water is flowing somewhere past the meter.",
          "Close the main shutoff for the house and look again. If the valve is stuck, do not force it.",
          "The indicator stops: the leak is likely on the house side of that valve.",
          "It keeps moving: the leak may be in the line between the meter and the valve, or in a branch that splits off before it, such as an outdoor tap.",
        ],
      },
      {
        type: "p",
        text: "The test narrows the search, but it does not find the exact spot. Tell the plumber what you saw, because it helps decide between indoor [leak detection](/leak-detection-tupelo-ms) and work on the underground [water line](/water-line-services-tupelo-ms). Our guide to [checking for a hidden water leak](/blog/how-to-check-for-a-hidden-water-leak) also covers toilets.",
      },
      { type: "h2", text: "On a Private Well? What to Check When Pressure Drops" },
      {
        type: "p",
        text: "Some properties around Shannon may use a well. There is no utility meter to test, and the cause may be in the well equipment rather than the pipes.",
      },
      {
        type: "list",
        items: [
          "If you can do it safely, look for a breaker that has clearly tripped. Do not open the panel cover, and do not keep resetting a breaker that trips again.",
          "Read the pressure gauge near the tank, if there is one, and write the number down.",
          "Listen to the pump. Switching on and off every few seconds can come from the pressure tank, the pressure switch, a leak, or something else, so it needs a proper check.",
          "If the pump runs without stopping and the pressure does not return, switch it off at its breaker or disconnect if that is safe, and call a well service company.",
        ],
      },
      {
        type: "p",
        text: "A plumber can help with the pipes, leaks, and fixtures in the house. Work on the well, the pump, or its controls may need a well specialist. Say that you are on a well when you call so you are pointed to the right person.",
      },
      { type: "h2", text: "Test Well Water Before You Buy a Filter" },
      {
        type: "p",
        text: "An odd taste, smell, or stain does not tell you which treatment you need, and not every well needs one. Have the water tested first, then match the equipment to the result. Our [water filtration](/water-filtration-tupelo-ms) page explains the options.",
      },
    ],
    faqs: [
      {
        q: "Can a plumber repair a private well pump in Shannon?",
        a: "Some plumbers handle the pipes and pressure problems on the house side only. The pump, pressure tank, and electrical controls may need a well service company. Mention the well when you call so this can be sorted out before a visit.",
      },
      {
        q: "Should I install a filter if my well water smells or tastes odd?",
        a: "Test the water first. Different problems need different treatment, and the wrong filter may do nothing. If the smell is only in the hot water, have the water heater checked.",
      },
      {
        q: "Who repairs an underground water line in Shannon?",
        a: "It depends on where the leak is and on your water provider's rules. Ask the provider which section is theirs and which is yours. If it is on your side, a plumber can look at it and explain the repair.",
      },
      {
        q: "Do you serve homes outside Shannon's town limits?",
        a: "Many can be served, but a 38868 address does not confirm it by itself. Give your road name when you call so coverage and timing can be checked.",
      },
      {
        q: "Is emergency plumbing available in Shannon?",
        a: "Yes, 24/7. For a burst pipe, close the main valve before you call. If you are on a well, switch off the pump too, as long as its switch is dry and safe to reach.",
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
        text: "Mooreville has its own ZIP code, 38857, but no town limits. Homes here can have different water, waste, and fuel arrangements, so a few details at the start make the visit easier.",
      },
      {
        type: "list",
        items: [
          "Your road and nearest crossroads. Say if the house sits back from the road, has a gate, or is hard to find in the dark.",
          "Your water source: a public water association or a private well.",
          "Your waste system: sewer or a septic tank, and whether you know where the tank lid is.",
          "What your water heater runs on: electricity, natural gas, or propane.",
        ],
      },
      { type: "h2", text: "Public Water or a Private Well?" },
      {
        type: "p",
        text: "If you are not sure, start with your mail. A bill from a water provider means you are on public water, and Mooreville-Richmond Water Association runs public systems here. A home on a well normally has its own pump and pressure tank. If you rent, ask the owner.",
      },
      {
        type: "p",
        text: "It matters most when the pressure drops. On public water, ask the association about a line break first. On a well, the trouble may be in the pump or tank, which may need a well service company.",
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
        text: "On a larger lot, the meter can be a long walk from the house. Find the main shutoff now, clear grass and soil away from the box, and make sure everyone at home knows how to close it. If the valve will not turn, do not force it. Ask for it to be replaced during a [plumbing repair](/plumbing-repair-tupelo-ms) visit.",
      },
      {
        type: "p",
        text: "Pipes in crawl spaces, sheds, and outdoor taps are among the first to freeze in a cold spell. Our guide on [preventing frozen pipes](/blog/how-to-prevent-frozen-pipes) shows what to cover and when to let a tap drip.",
      },
    ],
    faqs: [
      {
        q: "Can I get a plumber in Mooreville even though it isn't a town?",
        a: "Yes. Coverage depends on your street or county road, not on town limits. Give the full address when you call.",
      },
      {
        q: "Do you serve every address in 38857?",
        a: "Not automatically. Service covers Mooreville and nearby roads, including Highway 178, but each address is checked when you call.",
      },
      {
        q: "How do I know whether my home uses public water or a well?",
        a: "Check for a water bill, or ask the owner or the water association. A private well normally has its own pump and pressure tank. Tell the plumber which one you have.",
      },
      {
        q: "Can a propane water heater be repaired?",
        a: "Ask when you call, and say that the unit runs on propane, because the parts differ from natural gas and not every plumber works on both. Have the brand and model from the label ready.",
      },
      {
        q: "What should I do if I smell propane?",
        a: "Leave the building right away. Do not touch light switches, use appliances, or light anything. Once you are outside and well away, call your propane supplier or 911. Call a plumber after they say it is safe.",
      },
      {
        q: "What if a pipe bursts in Mooreville overnight?",
        a: "Close the main shutoff if you can reach it safely, then call. Emergency plumbing is available 24/7. Clear directions to the house help a lot at night.",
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
      "Plumber in Guntown, MS 38849. Check your water heater, hoses, valves and faucets, and plan small repairs together. Same-day & emergency service.",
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
      { type: "h2", text: "Plumbing Parts to Check in a Guntown Home" },
      {
        type: "p",
        text: "More than half of Guntown's homes were built in 2000 or later. That does not tell you how old the parts inside are, because heaters, hoses, and faucets may have been replaced since. A quick look around will tell you more.",
      },
      {
        type: "list",
        items: [
          "Water heater: find the age on the label. Tank units often last around 10 to 15 years. Rust, damp around the base, new noises, or uneven hot water are reasons to have it checked.",
          "Washing machine hoses: look for cracks, bulges, rust at the ends, and drips. Replace damaged hoses promptly, and follow the machine maker's advice on type and timing.",
          "Toilets: a worn flapper can waste water with no puddle to warn you. See [why your toilet keeps running](/blog/why-is-my-toilet-running).",
          "Shutoff valves: look for crust or drips around the handle. If a valve is stiff or corroded, leave it alone and add it to your repair list.",
          "Faucets: a steady drip may be a cartridge, a washer, or a seat, depending on the faucet.",
        ],
      },
      {
        type: "citation",
        text: "Home ages are survey estimates for homes inside the city limits, from the US Census Bureau's 2020–2024 American Community Survey:",
        url: "https://censusreporter.org/profiles/16000US2829940-guntown-ms/",
        source: "Guntown profile at Census Reporter",
      },
      { type: "h2", text: "Plan Several Small Repairs Together" },
      {
        type: "p",
        text: "A dripping faucet, a running toilet, and a stiff valve are easy to put off one at a time. Walk through the house and write down everything that leaks, drains slowly, or does not work properly.",
      },
      {
        type: "p",
        text: "Read out the full list when you call, not just the biggest problem. The local plumber can tell you which [fixture repairs](/fixture-plumbing-tupelo-ms) may fit into the same visit and which parts are needed. Brand names and photos help.",
      },
      {
        type: "p",
        text: "If your water heater is getting old, ask about its condition on the same visit. You will have more time to compare [water heater installation](/water-heater-installation-tupelo-ms) options than you would after a leak.",
      },
    ],
    faqs: [
      {
        q: "When should I replace the water heater in a home built around 2005?",
        a: "First check that it is the original, because it may have been changed. If it is, it is past the usual life of a tank unit, so have it assessed and start planning. A leak from the tank itself generally means replacement, while a leak at a valve or connection may be repairable.",
      },
      {
        q: "Should I replace rubber washing machine hoses?",
        a: "Replace them if you see cracks, bulges, rust, or drips. Otherwise, follow the replacement advice in the washing machine manual. Turning off the supply taps before a long trip also lowers the risk.",
      },
      {
        q: "Why won't the valve under my sink turn?",
        a: "Valves that sit unused for years can seize. Do not force it, because it can snap or start leaking. A plumber can replace it with the water shut off at the main.",
      },
      {
        q: "My Guntown mailing address is outside the city. Do you still come out?",
        a: "The 38849 ZIP code covers more than the city. Give your street address when you call and coverage can be checked.",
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
      "fixture-plumbing-tupelo-ms",
    ],
    localBody: [
      { type: "h2", text: "When a Plumbing Problem Disrupts a Baldwyn Business" },
      {
        type: "p",
        text: "For a shop or office in Baldwyn, a leak or a closed restroom can mean lost trade. These steps limit the damage before the plumber arrives:",
      },
      {
        type: "list",
        items: [
          "Close the affected restroom or sink and put a sign on the door.",
          "If the water comes from one toilet or sink, turn off the small valve that feeds it. If that does not stop it, use the building's main shutoff, but only if you know where it is and can reach it safely.",
          "Move stock, paper goods, and power cords away from the water. Stay out if water is near outlets or equipment.",
          "Ask the business next door whether it has the same problem. If it does, the cause may be the building or the water supply rather than your fixture.",
          "Find out who can approve the repair, you or the building's owner, and have their number ready.",
        ],
      },
      {
        type: "p",
        text: "When you call, say how the problem affects you: whether you can stay open, whether staff and customers still have a restroom, and which equipment is out of use. See [commercial plumbing](/commercial-plumbing-tupelo-ms) for the types of jobs covered.",
      },
      { type: "h2", text: "Plumbing Help for Baldwyn Homes" },
      {
        type: "p",
        text: "At home, the most useful clue is how the problem has changed. Note when it started, whether it comes and goes, and what you have already tried. A drain that slows a little more each week can often be cleared before it blocks, and a sudden drop in hot water may need only one part.",
      },
      { type: "h2", text: "Already Used a Chemical Drain Cleaner?" },
      {
        type: "p",
        text: "Many drain cleaners can cause serious burns, and some give off dangerous fumes when mixed with other products. If you have used one:",
      },
      {
        type: "list",
        items: [
          "Do not add a second product or any other cleaner.",
          "Keep children and pets away, and follow the safety steps on the label.",
          "Do not open the trap or take the drain apart yourself.",
          "Tell the plumber the product name before work starts.",
        ],
      },
      {
        type: "p",
        text: "If someone is burned or feels unwell, call Poison Control at 1-800-222-1222, or 911 in an emergency. For the clog itself, see [drain cleaning](/drain-cleaning-tupelo-ms).",
      },
      {
        type: "citation",
        text: "For first aid advice, visit",
        url: "https://www.poison.org",
        source: "Poison Control",
      },
    ],
    faqs: [
      {
        q: "Can a plumber come before my Baldwyn shop opens?",
        a: "Often this can be arranged. Give your opening hours when you call, and the plumber who takes the job will confirm whether a visit before opening or after closing is possible.",
      },
      {
        q: "Does it matter whether my Baldwyn address is in Lee or Prentiss County?",
        a: "Not for requesting service. Both sides of the county line can call. Give your street address so coverage and timing can be checked.",
      },
      {
        q: "Do you serve rural addresses with a Baldwyn ZIP code?",
        a: "Many can be served, but the 38824 mailing area reaches well beyond the city, so the ZIP code alone does not confirm it. Give your street or county road when you call.",
      },
      {
        q: "I used drain cleaner and the sink is still blocked. What now?",
        a: "Do not add anything else and do not open the pipe. Keep people and pets away, then call and say exactly which product you used and when.",
      },
      {
        q: "Is there emergency plumbing in Baldwyn on weekends?",
        a: "Yes. Emergency calls are answered 24/7, including weekends and holidays. For a business, say whether you have had to close.",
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
        text: "The City of Fulton buys its public water from the Northeast Mississippi Regional Water Supply District. Nearby communities can have other suppliers, so start with your own taps. These checks do not prove the cause, but they show whom to call first.",
      },
      {
        type: "list",
        items: [
          "Only the hot water is affected: the water heater may be involved. Sediment, corrosion, or a reaction inside the tank can change color or smell. Have the heater checked.",
          "Only one faucet is affected: if the small screen on its tip unscrews easily, rinse out any grit. If that does not help, the faucet or its supply line may need a closer look.",
          "Every tap is affected, hot and cold: ask a neighbor. If they have it too, call the water supplier and ask about flushing or main repairs.",
          "Rusty water keeps coming back: corrosion in the house pipes is one possible cause, but it can also start in the public lines. Find the source before you pay for a fix, even if the water clears after running.",
        ],
      },
      {
        type: "p",
        text: "If the change is sudden, ask your water supplier whether the water is safe to drink, and follow any official notice. Clear water is not proof that it is safe.",
      },
      {
        type: "p",
        text: "Our guide on [reading your water quality report](/blog/how-to-read-your-water-quality-report) explains the supplier's yearly results. Choose [water filtration](/water-filtration-tupelo-ms) only after a test shows what needs treating, because different filters remove different things.",
      },
      {
        type: "citation",
        text: "Fulton's supplier is listed in the",
        url: "https://apps.msdh.ms.gov/DWW/JSP/WaterSystemDetail.jsp?tinwsys_st_code=MS&tinwsys_is_number=373&wsnumber=MS0290003",
        source: "Mississippi State Department of Health water system record",
      },
      { type: "h2", text: "Plumbing Help for Fulton Homes, Rentals, and Businesses" },
      {
        type: "p",
        text: "As the county seat and home of Itawamba Community College, Fulton has houses, rentals, offices, and shops. A leaking tank in a house and a leak above a shop ceiling need different access and timing. When you call, say:",
      },
      {
        type: "list",
        items: [
          "Whether it is a house, rental, office, or shop.",
          "Which room or fixture is affected.",
          "Whether water is leaking now or the problem comes and goes.",
          "Whether you have turned the water off.",
          "Whether a landlord, manager, or owner has to approve the repair.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why does only my hot water smell bad?",
        a: "If the cold water smells normal, the water heater may be involved. A reaction between bacteria and the tank's anode rod can cause a rotten-egg smell, but have the heater checked before replacing parts. If you might be smelling gas instead, leave the building and call 911 or your gas company from outside.",
      },
      {
        q: "Is discolored water in Fulton a plumbing problem?",
        a: "It depends on where you see it. If several taps are affected and your neighbors have it too, call the water supplier first. If it is only in your building, or only in the hot water, a plumber can look for the source.",
      },
      {
        q: "Do you serve properties outside Fulton's city limits?",
        a: "Many can be served, depending on the exact location. Give your street or road name when you call so the address can be checked.",
      },
      {
        q: "Do you work on commercial buildings in Fulton?",
        a: "Yes. Commercial plumbing requests are welcome. Ask about a visit around your business hours, and the plumber who takes the job will confirm the time.",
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
        text: "About two-thirds of the homes inside Pontotoc were built before 1980, by Census estimates. That alone does not mean your pipes need replacing, and some homes have already been repiped. What matters is the pipe material, its condition, and whether the trouble keeps coming back.",
      },
      {
        type: "list",
        items: [
          "One leak, with sound pipe around it: a repair at that spot may be enough.",
          "A second or third leak in a different place: ask for more of the pipe to be checked before paying for another patch.",
          "Weak flow at every tap: have the cause found first. Corrosion inside old steel pipe is one possibility, but a valve, a pressure regulator, or the supply line can do the same.",
          "Rusty water that keeps returning: find out whether it starts in your pipes, your water heater, or the public supply before you decide on new pipe.",
          "Walls or floors already open for a remodel: ask about replacing old pipe while it can be reached. It may save opening them again.",
        ],
      },
      {
        type: "p",
        text: "[Repiping](/repiping-tupelo-ms) does not always mean the whole house. Depending on the layout, one branch or section may be enough. Ask what is recommended, why, and what the smaller option would be.",
      },
      {
        type: "citation",
        text: "Home ages are survey estimates for the city, not the whole county, from the US Census Bureau's 2020–2024 American Community Survey:",
        url: "https://censusreporter.org/profiles/16000US2859160-pontotoc-ms/",
        source: "Pontotoc profile at Census Reporter",
      },
      { type: "h2", text: "Questions to Ask Before Any Big Pipe Job" },
      {
        type: "list",
        items: [
          "What did you find that makes a repair not enough?",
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
        a: "You need to know what the pipe is made of and what condition it is in, so ask a plumber to look at it. Leaks in several places are a good reason to ask. House age, rusty water, or low pressure alone do not settle it, because each can have other causes.",
      },
      {
        q: "Can I repipe one bathroom instead of the whole house?",
        a: "Often, yes. It depends on how the pipes branch and what they are made of. Ask whether the new section can be extended later.",
      },
      {
        q: "Do you serve communities outside Pontotoc?",
        a: "It depends on your exact address and the plumber's coverage. Give your road name when you call so it can be checked before a visit is arranged.",
      },
      {
        q: "Do you handle plumbing for businesses in Pontotoc?",
        a: "Yes. Commercial plumbing requests are welcome. If the work has to fit around opening hours, say so when you call.",
      },
      {
        q: "What if a pipe bursts in Pontotoc on a holiday?",
        a: "Call. Emergency plumbing is available 24/7, holidays included. Turn off the main valve if you can reach it safely, and stay away from water near outlets or electrical equipment.",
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
        text: "Low pressure can start at one fixture, in the house pipes, in the line from the meter, or with the water supplier. Where you notice it points to the next step:",
      },
      {
        type: "list",
        items: [
          "One faucet is weak: grit in the aerator, the small screen on the spout, is a common cause. If cleaning it does not help, have the faucet and its supply line checked.",
          "Hot water is weak but cold is strong: the restriction may be at the water heater, a hot-water valve, the faucet's own cartridge, or the hot pipes.",
          "One bathroom is weak: a valve may be partly closed, a shower head may be clogged, or the branch feeding that room may be restricted.",
          "The whole house is weak: ask a neighbor with the same water supplier. If they have it too, call the supplier. If not, have your shutoff, pressure regulator, and supply line checked.",
          "Pressure drops when a second tap opens: a restricted or undersized pipe, a faulty regulator, or low incoming pressure may be the reason.",
        ],
      },
      {
        type: "p",
        text: "Do not force a stuck valve or adjust the regulator yourself.",
      },
      { type: "h2", text: "What a Pressure Gauge Can and Cannot Tell You" },
      {
        type: "p",
        text: "A gauge on an outdoor tap reads the pressure while no water is running. That number can look normal even when flow is poor, because some restrictions only show once water moves. Write down the reading, note what happens when a tap inside is opened, and give the plumber both. See [how to check your home water pressure](/blog/how-to-check-your-home-water-pressure) and [water pressure repairs](/water-pressure-tupelo-ms).",
      },
      { type: "h2", text: "Know Which Water Supplier You Have" },
      {
        type: "p",
        text: "A Nettleton mailing address does not tell you who supplies your water. At least three suppliers are based here. The City of Nettleton and Wren pump from their own wells. Cason buys treated water from the Northeast Mississippi Regional Water Supply District. A main break on one system may not affect a neighbor on another, so compare with someone who has the same supplier.",
      },
      {
        type: "p",
        text: "Your water bill has the supplier's name and phone number. Call them first about an outage, a main break, or planned work.",
      },
      {
        type: "citation",
        text: "Each supplier's water source is in the state health department's records, such as the",
        url: "https://apps.msdh.ms.gov/DWW/JSP/WaterSystemDetail.jsp?tinwsys_st_code=MS&tinwsys_is_number=556&wsnumber=MS0410008",
        source: "City of Nettleton water system record",
      },
    ],
    faqs: [
      {
        q: "Why did my water pressure drop suddenly?",
        a: "First ask a neighbor on the same water supplier. If they lost pressure too, call the supplier about a main break or outage. If only your house is affected, a plumber can check the shutoff, regulator, supply line, and pipes. Wet ground can be a clue, but a leak may not show.",
      },
      {
        q: "Can water pressure be too high?",
        a: "Yes. High pressure puts strain on pipes, fixtures, and appliance hoses. Banging pipes, a dripping relief valve, or hoses that keep failing can be warning signs, but each can have another cause. A plumber can measure the pressure and check whether a pressure-reducing valve is needed or faulty.",
      },
      {
        q: "Do you cover both the Lee and Monroe County sides of Nettleton?",
        a: "Yes, both sides of the city can request service. Give your street address when you call so the plumber's coverage and timing can be checked.",
      },
      {
        q: "Do you serve Nettleton addresses outside the city?",
        a: "Many can be served, but the 38858 ZIP code alone does not confirm it. Give your street or road name when you call.",
      },
      {
        q: "No water at all in Nettleton. Is that an emergency?",
        a: "Check with your supplier for an outage or planned work first. If only your property is affected, call any time, day or night. If the water heater may have drained, keep it off until the tank is full again.",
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