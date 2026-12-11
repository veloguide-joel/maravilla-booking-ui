// SEO1: one ready-made page per home, so search engines see each home's own title, description, heading and markup
// before any script runs. Output: property/<id>/index.html at the repository root. Vercel serves a real file before
// any rewrite, so /property/<id> gets this page; an unknown id still falls through to the /property/:id rewrite.
// Each page is consumer/booking-test.html with a new <head> block and a static first view of the home; the page's own
// script then renders the property view as before (renderRoute empties #mvPropertyView first).
//
// Run after homes are added or renamed:  node tools/seo/prerender-properties.mjs
// Data: tools/seo/listings.json (id, name, sleeps, bedrooms, bathrooms, summary, img) from the public
// GET https://book.micasadirect.com/api/booking/listings?cdn=1 feed.
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const SITE = "https://www.micasadirect.com";
const template = readFileSync(join(ROOT, "consumer", "booking-test.html"), "utf8");
const listings = JSON.parse(readFileSync(join(ROOT, "tools", "seo", "listings.json"), "utf8"));

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const clean = (s) => (s || "").replace(/\s*…\s*$/, "").replace(/\s+/g, " ").trim();
function rooms(l) {
    const br = l.bedrooms === 0 ? "Studio" : `${l.bedrooms} bedroom${l.bedrooms === 1 ? "" : "s"}`;
    return `${br}, ${l.bathrooms} bath${l.bathrooms === 1 ? "" : "s"}, sleeps ${l.sleeps}`;
}
function description(l) {
    const lead = `${l.name} in Bucerías, Nayarit: ${rooms(l)}. Book direct with the owners and save vs Airbnb.`;
    const s = clean(l.summary);
    if (!s) return lead;
    const cut = s.length > 150 ? s.slice(0, s.lastIndexOf(" ", 147)) + "…" : s;
    return `${cut} ${rooms(l)}. Book direct in Bucerías.`.slice(0, 300);
}
function building(name) { return name.split(/\s[-–]\s/)[0].trim(); }

function head(l) {
    const url = `${SITE}/property/${l.id}`;
    const title = `${l.name} – Book Direct in Bucerías | MiCasaDirect`;
    const desc = description(l);
    const ld = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Accommodation",
                "@id": `${url}#home`,
                name: l.name,
                description: clean(l.summary) || `${l.name}: ${rooms(l)}, in Bucerías, Nayarit, Mexico.`,
                url,
                image: l.img ? [l.img] : undefined,
                occupancy: { "@type": "QuantitativeValue", maxValue: l.sleeps },
                numberOfBedrooms: l.bedrooms,
                numberOfBathroomsTotal: l.bathrooms,
                containedInPlace: { "@type": "Place", name: building(l.name), address: { "@type": "PostalAddress", addressLocality: "Bucerías", addressRegion: "Nayarit", addressCountry: "MX" } },
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "MiCasaDirect", item: `${SITE}/` },
                    { "@type": "ListItem", position: 2, name: "Bucerías stays", item: `${SITE}/#book` },
                    { "@type": "ListItem", position: 3, name: l.name, item: url },
                ],
            },
        ],
    };
    return `    <title>${esc(title)}</title>
    <meta name="description" content="${esc(desc)}">
    <link rel="canonical" href="${url}">
    <link rel="alternate" hreflang="en" href="${url}">
    <link rel="alternate" hreflang="es" href="${SITE}/es/property/${l.id}">
    <link rel="alternate" hreflang="x-default" href="${url}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="MiCasaDirect">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(desc)}">
    <meta property="og:url" content="${url}">
${l.img ? `    <meta property="og:image" content="${esc(l.img)}">\n` : ""}    <meta name="twitter:card" content="summary_large_image">
    <script type="application/ld+json">${JSON.stringify(ld)}</script>
`;
}

function firstView(l) {
    const s = clean(l.summary);
    return `<div id="mvPropertyView" class="mv-prop" aria-live="polite"><div class="mv-prop__static">
    <p><a href="/">MiCasaDirect</a> › Bucerías stays</p>
    <h1 class="notranslate" translate="no">${esc(l.name)}</h1>
    <p>${esc(rooms(l))} · Bucerías, Nayarit, Mexico</p>
${l.img ? `    <img src="${esc(l.img)}" alt="${esc(l.name)}, Bucerías" width="768" height="512" style="max-width:100%;height:auto;border-radius:14px">\n` : ""}${s ? `    <p>${esc(s)}</p>\n` : ""}    <p>Book direct with the owners and save versus the published Airbnb price.</p>
</div></div>`;
}

// Head: drop the template's title, description, canonical and og/twitter tags; keep icons, stylesheet, everything else.
const DROP = /^\s*(<title>.*<\/title>|<meta (name="description"|property="og:[^"]*"|name="twitter:[^"]*")[^>]*>|<link rel="canonical"[^>]*>|<link rel="alternate" hreflang="[^"]*"[^>]*>|<script type="application\/ld\+json">.*<\/script>)\s*\n/gm;
const VIEW = '<div id="mvPropertyView" class="mv-prop mv-view-hidden" aria-live="polite"></div>';
const APP = '<div id="mv-app" class="mv-app">';
if (!template.includes(VIEW) || !template.includes(APP)) throw new Error("template markers missing: update prerender-properties.mjs");

const outRoot = join(ROOT, "property");
if (existsSync(outRoot)) rmSync(outRoot, { recursive: true });
for (const l of listings) {
    let html = template.replace(DROP, "");
    html = html.replace(/(<meta name="viewport"[^>]*>\n)/, `$1${head(l)}`);
    html = html.replace(VIEW, firstView(l)).replace(APP, '<div id="mv-app" class="mv-app mv-view-hidden">');
    const file = join(outRoot, String(l.id), "index.html");
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
}
console.log(`wrote ${listings.length} pages under property/`);
