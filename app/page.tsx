import Image from "next/image";
import Script from "next/script";

const PHONE_DISPLAY = "(559) 563-0704";
const PHONE_HREF = "tel:+15595630704";
const EMAIL = "cnelsonroofing@yahoo.com";
const FACEBOOK = "https://www.facebook.com/ChristopherNelsonRoofing/";
const YELP = "https://www.yelp.com/biz/christopher-nelson-roofing-tulare";

const SERVICES = [
  {
    label: "I.",
    title: "Roof installation",
    body: "Composition shingle, metal, tile, flat. New construction and full tear-offs — from the underlayment up to the final inspection.",
  },
  {
    label: "II.",
    title: "Roof repair",
    body: "Leak detection, damaged shingle replacement, flashing repair, and storm-damage restoration. Honest call on whether the roof wants a patch or a replacement.",
  },
  {
    label: "III.",
    title: "Roof replacement",
    body: "For roofs at the end of their lifespan or beyond a reasonable repair. Full tear-off, decking inspection, and the new roof Christopher would put on his own family's house.",
  },
  {
    label: "IV.",
    title: "Flat roofing",
    body: "Low-slope systems for commercial buildings and residential flats. Proper membrane work — not a patch kit and a prayer.",
  },
  {
    label: "V.",
    title: "Seamless gutters",
    body: "Custom fabrication to the length of your roofline — no stitched sections, no leaky joints. Fit, fastened, and sealed on site.",
  },
  {
    label: "VI.",
    title: "Gutter maintenance",
    body: "Cleaning, resealing, and repair of existing systems. Keeps water off the fascia and away from the foundation where it does real damage.",
  },
];

const CITIES = [
  "Tulare", "Visalia", "Porterville", "Exeter", "Woodlake", "Goshen",
  "Corcoran", "Delano", "Earlimart", "Three Rivers", "Alpaugh", "Ducor",
  "Badger", "Sultana", "Armona", "Caruthers", "Selma", "Laton",
  "Strathmore", "Kingsburg", "Riverdale", "Kettleman City", "Terra Bella",
  "Fowler", "Orange Cove", "Richgrove",
];

const TESTIMONIAL = {
  quote:
    "We noticed signs of a leak after heavy rain. A neighbor recommended Christopher Nelson Roofing. I called at 8:45 in the morning — Christopher picked up on the third ring, asked a few clarifying questions, and promised a quick response. That kind of personal, no-hold service is rare.",
  author: "Christopher Ward",
  meta: "Local Guide · Google · 1 year ago",
};

const PHOTO = "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHyKpqcRXnccZYzjZIc7svUpdpNKrpIaLiAZNKuxN9WG-f_VJuuHK9adobrCvlSzrr1EUBvhpBVq3HesiRMwE6XBySpNdHQ1dQtCEH9UKIo0TYcoZuGJrgPVgAi80h5ijdClR9b_A=w408-h306-k-no";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  name: "Christopher Nelson Roofing",
  telephone: PHONE_DISPLAY,
  email: EMAIL,
  url: "",
  image: PHOTO,
  address: {
    "@type": "PostalAddress",
    streetAddress: "881 S Kazarian St",
    addressLocality: "Tulare",
    addressRegion: "CA",
    postalCode: "93274",
    addressCountry: "US",
  },
  priceRange: "$$",
  areaServed: CITIES.map((c) => ({ "@type": "City", name: c })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "12:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "5",
  },
  sameAs: [FACEBOOK, YELP],
};

function Arrow({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Script id="ld-json" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="px-6 lg:px-16 pt-8 pb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="font-display text-2xl leading-none">CN</div>
          <div className="leading-tight">
            <div className="font-display text-sm tracking-wide">Christopher Nelson Roofing</div>
            <div className="text-xs text-[oklch(0.42_0.015_55)]">Tulare, CA · since 2007</div>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-10 text-sm">
          <a href="#services" className="hover:text-[oklch(0.42_0.13_28)]">Services</a>
          <a href="#story" className="hover:text-[oklch(0.42_0.13_28)]">Story</a>
          <a href="#coverage" className="hover:text-[oklch(0.42_0.13_28)]">Coverage</a>
          <a href="#contact" className="hover:text-[oklch(0.42_0.13_28)]">Contact</a>
        </nav>
        <a href={PHONE_HREF} className="hidden sm:inline-flex items-center gap-3 text-sm">
          <span className="font-display text-lg">{PHONE_DISPLAY}</span>
          <span className="w-8 h-8 rounded-full border border-[oklch(0.22_0.025_55_/_0.2)] flex items-center justify-center"><Arrow /></span>
        </a>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="px-6 lg:px-16 pt-8 lg:pt-16 pb-20 lg:pb-32">
          <div className="text-[11px] uppercase tracking-[0.35em] text-[oklch(0.42_0.13_28)] mb-10">
            Family-owned roofing · Tulare County, CA
          </div>
          <h1 className="font-display text-[clamp(3rem,10vw,9rem)] leading-[0.92] max-w-[16ch]">
            A roof is only honest when the person who answers the phone climbed the ladder.
          </h1>
          <div className="mt-16 grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-6 lg:col-start-1">
              <p className="text-lg text-[oklch(0.42_0.015_55)] leading-relaxed max-w-lg">
                Christopher Nelson worked the trade alongside his father and cousins through high school, spent twenty years with a family member&rsquo;s crew, and then started his own company. Small shop. Long memory. Eighteen-plus years on Tulare County roofs.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a href={PHONE_HREF} className="group inline-flex items-center gap-3 rounded-full bg-[oklch(0.22_0.025_55)] text-[oklch(0.972_0.016_83)] pl-7 pr-2 py-2 text-base active:scale-[0.98] transition-transform duration-200">
                  <span>Call Christopher</span>
                  <span className="w-10 h-10 rounded-full bg-[oklch(0.972_0.016_83)] text-[oklch(0.22_0.025_55)] flex items-center justify-center"><Arrow size={14} /></span>
                </a>
                <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 text-sm border-b border-[oklch(0.22_0.025_55_/_0.3)] pb-1">Email a photo of the roof</a>
              </div>
            </div>
            <figure className="lg:col-span-6 lg:col-start-7">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[oklch(0.94_0.022_82)]">
                <Image
                  src={PHOTO}
                  alt="Roofing work by Christopher Nelson in Tulare, CA"
                  fill
                  sizes="(min-width: 1024px) 42vw, 90vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[oklch(0.42_0.015_55)]">Residential roof · Tulare, CA</figcaption>
            </figure>
          </div>

          {/* Stats row */}
          <dl className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px bg-[oklch(0.22_0.025_55_/_0.1)] border-y border-[oklch(0.22_0.025_55_/_0.1)]">
            {[
              { n: "18+", l: "Years in the trade" },
              { n: "26", l: "Cities covered" },
              { n: "5.0", l: "Average rating" },
              { n: "1", l: "Person picks up" },
            ].map((s) => (
              <div key={s.l} className="bg-[oklch(0.972_0.016_83)] py-8 px-6">
                <div className="font-display text-5xl">{s.n}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.2em] text-[oklch(0.42_0.015_55)]">{s.l}</div>
              </div>
            ))}
          </dl>
        </section>

        {/* Services */}
        <section id="services" className="px-6 lg:px-16 py-24 lg:py-32">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
            <div>
              <div className="text-[11px] uppercase tracking-[0.35em] text-[oklch(0.42_0.13_28)]">Services</div>
              <h2 className="font-display mt-5 text-[clamp(2.5rem,6vw,5rem)]">Six things we do.<br />Nothing else.</h2>
            </div>
            <p className="max-w-sm text-[oklch(0.42_0.015_55)]">
              Specialists make fewer mistakes. Christopher has turned down general-contracting work for nearly two decades — roofs and gutters, done right.
            </p>
          </div>

          <ol className="grid md:grid-cols-2 gap-y-0 gap-x-12 border-t border-[oklch(0.22_0.025_55_/_0.15)]">
            {SERVICES.map((s) => (
              <li key={s.label} className="py-10 border-b border-[oklch(0.22_0.025_55_/_0.15)] flex gap-6">
                <span className="font-display text-2xl text-[oklch(0.42_0.13_28)] w-10 shrink-0">{s.label}</span>
                <div>
                  <h3 className="font-display text-2xl">{s.title}</h3>
                  <p className="mt-3 text-[oklch(0.42_0.015_55)] leading-relaxed">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Story + testimonial */}
        <section id="story" className="bg-[oklch(0.22_0.025_55)] text-[oklch(0.972_0.016_83)] px-6 lg:px-16 py-24 lg:py-32">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <div className="text-[11px] uppercase tracking-[0.35em] text-[oklch(0.58_0.1_30)]">The story</div>
              <h2 className="font-display mt-5 text-[clamp(2.25rem,5vw,4rem)]">A trade passed<br />between family.</h2>
              <p className="mt-8 text-[oklch(0.972_0.016_83)]/75 leading-relaxed">
                Christopher started on roofs with his father and cousins while still in high school. He spent twenty years on his cousin&rsquo;s crew — long enough to learn the quiet parts of the trade, the stuff nobody writes down. When he started his own company, he kept it small on purpose: one name on the phone, one name at the job.
              </p>
              <p className="mt-5 text-[oklch(0.972_0.016_83)]/75 leading-relaxed">
                That is why a call to this number is answered by Christopher himself. No dispatcher. No lead-gen middleman. No hold music.
              </p>
            </div>
            <blockquote className="lg:col-span-7 lg:pl-12 flex flex-col justify-center">
              <p className="font-display text-3xl lg:text-4xl leading-snug">
                &ldquo;{TESTIMONIAL.quote}&rdquo;
              </p>
              <footer className="mt-10 text-sm text-[oklch(0.972_0.016_83)]/60">
                — {TESTIMONIAL.author}, {TESTIMONIAL.meta}
              </footer>
            </blockquote>
          </div>
        </section>

        {/* Coverage */}
        <section id="coverage" className="px-6 lg:px-16 py-24 lg:py-32">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <div className="text-[11px] uppercase tracking-[0.35em] text-[oklch(0.42_0.13_28)]">Service area</div>
              <h2 className="font-display mt-5 text-[clamp(2.25rem,5vw,4rem)]">Twenty-six cities across the valley.</h2>
              <p className="mt-6 text-[oklch(0.42_0.015_55)] leading-relaxed">
                From Tulare out across the Central Valley — if the address is listed below, it is on the route. If not, call anyway; Christopher covers farther than the list admits.
              </p>
            </div>
            <ul className="lg:col-span-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-y-3 gap-x-10">
              {CITIES.map((c) => (
                <li key={c} className="font-display text-xl flex items-baseline gap-3">
                  <span className="text-[oklch(0.42_0.13_28)] text-sm">—</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="px-6 lg:px-16 pb-24 lg:pb-32">
          <div className="rounded-[2rem] bg-[oklch(0.94_0.022_82)] p-10 lg:p-16">
            <div className="grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7">
                <div className="text-[11px] uppercase tracking-[0.35em] text-[oklch(0.42_0.13_28)]">Contact</div>
                <h2 className="font-display mt-5 text-[clamp(2.5rem,6vw,5rem)] leading-[0.95]">Call the roofer<br />not the receptionist.</h2>
                <p className="mt-6 text-[oklch(0.42_0.015_55)] leading-relaxed max-w-lg">
                  If Christopher is up on a roof, leave a short message with your address and the issue. The call back comes the same day in most cases.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <a href={PHONE_HREF} className="group inline-flex items-center gap-3 rounded-full bg-[oklch(0.42_0.13_28)] text-[oklch(0.972_0.016_83)] pl-7 pr-2 py-2 text-base active:scale-[0.98] transition-transform duration-200">
                    <span>{PHONE_DISPLAY}</span>
                    <span className="w-10 h-10 rounded-full bg-[oklch(0.972_0.016_83)] text-[oklch(0.42_0.13_28)] flex items-center justify-center"><Arrow size={14} /></span>
                  </a>
                  <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 rounded-full border border-[oklch(0.22_0.025_55_/_0.2)] px-6 py-3 text-sm">{EMAIL}</a>
                </div>
              </div>
              <dl className="lg:col-span-5 space-y-6">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.35em] text-[oklch(0.42_0.015_55)]">Hours</dt>
                  <dd className="mt-2 text-lg">Mon–Fri 9 am – 5 pm<br />Sat 9 am – 12 pm<br />Sun closed</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.35em] text-[oklch(0.42_0.015_55)]">Shop</dt>
                  <dd className="mt-2 text-lg">881 S Kazarian St<br />Tulare, CA 93274</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.35em] text-[oklch(0.42_0.015_55)]">Elsewhere</dt>
                  <dd className="mt-2 flex flex-col gap-1 text-lg">
                    <a href={FACEBOOK} target="_blank" rel="noreferrer" className="border-b border-[oklch(0.22_0.025_55_/_0.3)] pb-0.5 w-fit">Facebook</a>
                    <a href={YELP} target="_blank" rel="noreferrer" className="border-b border-[oklch(0.22_0.025_55_/_0.3)] pb-0.5 w-fit">Yelp</a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-6 lg:px-16 py-10 border-t border-[oklch(0.22_0.025_55_/_0.12)] text-sm text-[oklch(0.42_0.015_55)] flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <div>© {new Date().getFullYear()} Christopher Nelson Roofing · Tulare, CA</div>
        <div className="flex gap-6">
          <a href={PHONE_HREF} className="hover:text-[oklch(0.42_0.13_28)]">{PHONE_DISPLAY}</a>
          <a href={`mailto:${EMAIL}`} className="hover:text-[oklch(0.42_0.13_28)]">{EMAIL}</a>
        </div>
      </footer>
    </>
  );
}
