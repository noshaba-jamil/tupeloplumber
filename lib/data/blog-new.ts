import type { BlogPost } from "@/lib/types";

/*
  18 new guides, one or more per service. Each guide answers a problem homeowners actually search for
  (a how-to, a check, or a what-to-do) and does NOT repeat the service page's own sections, so the guide
  and the service page don't compete for the same search. Guides link to their service pages inline
  (markdown-style [label](/path) links, rendered by ContentBlocks) and through relatedServiceSlugs.

  To publish gradually, use wave1, then wave2, then wave3. The waves are built so that every guide only links to
  guides that are already live (or in the same wave), so there are no broken links between releases.
  withDate() stamps the real publish date on a wave when you release it. newPosts contains all three waves.
*/

// Stamps the day a wave actually goes live (used for the visible date and the sitemap).
export function withDate(posts: BlogPost[], date: string): BlogPost[] {
  return posts.map((p) => ({ ...p, publishDate: date }));
}

export const wave1: BlogPost[] = [
  {
    slug: "how-to-check-for-a-hidden-water-leak",
    category: "Leaks & Pipes",
    title: "How to Check for a Hidden Leak at Home",
    metaDescription:
      "A simple water meter test, a toilet dye test, and the warning signs of a hidden leak, plus when it's time to call for leak detection.",
    excerpt: "You can narrow down a hidden leak in about two hours with your water meter and a few drops of food coloring.",
    publishDate: "2026-11-25",
    body: [
      {
        type: "p",
        text: "To check for a hidden water leak, turn off every fixture and appliance that uses water, read your water meter, wait about two hours without using any water, and read it again. If the numbers changed, water is going somewhere. A toilet dye test and a look at your water bill help narrow down where.",
      },
      { type: "h2", text: "How Do I Do the Water Meter Test?" },
      {
        type: "list",
        items: [
          "Stop all water use — no running fixtures, dishwasher, washing machine, or ice maker refill",
          "Find your meter, usually in a ground-level box near the street or property line, and read it carefully, noting whether it counts gallons or cubic feet",
          "Many meters also have a small leak indicator, a dial or triangle that moves when even a trickle is flowing",
          "Wait about two hours without using any water, then read the meter again",
          "If the reading or the indicator moved, water is leaking somewhere between the meter and your fixtures",
        ],
      },
      { type: "h2", text: "How Do I Test a Toilet for a Silent Leak?" },
      {
        type: "p",
        text: "Put a few drops of food coloring in the toilet tank and wait about ten minutes without flushing. If color shows up in the bowl, the flapper isn't sealing and water is leaking into the bowl. These leaks make little or no noise, so they often go unnoticed. Flush afterward so the dye doesn't stain the tank. A toilet that fails the test is usually a simple fix — see [why a toilet keeps running](/blog/why-is-my-toilet-running).",
      },
      { type: "h2", text: "What Other Signs Point to a Hidden Leak?" },
      {
        type: "list",
        items: [
          "A water bill that has climbed with no change in habits",
          "The sound of running water when everything is off",
          "Damp, discolored, or bubbling spots on walls, ceilings, or floors",
          "A warm spot on the floor, which can point to a [slab leak](/slab-leak-repair-tupelo-ms)",
          "A soggy or unusually green patch in the yard, or pressure loss throughout the house, which can point to the buried [water line](/water-line-services-tupelo-ms)",
        ],
      },
      { type: "h2", text: "How Much Water Can a Small Leak Waste?" },
      {
        type: "p",
        text: "According to the EPA, the average household's leaks waste nearly 10,000 gallons of water a year, and about 10 percent of homes have leaks that waste 90 gallons or more per day. A faucet dripping once per second can waste more than 3,000 gallons a year.",
      },
      { type: "h2", text: "When Should I Call for Leak Detection?" },
      {
        type: "p",
        text: "If the meter moves with everything off and the toilets pass the dye test, the leak is somewhere you can't see. That's what [leak detection](/leak-detection-tupelo-ms) is for: finding the source before walls or floors are opened. A leak that's already visible, such as a dripping fitting under a sink, is a [plumbing repair](/plumbing-repair-tupelo-ms) instead.",
      },
      {
        type: "citation",
        text: "For more on household leaks, see the",
        url: "https://www.epa.gov/watersense/fix-leak-week",
        source: "EPA WaterSense Fix a Leak Week page",
      },
    ],
    faqs: [
      {
        q: "How long should I wait on the water meter test?",
        a: "About two hours with no water use is the usual guidance. A longer wait, such as overnight, can make a very slow leak easier to see.",
      },
      {
        q: "Can a toilet leak without making any noise?",
        a: "Yes. A worn flapper can let water seep into the bowl silently, which is why the dye test is worth doing.",
      },
      {
        q: "Does a high water bill always mean a leak?",
        a: "No. Irrigation, guests, seasonal use, and differences in the billing period can all raise a bill. A meter test helps separate a leak from higher use.",
      },
      {
        q: "Can I find a slab leak myself?",
        a: "You can notice warning signs, such as a warm floor spot or the sound of running water, but locating the leak itself takes specialized detection.",
      },
    ],
    relatedServiceSlugs: ["leak-detection-tupelo-ms", "slab-leak-repair-tupelo-ms", "water-line-services-tupelo-ms"],
  },
  {
    slug: "how-to-check-your-home-water-pressure",
    category: "Leaks & Pipes",
    title: "How to Check Your Home's Water Pressure",
    metaDescription:
      "How to measure your home's water pressure with a simple gauge, what the numbers mean, and when low or high pressure needs a plumber.",
    excerpt: "A pressure gauge and an outdoor spigot are all you need to find out whether your pressure is normal.",
    publishDate: "2026-11-25",
    body: [
      {
        type: "p",
        text: "To check your home's water pressure, screw a pressure gauge onto an outdoor hose spigot, turn the spigot on fully with no other water running, and read the dial. Most homes are designed for roughly 40 to 80 psi. A reading well below that, or one that jumps around, points to a problem with the regulator, the supply, or the piping.",
      },
      { type: "h2", text: "What Do I Need to Test Water Pressure?" },
      {
        type: "p",
        text: "A water pressure gauge with a standard garden hose thread, available at most hardware and home-improvement stores. No tools are needed — it threads onto an outdoor spigot by hand.",
      },
      { type: "h2", text: "How Do I Read My Water Pressure?" },
      {
        type: "list",
        items: [
          "Make sure no water is running inside or outside the house, and that appliances aren't filling",
          "Screw the gauge onto an outdoor hose spigot, hand-tight",
          "Turn the spigot on fully and read the gauge",
          "Check again at a different time of day, since pressure can vary when neighbors use more water",
        ],
      },
      { type: "h2", text: "What Do the Numbers Mean?" },
      {
        type: "list",
        items: [
          "Below about 40 psi — low; showers and appliances may perform poorly",
          "Roughly 40 to 60 psi — a comfortable range for many homes",
          "60 to 80 psi — firm, and within what many homes see",
          "Above 80 psi — high; many plumbing codes call for a pressure-reducing valve at this level, and sustained high pressure can stress pipes, fixtures, and appliances",
        ],
      },
      { type: "h2", text: "Why Is My Pressure Low or Uneven?" },
      {
        type: "p",
        text: "If the gauge reads low and every fixture in the house is weak, the cause is more likely upstream of your interior plumbing. If neighbors have the same drop, contact your water provider. If only hot water is weak, look at the [water heater](/water-heater-repair-tupelo-ms) side. Pressure loss with a wet spot in the yard can point to the buried [water line](/water-line-services-tupelo-ms), and a gradual decline in an older home can involve aging supply pipes — see [repiping](/repiping-tupelo-ms). For the full list of causes, see [low water pressure repair](/water-pressure-tupelo-ms).",
      },
      { type: "h2", text: "What If the Pressure Is Too High?" },
      {
        type: "p",
        text: "Pressure above about 80 psi is a reason to have the pressure regulator checked. Avoid adjusting a regulator unless you know how, since a poorly set one can cause the very problems you're trying to avoid. Not sure what your pipes are made of? See [how to identify your home's pipes](/blog/how-to-identify-your-homes-pipes).",
      },
    ],
    faqs: [
      {
        q: "What is normal water pressure for a house?",
        a: "Most homes are designed for roughly 40 to 80 psi. Many people find 40 to 60 psi comfortable.",
      },
      {
        q: "Can high water pressure damage my plumbing?",
        a: "Sustained high pressure can stress pipes, fixtures, and appliances over time, which is why a pressure-reducing valve is often used above about 80 psi.",
      },
      {
        q: "Why does my water pressure change during the day?",
        a: "Municipal pressure can vary with demand in the area, so a reading at a busy time of day can differ from one late at night.",
      },
    ],
    relatedServiceSlugs: ["water-pressure-tupelo-ms", "repiping-tupelo-ms", "water-line-services-tupelo-ms"],
  },
  {
    slug: "how-to-identify-your-homes-pipes",
    category: "Leaks & Pipes",
    title: "How to Identify Your Home's Plumbing Pipes",
    metaDescription:
      "Copper, galvanized steel, PEX, CPVC, PVC, or polybutylene? How to tell what your pipes are made of and what it means for repairs.",
    excerpt: "The pipe material matters when something leaks, loses pressure, or needs repair. Here's how to tell what you have.",
    publishDate: "2026-11-25",
    body: [
      {
        type: "p",
        text: "To identify your home's pipes, look at exposed supply lines near the water heater, the main shut-off, or under sinks. Copper is brownish-orange and metallic, galvanized steel is dull gray and threaded, PEX is flexible red, blue, or white plastic, and CPVC is rigid cream-colored plastic. Pipe material affects repairs, pressure, and when replacement makes sense.",
      },
      { type: "h2", text: "What Do Common Pipe Materials Look Like?" },
      {
        type: "list",
        items: [
          "Copper — brownish-orange and metallic, sometimes with green or blue-green corrosion at joints",
          "Galvanized steel — dull gray, threaded connections, and a magnet will stick to it (copper won't)",
          "PEX — flexible plastic tubing in red, blue, or white",
          "CPVC — rigid, cream or light yellow plastic used for water supply",
          "PVC — rigid white or gray plastic, mostly used for drains and vents rather than hot water supply",
          "Polybutylene — flexible gray, blue, or black plastic, widely installed from the late 1970s through the mid-1990s and known for a higher failure rate",
        ],
      },
      { type: "h2", text: "Where Can I Safely Check?" },
      {
        type: "p",
        text: "Look at exposed pipe near the water heater, around the main shut-off valve, under kitchen and bathroom sinks, and in an accessible basement or crawl space. Don't cut, scrape deeply, or disturb pipes to identify them. If pipes are hidden in walls or you can't tell, a plumber can identify them.",
      },
      { type: "h2", text: "Why Does Pipe Material Matter?" },
      {
        type: "list",
        items: [
          "Older galvanized pipe can corrode on the inside and restrict flow, which can lower water pressure — see [how to check your water pressure](/blog/how-to-check-your-home-water-pressure)",
          "Aging copper can develop pinhole leaks in several places over time — see [leak detection](/leak-detection-tupelo-ms)",
          "Polybutylene is a reason to have the home's piping evaluated",
          "Repeated leaks in different spots can mean the pipe material itself is deteriorating — see [repiping](/repiping-tupelo-ms)",
        ],
      },
      { type: "h2", text: "Can I Tell My Pipes' Age From the Material?" },
      {
        type: "p",
        text: "Only roughly. Materials overlap across eras, and many homes have partial repiping, so one house can have several kinds of pipe. If you're unsure, treat the material as one clue alongside leak history and water pressure.",
      },
    ],
    faqs: [
      {
        q: "How can I tell galvanized pipe from copper?",
        a: "Galvanized steel is dull gray and a magnet sticks to it. Copper is brownish-orange and a magnet won't stick.",
      },
      {
        q: "Is polybutylene pipe a problem?",
        a: "It is known for a higher failure rate than other materials, so homes with it are worth having evaluated, especially if there have been leaks.",
      },
      {
        q: "Do I need to repipe if my house has older pipes?",
        a: "Not necessarily. Condition, leak history, and pressure matter more than age alone. An evaluation shows what applies.",
      },
    ],
    relatedServiceSlugs: ["repiping-tupelo-ms", "leak-detection-tupelo-ms", "water-pressure-tupelo-ms"],
  },
  {
    slug: "why-is-my-toilet-running",
    category: "Fixtures",
    title: "Why Is My Toilet Running? Causes and Fixes",
    metaDescription:
      "Why a toilet keeps running, how to test the flapper, which fixes are simple, and when it's time to call a plumber.",
    excerpt: "Most running toilets come down to a flapper, a chain, or a float. Here's how to tell which.",
    publishDate: "2026-11-25",
    body: [
      {
        type: "p",
        text: "A toilet usually keeps running because the flapper isn't sealing, the chain is too tight or too loose, or the fill valve or float is set wrong. Lift the tank lid, check that the flapper closes fully and the chain has a little slack, and look at where the water level sits. These fixes often take only a few minutes.",
      },
      { type: "h2", text: "What Are the Most Common Causes of a Running Toilet?" },
      {
        type: "list",
        items: [
          "A worn, warped, or dirty flapper that no longer seals",
          "A chain that's too short and holds the flapper open, or too long and tangles under it",
          "A float or fill valve set too high, so water spills into the overflow tube",
          "A fill valve that is failing and never fully shuts off",
          "Mineral buildup on the flapper seat",
        ],
      },
      { type: "h2", text: "How Do I Check What's Wrong?" },
      {
        type: "list",
        items: [
          "Take off the tank lid and flush, watching whether the flapper closes completely",
          "Add a few drops of food coloring to the tank and wait ten minutes without flushing — color in the bowl means the flapper is leaking",
          "Check the chain: it needs enough slack for the flapper to close, but not so much that it can get caught",
          "Look at the water level, which should stay below the top of the overflow tube",
          "Listen for hissing, which often points to the fill valve",
        ],
      },
      { type: "h2", text: "What Can I Fix Myself?" },
      {
        type: "p",
        text: "Close the shut-off valve behind the toilet before working inside the tank. Adjusting a chain or float is simple, and flappers wear out over time, so replacing one is usually a low-cost fix. A toilet that passes the dye test but still runs often has a fill valve problem.",
      },
      { type: "h2", text: "Why Does a Running Toilet Matter?" },
      {
        type: "p",
        text: "A toilet can waste a lot of water without much noise, and it can be the reason a water bill climbs. If you want to rule out other sources, see [how to check for a hidden leak](/blog/how-to-check-for-a-hidden-water-leak).",
      },
      { type: "h2", text: "When Should I Call a Plumber?" },
      {
        type: "p",
        text: "If a new flapper and fill valve don't stop it, the toilet leaks at the base, the shut-off valve won't close, or the tank is cracked, that's a [plumbing repair](/plumbing-repair-tupelo-ms). Replacing a toilet that has failed in several ways is [fixture plumbing](/fixture-plumbing-tupelo-ms).",
      },
    ],
    faqs: [
      {
        q: "Why does my toilet run every few minutes?",
        a: "That pattern, often called a phantom flush, usually means the flapper is leaking slowly and the tank is refilling to make up for it.",
      },
      {
        q: "How do I know if the flapper is the problem?",
        a: "Add food coloring to the tank and wait about ten minutes without flushing. If color appears in the bowl, the flapper isn't sealing.",
      },
      {
        q: "Is a running toilet an emergency?",
        a: "Usually not, but it wastes water, so it's worth fixing soon. Closing the shut-off valve behind the toilet stops the water until it's repaired.",
      },
    ],
    relatedServiceSlugs: ["plumbing-repair-tupelo-ms", "fixture-plumbing-tupelo-ms", "leak-detection-tupelo-ms"],
  },
  {
    slug: "what-not-to-put-down-drains-at-thanksgiving",
    category: "Drain & Sewer",
    title: "What Not to Put Down Drains at Thanksgiving",
    metaDescription:
      "Grease, potato peels, and stringy scraps cause most holiday clogs. What to keep out of kitchen drains and disposals, and what to do if one backs up.",
    excerpt: "The holiday meal is hard on kitchen drains and disposals. Here is what to keep out of the sink and what to do instead.",
    publishDate: "2026-11-25",
    body: [
      {
        type: "p",
        text: "Thanksgiving puts more strain on kitchen drains than almost any other day. Grease, starchy leftovers, stringy vegetable scraps, and coffee grounds are the most common causes of holiday clogs. Scrape plates into the trash, collect grease in a container instead of pouring it down the sink, and go easy on the garbage disposal.",
      },
      { type: "h2", text: "What Should Never Go Down the Kitchen Drain?" },
      {
        type: "list",
        items: [
          "Grease, fat, and oil — turkey drippings, gravy, butter, and frying oil cool and coat the inside of the pipe instead of washing through",
          "Potato peels and mashed potatoes — the starch can turn into a thick paste that builds up in the drain",
          "Pasta, rice, and stuffing — they absorb water and swell",
          "Stringy or fibrous scraps — celery, corn husks, and onion skins can tangle in a disposal and catch other debris",
          "Coffee grounds — they don't dissolve and tend to settle and accumulate in the pipe",
          "Bones and turkey carcass pieces — too hard for most disposals",
        ],
      },
      { type: "h2", text: "What Should I Do With Grease Instead?" },
      {
        type: "p",
        text: "Let cooking grease cool, pour it into a sealable container or an old can, and put it in the trash. Wiping greasy pans and plates with a paper towel before washing means less fat reaches the sink in the first place.",
      },
      { type: "h2", text: "How Do I Use a Garbage Disposal During a Big Meal?" },
      {
        type: "list",
        items: [
          "Scrape plates into the trash first — a disposal is meant for small amounts of leftover food, not a full plate of scraps",
          "Feed it a little at a time, with water running while it works and for several seconds afterward",
          "Never put your hand in a disposal. If it jams, switch it off and turn off power to it before checking anything",
          "If it hums but won't spin, stop running it — repeated attempts can overheat the motor",
        ],
      },
      {
        type: "p",
        text: "A disposal that hums, leaks, or won't spin needs attention — see [garbage disposal humming but not spinning](/blog/garbage-disposal-humming-but-not-spinning), or [fixture plumbing](/fixture-plumbing-tupelo-ms) if it needs repair or replacement.",
      },
      { type: "h2", text: "What Plumbing Strain Do Holiday Guests Add?" },
      {
        type: "p",
        text: "More people means more flushes, showers, laundry, and hot water use, which can expose weak spots a smaller household never notices. Before guests arrive, check for slow drains, gurgling sounds, and low hot water, and make sure you know where your main water shut-off valve is. Remind guests that only toilet paper belongs in the toilet — even wipes labeled flushable can cause clogs.",
      },
      { type: "h2", text: "Which Warning Signs Should I Deal With Before the Holiday?" },
      {
        type: "list",
        items: [
          "A drain that's draining slower than it used to",
          "Gurgling from a drain when another fixture is used",
          "A recurring smell from one drain",
          "Several fixtures slow or backing up at once — more likely the main sewer line than a single clog (see [is it a clog or a sewer line problem](/blog/clog-or-sewer-line-problem))",
        ],
      },
      {
        type: "p",
        text: "A slow drain is usually easier to deal with before the house is full. See [drain cleaning](/drain-cleaning-tupelo-ms) for what's involved.",
      },
      { type: "h2", text: "What Should I Do If a Drain Backs Up During the Holiday?" },
      {
        type: "p",
        text: "Stop using that fixture and any others that drain into the same line. A plunger can help with a single clogged sink or toilet, but if several fixtures are backing up at once, or sewage is coming up, treat it as an emergency — see [emergency plumbing](/emergency-plumbing-tupelo-ms). Chemical drain cleaners can be hard on older pipes and leave caustic water in the fixture, so they're not a good first move on a backed-up drain. Emergency plumbing is available 24/7, including holidays.",
      },
    ],
    faqs: [
      {
        q: "Can I pour turkey grease down the drain?",
        a: "No. Grease looks like a liquid when it's hot but cools and coats the inside of pipes. Let it cool, pour it into a sealable container, and put it in the trash.",
      },
      {
        q: "Are potato peels safe in a garbage disposal?",
        a: "They're one of the most commonly cited causes of disposal clogs, because starchy peels can form a thick paste. Putting peels in the trash or compost is safer.",
      },
      {
        q: "Should I use drain cleaner before guests arrive?",
        a: "Not as routine prevention. Chemical drain cleaners can be hard on older pipes and don't address buildup further down the line. A drain that's already slow is better checked than treated blindly.",
      },
      {
        q: "What does it mean if several drains back up at once?",
        a: "It usually points to the main sewer line rather than a single clog. Stop using water and get it looked at promptly.",
      },
    ],
    relatedServiceSlugs: ["drain-cleaning-tupelo-ms", "fixture-plumbing-tupelo-ms", "emergency-plumbing-tupelo-ms"],
  },
  {
    slug: "garbage-disposal-humming-but-not-spinning",
    category: "Fixtures",
    title: "Garbage Disposal Humming but Not Spinning?",
    metaDescription:
      "A humming disposal is usually jammed. Safe steps to clear it with a hex key and the reset button, and when to stop and call a plumber.",
    excerpt: "A humming disposal is almost always a jam. Here's how to clear it safely.",
    publishDate: "2026-11-25",
    body: [
      {
        type: "p",
        text: "A garbage disposal that hums but won't spin is usually jammed. Turn off the switch and unplug it or switch off its breaker, then use the hex socket under the disposal to rotate it back and forth, remove anything stuck with tongs, press the red reset button, and test it with water running. Never put your hand inside.",
      },
      { type: "h2", text: "How Do I Clear a Jammed Garbage Disposal?" },
      {
        type: "list",
        items: [
          "Switch off the disposal, then unplug it or turn off its circuit breaker",
          "Look into the drain with a flashlight and remove anything visible using tongs or pliers — never your hand",
          "Find the hex socket in the center of the underside of the disposal and rotate it back and forth with the matching hex key until it turns freely",
          "Press the red reset button on the underside of the unit",
          "Restore power, run cold water, and switch the disposal on",
        ],
      },
      { type: "h2", text: "What Does the Reset Button Do?" },
      {
        type: "p",
        text: "The reset button is overload protection. If the motor overheats or strains against a jam, it trips. Pressing it after the jam is cleared restores power. If it keeps tripping, the motor may be failing or something is still stuck.",
      },
      { type: "h2", text: "What Causes a Disposal to Jam?" },
      {
        type: "list",
        items: [
          "Hard items such as bones or fruit pits",
          "Stringy or fibrous food like celery or corn husks",
          "Too much food fed in at once",
          "Small objects dropped in by accident, such as bottle caps or utensils",
        ],
      },
      { type: "h2", text: "What If It Leaks or Still Won't Run?" },
      {
        type: "p",
        text: "A disposal that leaks from the body, keeps tripping the reset, or won't turn on after being cleared may need repair or replacement — see [fixture plumbing](/fixture-plumbing-tupelo-ms). If the sink drains slowly even after the disposal works, the clog may be further down the line — see [drain cleaning](/drain-cleaning-tupelo-ms). Don't pour chemical drain cleaners into a disposal.",
      },
      {
        type: "p",
        text: "To keep it from jamming, see [what not to put down drains](/blog/what-not-to-put-down-drains-at-thanksgiving).",
      },
    ],
    faqs: [
      {
        q: "Why does my garbage disposal hum but not turn?",
        a: "Something is usually jamming the grinding plate, and the motor is trying to turn against it. Clearing the jam and pressing the reset button often fixes it.",
      },
      {
        q: "Where is the reset button on a garbage disposal?",
        a: "It's usually a small red button on the underside or lower side of the unit, under the sink.",
      },
      {
        q: "Is it safe to reach into a garbage disposal?",
        a: "No. Never put your hand in a disposal, even when it's off. Use tongs or pliers, and disconnect power first.",
      },
    ],
    relatedServiceSlugs: ["fixture-plumbing-tupelo-ms", "drain-cleaning-tupelo-ms", "plumbing-repair-tupelo-ms"],
  },
  {
    slug: "clog-or-sewer-line-problem",
    category: "Drain & Sewer",
    title: "Is It a Clog or a Sewer Line Problem?",
    metaDescription:
      "A quick check to tell a single clogged drain from a main sewer line problem, and what to do next in each case.",
    excerpt: "Where the slow drain shows up tells you a lot. Here's a quick way to check.",
    publishDate: "2026-11-25",
    body: [
      {
        type: "p",
        text: "A single slow drain is usually a local clog. If several fixtures drain slowly or back up together, especially the lowest ones, the main sewer line is the more likely cause. Run water at a few fixtures, flush a toilet while watching a tub or floor drain, and listen for gurgling.",
      },
      { type: "h2", text: "How Can I Check in Five Minutes?" },
      {
        type: "list",
        items: [
          "Note which fixtures are slow or backing up, and whether it's one or several",
          "Run the sink and watch the drain; then flush a toilet",
          "Watch the tub, shower, or a floor drain while a toilet flushes or the washing machine drains — water or bubbling there is a warning sign",
          "Listen for gurgling when another fixture is used",
          "Check the lowest drain in the house, since a main-line backup shows up there first",
        ],
      },
      { type: "h2", text: "What Do the Results Mean?" },
      {
        type: "list",
        items: [
          "One slow fixture, others normal — a local clog in that fixture's drain",
          "Several fixtures slow or backing up together — more likely the main sewer line",
          "Water or bubbles in a tub or floor drain when a toilet flushes — a sign the main line is restricted",
          "Gurgling at multiple drains — can point to a blockage or a venting problem",
        ],
      },
      { type: "h2", text: "What About Signs in the Yard?" },
      {
        type: "p",
        text: "A sewage odor outside, an unusually soggy or green patch of lawn, or a standing-water spot over the line's path can point to a sewer line problem. If sewage is coming up inside the house, stop using water and treat it as an emergency.",
      },
      { type: "h2", text: "What Should I Do Next?" },
      {
        type: "list",
        items: [
          "A single clogged drain — see [drain cleaning](/drain-cleaning-tupelo-ms), and [hydro jetting](/hydro-jetting-tupelo-ms) if the same drain keeps clogging",
          "Several fixtures affected, or recurring backups — see [sewer line repair](/sewer-line-repair-tupelo-ms) and [sewer camera inspection](/sewer-camera-inspection-tupelo-ms) to see inside the line",
          "Sewage actively backing up — see [emergency plumbing](/emergency-plumbing-tupelo-ms)",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I know if my main sewer line is clogged?",
        a: "Several fixtures slow or backing up at once, water appearing in a tub or floor drain when a toilet flushes, and recurring backups all point toward the main line.",
      },
      {
        q: "Can a plunger fix a sewer line clog?",
        a: "A plunger can help a single fixture. It won't clear a main-line problem, and repeated backups usually need a closer look.",
      },
      {
        q: "Why is my lowest drain the first to back up?",
        a: "Water follows gravity. When the main line is restricted, the lowest fixtures in the house tend to show it first.",
      },
    ],
    relatedServiceSlugs: ["sewer-line-repair-tupelo-ms", "sewer-camera-inspection-tupelo-ms", "drain-cleaning-tupelo-ms"],
  },
  {
    slug: "how-to-prevent-frozen-pipes",
    category: "Seasonal",
    title: "How to Prevent Frozen Pipes (and Thaw Them)",
    metaDescription:
      "Which pipes freeze first, how to protect them before a hard freeze, and what to do if one freezes or bursts. Based on American Red Cross guidance.",
    excerpt: "A few low-cost steps before a hard freeze can keep pipes from splitting. Here's what to do before, and what to do if one freezes.",
    publishDate: "2026-11-25",
    body: [
      {
        type: "p",
        text: "Water expands as it freezes, and that pressure can split a pipe. The pipes most at risk are outdoor hose bibs, pipes in crawl spaces, attics, and garages, and supply lines along exterior walls. Before a hard freeze, protect them with insulation, open cabinet doors, a slow drip from a faucet, and steady indoor heat.",
      },
      { type: "h2", text: "Which Pipes Freeze First?" },
      {
        type: "list",
        items: [
          "Outdoor hose bibs, and sprinkler or pool supply lines",
          "Supply pipes in unheated areas — crawl spaces, attics, basements, and garages",
          "Pipes along exterior walls, or where the water line enters the house through the foundation",
          "Kitchen and bathroom plumbing in cabinets on exterior walls",
        ],
      },
      { type: "h2", text: "What Should I Do Before a Hard Freeze?" },
      {
        type: "list",
        items: [
          "Disconnect garden hoses, and drain or shut off outdoor spigots and sprinkler lines",
          "Open kitchen and bathroom cabinet doors so warmer air reaches the pipes — and move cleaners and chemicals out of reach of children and pets",
          "During the coldest hours, let a faucet served by exposed pipes drip slowly — moving water is harder to freeze",
          "Keep the thermostat at a steady temperature day and night, and don't turn the heat off if you leave town",
          "Insulate exposed pipes and seal air leaks in crawl spaces, attics, and garages, and keep the garage door closed if supply lines run through it",
          "Know where your main water shut-off valve is, before you need it",
        ],
      },
      { type: "h2", text: "How Do I Know If a Pipe Is Frozen?" },
      {
        type: "list",
        items: [
          "Only a trickle comes out of a faucet, or nothing at all",
          "Frost on a visible pipe",
          "A pipe along an exterior wall that feels very cold to the touch",
        ],
      },
      { type: "h2", text: "What Should I Do If a Pipe Freezes?" },
      {
        type: "list",
        items: [
          "Keep the faucet open so water can flow as the ice melts",
          "Warm the pipe gently with an electric heating pad, a hair dryer, or towels soaked in hot water, starting at the end closest to the faucet",
          "Never use an open flame or a torch on a frozen pipe",
          "If you can't find the frozen section, can't thaw it, or see a crack or leak, shut off the main water valve and call a plumber",
        ],
      },
      {
        type: "p",
        text: "A frozen pipe can crack without any visible leak until it thaws, so check the area for water once the ice melts and flow returns.",
      },
      { type: "h2", text: "What Should I Do If a Pipe Bursts?" },
      {
        type: "p",
        text: "Shut off the main water valve first, move belongings away from the water, and stay clear of electrical equipment if water has reached it. See [emergency plumbing](/emergency-plumbing-tupelo-ms) for what to do while help is on the way. Repeated failures or leaks in different places after a freeze can be a sign the surrounding pipe has aged — see [plumbing repair](/plumbing-repair-tupelo-ms) for what a single repair involves and [repiping](/repiping-tupelo-ms) if the pattern keeps showing up. Not sure what your pipes are made of? See [how to identify your home's pipes](/blog/how-to-identify-your-homes-pipes).",
      },
      {
        type: "citation",
        text: "For more cold-weather safety guidance, see the",
        url: "https://redcross.org/about-us/news-and-events/news/2021/winter-weather-can-be-dangerous-how-to-stay-safe.html",
        source: "American Red Cross winter weather safety tips",
      },
    ],
    faqs: [
      {
        q: "Should I let my faucets drip during a freeze?",
        a: "During very cold weather, a slow drip from a faucet served by exposed pipes keeps water moving and can help prevent freezing, according to American Red Cross guidance.",
      },
      {
        q: "Can I use a torch or open flame to thaw a pipe?",
        a: "No. Open flames are a fire hazard and can damage the pipe. Use gentle heat such as a hair dryer, a heating pad, or towels soaked in hot water.",
      },
      {
        q: "Should I turn the heat off if I'm leaving town?",
        a: "American Red Cross guidance is not to turn the heat off when you leave during very cold weather. Keeping a steady temperature helps protect the plumbing.",
      },
      {
        q: "What should I do if a pipe bursts?",
        a: "Shut off the main water valve, move belongings away from the water, stay clear of electrical equipment, and call for emergency plumbing help.",
      },
    ],
    relatedServiceSlugs: ["emergency-plumbing-tupelo-ms", "plumbing-repair-tupelo-ms", "repiping-tupelo-ms"],
  },
];

export const wave2: BlogPost[] = [
  {
    slug: "how-to-flush-a-water-heater",
    category: "Water Heaters",
    title: "How to Flush a Water Heater Safely",
    metaDescription:
      "Step-by-step guide to flushing a tank water heater to remove sediment, the safety steps that matter, and when to leave it to a plumber.",
    excerpt: "Flushing removes sediment from the bottom of a tank. The safety steps matter as much as the flushing.",
    publishDate: "2026-11-25",
    body: [
      {
        type: "p",
        text: "To flush a tank water heater, turn off its power or gas, shut the cold water supply, let the tank cool, attach a garden hose to the drain valve, open a hot faucet in the house, and drain the tank until the water runs clear. Close the valve, refill the tank completely, and only then restore power. Check your manual first.",
      },
      { type: "h2", text: "Why Flush a Water Heater?" },
      {
        type: "p",
        text: "Sediment can settle in the bottom of a tank over time. It can cause popping or rumbling noises and make the unit work harder. Many manufacturers recommend flushing about once a year, especially with harder water, but your manual has the right interval for your unit.",
      },
      { type: "h2", text: "How Do I Flush It Step by Step?" },
      {
        type: "list",
        items: [
          "Turn off power: switch off the breaker for an electric unit, or set a gas unit's control to the off or pilot setting",
          "Shut off the cold water supply valve to the heater",
          "Let the water cool — it can scald. Waiting several hours is safer than waiting minutes",
          "Attach a garden hose to the drain valve near the bottom and run it to a floor drain or outdoors",
          "Open a hot water faucet somewhere in the house so air can enter the tank",
          "Open the drain valve and let the tank drain; sediment can slow the flow",
          "Close the drain valve, remove the hose, and reopen the cold water supply",
          "Leave the hot faucet open until water runs steadily, so the tank refills fully with no air",
          "Only after the tank is full, restore power or gas",
        ],
      },
      { type: "h2", text: "What Safety Steps Matter Most?" },
      {
        type: "list",
        items: [
          "Never turn an electric unit back on while the tank is empty — the heating elements can burn out",
          "Hot water can scald, so let the tank cool before draining",
          "If you're unsure about a gas unit, stop and leave gas controls to a professional",
          "Don't force a drain valve that is stuck or leaking",
        ],
      },
      { type: "h2", text: "When Should I Leave It to a Plumber?" },
      {
        type: "p",
        text: "If the drain valve is brittle or won't close, the water won't drain, the tank is very old, or the hot water comes out rusty, the problem may be more than sediment. See [water heater repair](/water-heater-repair-tupelo-ms), and [water heater installation](/water-heater-installation-tupelo-ms) if the unit is near the end of its life. Not sure how old it is? See [how to tell how old your water heater is](/blog/how-to-tell-how-old-your-water-heater-is).",
      },
    ],
    faqs: [
      {
        q: "How often should I flush my water heater?",
        a: "Many manufacturers suggest about once a year, but the right interval depends on the unit and your water. Your owner's manual is the best guide.",
      },
      {
        q: "Will flushing fix a water heater that has no hot water?",
        a: "Not usually. No hot water is more often a heating element, thermostat, pilot, or ignition problem than a sediment problem.",
      },
      {
        q: "Is flushing a tankless water heater the same?",
        a: "No. Tankless units are descaled differently, so follow the manufacturer's instructions for that unit.",
      },
    ],
    relatedServiceSlugs: ["water-heater-repair-tupelo-ms", "water-heater-installation-tupelo-ms", "tankless-water-heaters-tupelo-ms"],
  },
  {
    slug: "how-to-tell-how-old-your-water-heater-is",
    category: "Water Heaters",
    title: "How to Tell How Old Your Water Heater Is",
    metaDescription:
      "Find the manufacture date on your water heater's label, what typical lifespan looks like, and the signs it may be time to replace it.",
    excerpt: "The date is usually hiding in the serial number. Here's where to look and what to do with it.",
    publishDate: "2026-11-25",
    body: [
      {
        type: "p",
        text: "To tell how old your water heater is, find the rating label on the tank and look at the serial number. Most manufacturers encode the manufacture date in it, often as a letter for the month and digits for the year, but formats differ by brand. Typical tank water heaters usually last 10 to 15 years.",
      },
      { type: "h2", text: "Where Do I Find the Date?" },
      {
        type: "list",
        items: [
          "Look for the rating label on the side of the tank, usually near the top",
          "Find the serial number on that label",
          "Many brands start the serial number with a letter for the month (A for January) followed by two digits for the year, but this varies, so confirm with the manufacturer's lookup tool or documentation",
          "If the label is unreadable, check for an installation date on a permit sticker, a receipt, or home inspection paperwork",
        ],
      },
      { type: "h2", text: "How Long Does a Water Heater Last?" },
      {
        type: "p",
        text: "Typical storage tank units usually last 10 to 15 years, depending on water conditions, maintenance, and usage. Age alone doesn't mean a unit must be replaced, and a newer unit can fail early.",
      },
      { type: "h2", text: "What Signs Suggest It's Time to Replace It?" },
      {
        type: "list",
        items: [
          "Water leaking from the tank body rather than a fitting",
          "Rusty or discolored hot water",
          "Rumbling or popping noises with reduced hot water",
          "Repeated repairs in a short time",
          "Hot water that no longer keeps up with the household",
        ],
      },
      { type: "h2", text: "Should I Repair It or Replace It?" },
      {
        type: "p",
        text: "A component problem on an otherwise sound unit, like a heating element or thermostat, is often a repair — see [water heater repair](/water-heater-repair-tupelo-ms). A leaking tank, or a unit that keeps failing, usually points toward replacement — see [water heater installation](/water-heater-installation-tupelo-ms), and [tankless water heaters](/tankless-water-heaters-tupelo-ms) if you're weighing a different type. If the unit is older, a yearly [flush](/blog/how-to-flush-a-water-heater) is still worth doing.",
      },
    ],
    faqs: [
      {
        q: "How do I read my water heater's serial number?",
        a: "Formats vary by manufacturer. Many use a letter for the month and digits for the year, but the manufacturer's website or documentation is the reliable way to confirm.",
      },
      {
        q: "How long do water heaters usually last?",
        a: "Typical storage tank water heaters usually last 10 to 15 years, though water conditions and maintenance affect that.",
      },
      {
        q: "Should I replace my water heater just because it's old?",
        a: "Not necessarily. Condition matters more than age alone. A leaking tank or repeated failures are stronger reasons than the number of years.",
      },
    ],
    relatedServiceSlugs: ["water-heater-installation-tupelo-ms", "water-heater-repair-tupelo-ms", "tankless-water-heaters-tupelo-ms"],
  },
  {
    slug: "how-to-fix-a-leaky-faucet",
    category: "Fixtures",
    title: "How to Fix a Leaky Faucet (and When Not To)",
    metaDescription:
      "Why faucets drip, how to repair the common types, and the signs a faucet should be replaced instead of repaired.",
    excerpt: "Most drips come from a worn washer, O-ring, or cartridge. Here's how to fix it, and when to stop.",
    publishDate: "2026-11-25",
    body: [
      {
        type: "p",
        text: "A dripping faucet is usually a worn washer, O-ring, or cartridge. Turn off the water supply under the sink, plug the drain, take the handle apart, and replace the worn part with an exact match for your faucet. If the faucet is corroded, keeps leaking after repair, or the shut-off valves won't close, replacement or a plumber may be the better route.",
      },
      { type: "h2", text: "Why Does a Faucet Drip?" },
      {
        type: "list",
        items: [
          "A worn rubber washer in a compression-style faucet",
          "A worn cartridge or ceramic disc in a single-handle faucet",
          "A damaged O-ring, which often causes leaks around the handle",
          "A corroded valve seat",
          "Mineral buildup that stops parts from sealing",
        ],
      },
      { type: "h2", text: "How Do I Repair a Dripping Faucet?" },
      {
        type: "list",
        items: [
          "Turn off the shut-off valves under the sink, then open the faucet to release pressure",
          "Plug the drain and lay a towel in the sink so small parts can't be lost",
          "Remove the handle, usually by prying off a decorative cap and removing a screw",
          "Pull out the cartridge or stem and note how it comes apart",
          "Take the old part to a hardware store to find an exact match",
          "Install the new washer, O-ring, or cartridge and reassemble in reverse order",
          "Turn the water back on slowly and check for leaks",
        ],
      },
      { type: "h2", text: "How Much Water Can a Drip Waste?" },
      {
        type: "p",
        text: "The EPA notes that a faucet dripping once per second can waste more than 3,000 gallons a year. A small repair often pays for itself.",
      },
      { type: "h2", text: "When Should I Replace the Faucet Instead?" },
      {
        type: "list",
        items: [
          "The faucet is corroded or pitted",
          "It has been repaired repeatedly and keeps leaking",
          "Replacement parts are hard to find",
          "You want to update the fixture as part of a remodel",
        ],
      },
      {
        type: "p",
        text: "Faucet replacement is [fixture plumbing](/fixture-plumbing-tupelo-ms).",
      },
      { type: "h2", text: "When Should I Not Do It Myself?" },
      {
        type: "p",
        text: "If the shut-off valves under the sink won't close or leak, if the faucet is a wall-mounted tub or shower valve, or if you're not comfortable turning the water off, call for [plumbing repair](/plumbing-repair-tupelo-ms). If water is dripping somewhere you can't see, see [how to check for a hidden leak](/blog/how-to-check-for-a-hidden-water-leak).",
      },
      {
        type: "citation",
        text: "For more on drips and water waste, see the",
        url: "https://www.epa.gov/watersense/fix-leak-week",
        source: "EPA WaterSense Fix a Leak Week page",
      },
    ],
    faqs: [
      {
        q: "Why is my faucet dripping when it's turned off?",
        a: "The internal seal is usually worn. That's a washer in older compression faucets, or a cartridge or ceramic disc in many single-handle faucets.",
      },
      {
        q: "Do I need to turn off the main water to fix a faucet?",
        a: "Usually not. Most sinks have shut-off valves underneath. If they don't work, the main water valve will stop the flow.",
      },
      {
        q: "Is it cheaper to repair or replace a faucet?",
        a: "Repair is usually cheaper when a single part is worn on an otherwise sound faucet. Replacement makes more sense when the faucet is corroded or has failed repeatedly.",
      },
    ],
    relatedServiceSlugs: ["fixture-plumbing-tupelo-ms", "plumbing-repair-tupelo-ms", "leak-detection-tupelo-ms"],
  },
  {
    slug: "how-to-test-your-sump-pump",
    category: "Specialized",
    title: "How to Test Your Sump Pump Before a Storm",
    metaDescription:
      "A short sump pump test: how to check the float, discharge line, and battery backup before heavy rain, and signs it needs service.",
    excerpt: "A sump pump only matters when it's raining hard. Test it before that happens.",
    publishDate: "2026-11-25",
    body: [
      {
        type: "p",
        text: "To test a sump pump, pour a few gallons of water slowly into the sump pit until the float rises. The pump should start, empty the pit, and shut off, and water should discharge outside and flow away from the house. Check the discharge line for blockages, and test any battery backup following the manufacturer's instructions.",
      },
      { type: "h2", text: "How Do I Test a Sump Pump Step by Step?" },
      {
        type: "list",
        items: [
          "Make sure the pump is plugged in and the pit cover is off or accessible",
          "Look in the pit for debris, silt, or anything that could block the float",
          "Slowly pour water into the pit until the float rises and the pump switches on",
          "Watch that the pump empties the pit and shuts off, rather than running dry or cycling rapidly",
          "Go outside and confirm water is coming out of the discharge line and draining away from the foundation",
          "Check that the discharge line isn't blocked, kinked, or frozen",
        ],
      },
      { type: "h2", text: "What Should I Look and Listen For?" },
      {
        type: "list",
        items: [
          "Grinding or rattling, which can point to a worn motor or debris",
          "A pump that runs constantly or never turns off",
          "A pump that fails to start when the float is raised",
          "Water that doesn't exit the discharge line",
          "A pump that turns on and off in very short cycles",
        ],
      },
      { type: "h2", text: "Should I Test the Battery Backup Too?" },
      {
        type: "p",
        text: "If your system has a battery backup, test it according to the manufacturer's instructions, since procedures vary by model. Backup runtime is limited, and batteries wear out, so testing before storm season matters. A backup helps when power fails during heavy rain, which is exactly when a primary pump can't run.",
      },
      { type: "h2", text: "When Should I Call for Sump Pump Service?" },
      {
        type: "p",
        text: "If the pump doesn't start, runs constantly, is noisy, or the pit is filling faster than it empties, see [sump pump installation and repair](/sump-pump-tupelo-ms). If water is actively coming into the basement or crawl space, treat it as an [emergency](/emergency-plumbing-tupelo-ms). A pump that doesn't seem to be the issue can still leave you with water problems from a leak — see [how to check for a hidden leak](/blog/how-to-check-for-a-hidden-water-leak).",
      },
    ],
    faqs: [
      {
        q: "How often should I test my sump pump?",
        a: "Before the wet season and before a heavy rain forecast is a good habit. Follow the manufacturer's guidance for your model.",
      },
      {
        q: "Why does my sump pump run constantly?",
        a: "Common causes include a stuck float, a failed check valve, a high water table, or a pump that is undersized. A plumber can find which applies.",
      },
      {
        q: "Does every home have a sump pump?",
        a: "No. Sump pumps are installed where water collects around or under a home, such as in basements and crawl spaces.",
      },
    ],
    relatedServiceSlugs: ["sump-pump-tupelo-ms", "emergency-plumbing-tupelo-ms", "plumbing-repair-tupelo-ms"],
  },
  {
    slug: "how-to-read-your-water-quality-report",
    category: "Specialized",
    title: "How to Read Your Water Quality Report",
    metaDescription:
      "What's in your annual drinking water quality report, how to find it, and what it can and can't tell you about the water at your tap.",
    excerpt: "Your water provider has to send you a report every year. Here's what the numbers mean.",
    publishDate: "2026-11-25",
    body: [
      {
        type: "p",
        text: "Community water systems must send customers an annual water quality report, called a Consumer Confidence Report, by July 1 each year. It lists where your water comes from, which contaminants were detected, and whether any limits were exceeded. It describes the water leaving the utility, not the plumbing inside your home.",
      },
      { type: "h2", text: "How Do I Find My Water Quality Report?" },
      {
        type: "list",
        items: [
          "Check your water provider's website, or the notice that came with a bill",
          "Call your water supplier and ask for a copy",
          "Use the EPA's online search tool for Consumer Confidence Reports",
          "Private well owners don't receive one, because wells aren't covered by the report requirement",
        ],
      },
      { type: "h2", text: "What's Inside the Report?" },
      {
        type: "list",
        items: [
          "The source of your drinking water, such as a river, lake, or aquifer",
          "A table of detected contaminants and their levels",
          "Definitions, such as the maximum contaminant level and action level",
          "Any violations, and what the utility did about them",
          "Contact information and the EPA's Safe Drinking Water Hotline",
        ],
      },
      { type: "h2", text: "What Can't the Report Tell Me?" },
      {
        type: "list",
        items: [
          "Taste or odor problems that come from your home's own plumbing or water heater",
          "Metals that can come from older household pipes or fixtures",
          "Conditions at a single tap or at the end of a long service line",
          "Anything about a private well",
        ],
      },
      { type: "h2", text: "When Should I Think About Filtration or Testing?" },
      {
        type: "p",
        text: "If you notice a persistent taste, odor, sediment, or hardness at the tap, see [water filtration](/water-filtration-tupelo-ms) for how treatment options are chosen. For a private well, or if you're concerned about a specific contaminant, testing the water identifies what needs to be treated before choosing a system. If tap water looks rusty, the cause may be aging pipe — see [how to identify your home's pipes](/blog/how-to-identify-your-homes-pipes).",
      },
      {
        type: "citation",
        text: "To learn more or look up a report, see the",
        url: "https://epa.gov/ccr/ccr-information-consumers",
        source: "EPA's Consumer Confidence Report information for consumers",
      },
    ],
    faqs: [
      {
        q: "When do I get my water quality report?",
        a: "Community water systems must deliver the report to customers each year by July 1.",
      },
      {
        q: "Does the report cover the water at my kitchen tap?",
        a: "It describes the water the utility delivers. Your home's pipes and fixtures can change what comes out of the tap.",
      },
      {
        q: "I have a private well. Do I get a report?",
        a: "No. Private wells aren't covered by the report requirement, so testing the water is how you learn what's in it.",
      },
    ],
    relatedServiceSlugs: ["water-filtration-tupelo-ms", "plumbing-repair-tupelo-ms", "water-line-services-tupelo-ms"],
  },
  {
    slug: "gas-line-for-a-new-appliance",
    category: "Specialized",
    title: "Gas Range or Dryer Install: Gas Line Basics",
    metaDescription:
      "Before you buy a gas range, dryer, or grill: how to tell if your home has a gas line, what an install involves, and safety basics.",
    excerpt: "Check for a gas connection before the appliance is delivered, not after.",
    publishDate: "2026-11-25",
    body: [
      {
        type: "p",
        text: "A gas range, dryer, or water heater needs a gas supply line with a shut-off valve at the appliance. Before buying, check whether a gas connection already exists where it will sit. If not, a gas line has to be extended, which is professional work. If you smell gas, leave and call your gas utility or 911.",
      },
      { type: "h2", text: "How Do I Know If I Already Have a Gas Line?" },
      {
        type: "list",
        items: [
          "Look behind the range or dryer for a gas pipe with a small shut-off valve",
          "Check whether the existing appliance in that spot runs on gas or electricity — dryers and ranges come in both types",
          "Look for a 240-volt electric outlet, which suggests an electric appliance was used there",
          "If you can't tell, ask before the delivery, not after",
        ],
      },
      { type: "h2", text: "What Does Adding a Gas Line Involve?" },
      {
        type: "p",
        text: "A new connection usually means extending existing gas piping to the appliance's location, adding a shut-off valve, making the connection, and testing the work. This is easiest to plan during a remodel, when walls and floors are already open. See [gas line services](/gas-line-services-tupelo-ms) and [new construction and remodeling plumbing](/new-construction-remodeling-plumbing-tupelo-ms).",
      },
      { type: "h2", text: "What Should I Ask Before Buying a Gas Appliance?" },
      {
        type: "list",
        items: [
          "Is there already a gas connection where it will go?",
          "How far is the nearest existing gas piping?",
          "Does the appliance need venting, such as a dryer duct or range hood?",
          "Can the connection be done before the appliance is delivered?",
        ],
      },
      { type: "h2", text: "What Are the Gas Safety Basics?" },
      {
        type: "list",
        items: [
          "Gas piping isn't a DIY job",
          "If you smell gas, leave the property right away, don't touch switches, and call your gas utility's emergency line or 911 from outside",
          "Don't return until it has been confirmed safe",
          "Have new connections tested before using the appliance",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I connect a gas appliance myself?",
        a: "It's not recommended. Gas connections should be made and tested by a qualified professional.",
      },
      {
        q: "Do I need a new gas line to switch from electric to gas?",
        a: "Often, yes, if there is no gas connection where the appliance will sit. A professional can confirm what's needed.",
      },
      {
        q: "Who handles the gas meter?",
        a: "The gas utility typically handles the meter and utility-side equipment. Piping on the customer side is often handled by a plumber, but responsibility can vary by utility.",
      },
    ],
    relatedServiceSlugs: ["gas-line-services-tupelo-ms", "new-construction-remodeling-plumbing-tupelo-ms", "plumbing-repair-tupelo-ms"],
  },
];

export const wave3: BlogPost[] = [
  {
    slug: "remodel-plumbing-what-to-decide-first",
    category: "Core Plumbing",
    title: "Remodel Plumbing: What to Decide First",
    metaDescription:
      "Planning a kitchen or bathroom remodel? The plumbing decisions to settle before the walls open, so you avoid delays and rework.",
    excerpt: "Fixture choices and layout decisions affect plumbing locations. Settle them before demolition.",
    publishDate: "2026-11-25",
    body: [
      {
        type: "p",
        text: "Settle plumbing decisions before demolition: which fixtures stay where, which fixtures you've chosen, whether the water heater can handle added demand, and what should be replaced while walls are open. Fixture specifications affect rough-in locations, so choosing fixtures early prevents rework and delays. Bring plans to your plumber early.",
      },
      { type: "h2", text: "Will the Fixtures Stay Where They Are?" },
      {
        type: "p",
        text: "Keeping a sink, toilet, or shower in place is usually the simplest path. Moving one means relocating supply and drain lines, which depends on the floor, the wall, and what's underneath. Decide this before the project is priced.",
      },
      { type: "h2", text: "Which Fixtures Should I Choose Before Rough-In?" },
      {
        type: "p",
        text: "Faucets, shower valves, toilets, and tubs each have their own specifications, and the supply and drain lines have to match them. Choosing fixtures before rough-in avoids opening finished walls to fix a mismatch. See [fixture plumbing](/fixture-plumbing-tupelo-ms) for installation and replacement.",
      },
      { type: "h2", text: "Can My Water Heater Keep Up?" },
      {
        type: "p",
        text: "A larger shower, body sprays, a soaking tub, or an added bathroom increases hot water demand. Whether the existing unit can support it is worth confirming — see [water heater installation](/water-heater-installation-tupelo-ms).",
      },
      { type: "h2", text: "What Should I Replace While the Walls Are Open?" },
      {
        type: "list",
        items: [
          "Old shut-off valves under sinks and behind toilets",
          "Aging supply lines that are already exposed — see [how to identify your home's pipes](/blog/how-to-identify-your-homes-pipes)",
          "Drain lines or cleanouts that are hard to reach later",
          "Access to tub or shower valves, so future repairs don't require opening the wall",
        ],
      },
      { type: "h2", text: "Who Handles Permits and Inspections?" },
      {
        type: "p",
        text: "Requirements depend on the project and the local jurisdiction. Confirm them with your builder or the permitting office. Working directly with a general contractor's schedule is normal — see [new construction and remodeling plumbing](/new-construction-remodeling-plumbing-tupelo-ms).",
      },
      { type: "h2", text: "What Should I Bring to the First Conversation?" },
      {
        type: "list",
        items: [
          "Plans or photos of the space",
          "A list of fixtures you've chosen or are considering",
          "The project timeline and the contractor's schedule",
          "The property address",
        ],
      },
    ],
    faqs: [
      {
        q: "When should I involve a plumber in a remodel?",
        a: "Early, before demolition and before fixtures are ordered. Layout and fixture choices determine where supply and drain lines go.",
      },
      {
        q: "Is it cheaper to keep fixtures in the same place?",
        a: "Usually. Moving fixtures means relocating supply and drain lines, which adds work.",
      },
      {
        q: "Should I replace old valves during a remodel?",
        a: "It's often worth doing while walls are open, since access is easy and the cost of reaching them later is higher.",
      },
    ],
    relatedServiceSlugs: ["new-construction-remodeling-plumbing-tupelo-ms", "fixture-plumbing-tupelo-ms", "water-heater-installation-tupelo-ms"],
  },
  {
    slug: "restaurant-grease-trap-warning-signs",
    category: "Core Plumbing",
    title: "Restaurant Grease Traps: Signs of Trouble",
    metaDescription:
      "Slow kitchen drains, odors, and backups can mean a full grease trap. What to watch for, what makes it worse, and when to call.",
    excerpt: "Kitchen drains that slow down, smell, or back up are often a grease problem. Here's what to look for.",
    publishDate: "2026-11-25",
    body: [
      {
        type: "p",
        text: "A full or failing grease trap shows up as slow kitchen sinks and floor drains, foul odors, gurgling, and backups. Grease interceptors need regular cleaning, and requirements vary by city and kitchen. If drains keep backing up even after the trap is cleaned, the problem may be in the drain lines downstream.",
      },
      { type: "h2", text: "What Are the Warning Signs of a Full Grease Trap?" },
      {
        type: "list",
        items: [
          "Kitchen sinks or floor drains draining slowly",
          "A sour or rotten odor near the trap or drains",
          "Gurgling when water is running",
          "Water backing up from floor drains during busy periods",
          "Visible grease or solids when the trap is opened",
        ],
      },
      { type: "h2", text: "What Makes Grease Problems Worse?" },
      {
        type: "list",
        items: [
          "Pouring cooking grease or fryer oil into sinks or drains",
          "Flushing grease with hot water, which only moves it further down the line, where it cools and hardens",
          "Putting food solids down the drain instead of scraping them into the trash",
          "Skipping scheduled cleaning on a busy kitchen",
        ],
      },
      { type: "h2", text: "How Often Should a Grease Trap Be Cleaned?" },
      {
        type: "p",
        text: "It depends on the size of the trap and how much cooking the kitchen does. Many local rules call for cleaning when grease and solids reach roughly a quarter of the trap's liquid depth, and busy kitchens often schedule it every few weeks to a few months. Requirements vary by city and water utility, so confirm yours. Pumping and disposal is often handled by a grease hauler, while recurring plumbing problems downstream are plumbing work.",
      },
      { type: "h2", text: "When Is It a Plumbing Problem, Not Just a Full Trap?" },
      {
        type: "p",
        text: "If backups continue after the trap is cleaned, if grease has built up along the drain lines, or if the drains are slow throughout the kitchen, the lines themselves may need attention. [Hydro jetting](/hydro-jetting-tupelo-ms) can clear grease buildup along the pipe, and a camera inspection can show what's inside the line — see [sewer camera inspection](/sewer-camera-inspection-tupelo-ms). For service built around business hours, see [commercial plumbing](/commercial-plumbing-tupelo-ms). A kitchen backup that stops service is an [emergency](/emergency-plumbing-tupelo-ms).",
      },
    ],
    faqs: [
      {
        q: "How do I know if my grease trap is full?",
        a: "Slow drains, odors, gurgling, and backups are the common signs. Opening the trap and checking how much grease and solids have built up is the direct way to tell.",
      },
      {
        q: "Does pouring hot water down the drain clear grease?",
        a: "Not really. It moves the grease further down the line, where it cools and hardens again and can cause a clog away from the sink.",
      },
      {
        q: "Who cleans a grease trap?",
        a: "Pumping and disposal are often handled by a grease hauler. Recurring backups or slow lines downstream of the trap are plumbing issues.",
      },
    ],
    relatedServiceSlugs: ["commercial-plumbing-tupelo-ms", "hydro-jetting-tupelo-ms", "drain-cleaning-tupelo-ms"],
  },
  {
    slug: "do-sprinklers-need-a-backflow-test",
    category: "Specialized",
    title: "Do Sprinklers Need a Backflow Test?",
    metaDescription:
      "Why irrigation systems need backflow protection, how often testing may be required, and signs your backflow preventer needs attention.",
    excerpt: "Irrigation systems connect to your drinking water. A backflow preventer keeps it one-way.",
    publishDate: "2026-11-25",
    body: [
      {
        type: "p",
        text: "In Mississippi, most home sprinkler systems do not need a yearly backflow test. State law exempts a lawn sprinkler system that was professionally installed on a public water system. The exemption does not cover systems that inject or store lawn chemicals or connect to wastewater. Those are high hazard, and their backflow preventer must be tested at least once a year by a certified tester.",
      },
      { type: "h2", text: "Why Do Irrigation Systems Need Backflow Protection?" },
      {
        type: "p",
        text: "A sprinkler system sits at ground level, where water can pick up fertilizer, pesticides, and bacteria. If pressure in the supply drops, that water could be drawn backward into the pipes that feed your home. A backflow preventer is the one-way barrier that stops it.",
      },
      { type: "h2", text: "What Types of Backflow Preventers Are Common?" },
      {
        type: "list",
        items: [
          "Pressure vacuum breaker (PVB) — commonly associated with irrigation, depending on the system",
          "Double check valve assembly (DCVA) — used for certain lower-hazard connections",
          "Reduced pressure zone assembly (RPZ) — used where requirements call for protection against a higher contamination hazard",
        ],
      },
      { type: "h2", text: "How Do I Know If a Backflow Preventer Needs Attention?" },
      {
        type: "list",
        items: [
          "Water spraying or leaking from the top or vent of the device",
          "Damage after a hard freeze",
          "A failed test, or a test that hasn't been done since installation",
          "Discolored or unusual-tasting water",
          "A device you can't remember anyone ever testing",
        ],
      },
      { type: "h2", text: "Who Sets the Testing Requirements?" },
      {
        type: "p",
        text: "State law does. A city, county, or public water system in Mississippi cannot set stricter backflow rules than the state. Your water supplier can still tell you how your connection is classed, so ask if you are not sure, or if you installed the sprinklers yourself. Our [backflow prevention](/backflow-prevention-tupelo-ms) page explains what happens when a device fails. To protect irrigation components in winter, see [how to prevent frozen pipes](/blog/how-to-prevent-frozen-pipes).",
      },
      {
        type: "citation",
        text: "The sprinkler exemption and yearly test are in",
        url: "https://codes.findlaw.com/ms/title-41-public-health/ms-code-sect-41-26-14/",
        source: "Mississippi Code § 41-26-14",
      },
      {
        type: "citation",
        text: "For background on why cross-connection control matters, see the",
        url: "https://www.epa.gov/system/files/documents/2021-12/ds-toolbox-fact-sheets_ccc.pdf",
        source: "EPA's cross-connection control fact sheet",
      },
    ],
    faqs: [
      {
        q: "Does every sprinkler system need a backflow preventer?",
        a: "Not in Mississippi. A professionally installed system on public water is exempt, unless it injects or stores lawn chemicals or connects to wastewater. A device is still sensible protection if you already have one.",
      },
      {
        q: "How often does a backflow preventer need to be tested?",
        a: "At least once a year for a high hazard device in Mississippi, such as one on sprinklers that inject lawn chemicals. Ask your water supplier about any other device.",
      },
      {
        q: "What happens if a backflow preventer fails the test?",
        a: "It may need repair or replacement, depending on the cause and the device's condition. Not every failed test means a new device.",
      },
    ],
    relatedServiceSlugs: ["backflow-prevention-tupelo-ms", "commercial-plumbing-tupelo-ms", "plumbing-repair-tupelo-ms"],
  },
  {
    slug: "home-plumbing-maintenance-checklist",
    category: "Core Plumbing",
    title: "Home Plumbing Maintenance Checklist",
    metaDescription:
      "A season-by-season home plumbing checklist: what to check, test, and flush, with a guide for each step.",
    excerpt: "A few quick checks through the year can catch plumbing problems before they become water damage.",
    publishDate: "2026-11-25",
    body: [
      {
        type: "p",
        text: "A few quick checks each season can catch plumbing problems early: test for hidden leaks, look at toilets and faucets, flush the water heater, check outdoor faucets before freezes, and test the sump pump before wet weather. Most take minutes and cost little compared with water damage. Use this as a starting point and adjust for your home.",
      },
      { type: "h2", text: "What Should I Check Every Few Months?" },
      {
        type: "list",
        items: [
          "Toilets that run or refill on their own — see [why a toilet keeps running](/blog/why-is-my-toilet-running)",
          "Hidden leaks — see [how to check for a hidden leak](/blog/how-to-check-for-a-hidden-water-leak)",
          "Dripping faucets — see [how to fix a leaky faucet](/blog/how-to-fix-a-leaky-faucet)",
          "Slow drains, gurgling, or smells — see [is it a clog or a sewer line problem](/blog/clog-or-sewer-line-problem)",
          "Under-sink cabinets for dampness or corrosion",
        ],
      },
      { type: "h2", text: "What Should I Do in Spring and Summer?" },
      {
        type: "list",
        items: [
          "Test the sump pump before wet weather — see [how to test your sump pump](/blog/how-to-test-your-sump-pump)",
          "Check your water pressure — see [how to check your home's water pressure](/blog/how-to-check-your-home-water-pressure)",
          "If your sprinklers inject lawn chemicals, the backflow device needs a yearly test — see [do sprinklers need a backflow test](/blog/do-sprinklers-need-a-backflow-test)",
          "Inspect hoses and outdoor faucets for leaks",
        ],
      },
      { type: "h2", text: "What Should I Do in Fall?" },
      {
        type: "list",
        items: [
          "Flush the water heater — see [how to flush a water heater safely](/blog/how-to-flush-a-water-heater)",
          "Find out how old it is — see [how to tell how old your water heater is](/blog/how-to-tell-how-old-your-water-heater-is)",
          "Locate your main water shut-off valve and make sure it turns",
          "Know what your disposal can handle — see [what not to put down drains](/blog/what-not-to-put-down-drains-at-thanksgiving)",
        ],
      },
      { type: "h2", text: "What Should I Do in Winter?" },
      {
        type: "list",
        items: [
          "Protect pipes before a hard freeze — see [how to prevent frozen pipes](/blog/how-to-prevent-frozen-pipes)",
          "Disconnect hoses and shut off outdoor spigots",
          "Keep the heat on at a steady temperature if you travel",
        ],
      },
      { type: "h2", text: "When Does a Small Problem Need a Plumber?" },
      {
        type: "p",
        text: "If a check turns up something you can't fix quickly, such as a leak you can't locate, low pressure throughout the house, or a water heater leaking from the tank, it's time for help. See [residential plumbing](/residential-plumbing-tupelo-ms) for the full range of home plumbing service, and [plumbing repair](/plumbing-repair-tupelo-ms) for everyday repairs.",
      },
    ],
    faqs: [
      {
        q: "How often should I check my home's plumbing?",
        a: "A quick look every few months, plus a few seasonal tasks, catches most problems early.",
      },
      {
        q: "What is the most important plumbing maintenance task?",
        a: "Knowing where your main water shut-off valve is and making sure it works. It's the first thing you need in a plumbing emergency.",
      },
      {
        q: "Do older homes need more plumbing maintenance?",
        a: "Often, yes. Older pipes, fixtures, and water heaters tend to need more attention, though condition matters more than age alone.",
      },
    ],
    relatedServiceSlugs: ["residential-plumbing-tupelo-ms", "plumbing-repair-tupelo-ms", "leak-detection-tupelo-ms"],
  },
];

export const newPosts: BlogPost[] = [...wave1, ...wave2, ...wave3];