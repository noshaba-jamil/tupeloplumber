import { services } from "@/lib/data/services";
import { locations } from "@/lib/data/locations";
import { blogPosts } from "@/lib/data/blog";
import { SITE, fullAddress } from "@/lib/site";

export const dynamic = "force-static";

// Plain-text guide to the site for AI tools (llmstxt.org format).
// Built from the same data as the pages, so it only repeats what the site already says.
const link = (label: string, path: string, note?: string) => `- [${label}](${SITE.url}${path})${note ? `: ${note}` : ""}`;

export function GET() {
  const text = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.name} connects homes and businesses in Tupelo, Mississippi and nearby towns with local plumbers. The plumber who takes the job does the work.`,
    "",
    `- Phone: ${SITE.phoneDisplay}`,
    `- Email: ${SITE.email}`,
    `- Address: ${fullAddress}`,
    "- Emergency plumbing: 24 hours a day, 7 days a week",
    "- Coverage depends on the exact address and is confirmed when you call",
    "",
    "## Main pages",
    "",
    link("Home", "/"),
    link("About", "/about"),
    link("Contact and service requests", "/contact"),
    link("Frequently asked questions", "/faq"),
    link("Communities we also serve", "/communities-we-also-serve"),
    link("Privacy policy", "/privacy-policy"),
    "",
    "## Plumbing services",
    "",
    ...services.map((s) => link(s.navLabel, `/${s.slug}`, s.intro)),
    "",
    "## Towns",
    "",
    ...locations.map((l) => link(l.h1, `/${l.slug}`, l.distanceNote)),
    "",
    "## Plumbing guides",
    "",
    ...blogPosts.map((p) => link(p.title, `/blog/${p.slug}`, p.excerpt)),
    "",
  ].join("\n");

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
