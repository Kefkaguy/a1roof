const phone = "(323) 681-4446";
const phoneHref = "tel:+13236814446";

const services = [
  ["Roof repair", "Targeted repairs for leaks, storm damage, and worn roofing."],
  ["Roof installation", "Clean installations for homes, additions, and replacements."],
  ["Roof inspection", "Straightforward roof checks before leaks become expensive."],
  ["Gutter installation & repair", "Drainage fixes that protect fascia, siding, and foundations."],
  ["Skylight installation & repair", "Skylight sealing, repair, and installation support."],
  ["Emergency leak repair", "24/7 response for active leaks and urgent roof damage."],
];

const trustItems = [
  ["5.0 rating", "from customers"],
  ["Open 24 hours", "emergency help"],
  ["Local Glendale business", "nearby and responsive"],
  ["Affordable & reliable", "clear service"],
];

function Icon({ children }) {
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#1f2933] text-[#d96c2c]">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </span>
  );
}

function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.91.33 1.8.63 2.65a2 2 0 0 1-.45 2.11L8 9.77a16 16 0 0 0 6.23 6.23l1.29-1.29a2 2 0 0 1 2.11-.45c.85.3 1.74.51 2.65.63A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5 fill-current">
      <path d="m10 1.5 2.55 5.17 5.7.83-4.13 4.02.98 5.68L10 14.52 4.9 17.2l.98-5.68L1.75 7.5l5.7-.83L10 1.5Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fffdf8] text-[#1f2933]">
      <header className="border-b border-[#e6dfd2] bg-[#fffdf8]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#top" className="text-lg font-extrabold tracking-tight text-[#1f2933]">
            A-1 Roofing
          </a>
          <a
            href={phoneHref}
            className="hidden items-center gap-2 rounded-md bg-[#d96c2c] px-4 py-3 text-sm font-bold text-white shadow-sm shadow-[#d96c2c]/25 transition hover:bg-[#bf5520] sm:flex"
          >
            <PhoneIcon />
            {phone}
          </a>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden bg-[#16232e] text-white">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1635424685407-9a32190f55fb?auto=format&fit=crop&w=1800&q=75"
            alt="Roofing work on a residential roof"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#16232e] via-[#16232e]/88 to-[#16232e]/38" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[1.05fr_0.75fr] lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <h1 className="text-balance text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Get a Free Roofing Quote in Glendale, CA
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#edf3f7] sm:text-xl">
              Fast, reliable roofing & handyman services available 24/7
            </p>
            <div className="mt-6 flex flex-col gap-3 text-lg font-bold sm:flex-row sm:items-center">
              <span className="text-[#f4c86a]">Same-day service</span>
              <span className="hidden h-1 w-1 rounded-full bg-white/45 sm:block" />
              <span>Emergency repairs available now</span>
            </div>
            <a href={phoneHref} className="mt-7 block text-3xl font-black text-white sm:text-4xl">
              {phone}
            </a>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={phoneHref}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-md bg-[#d96c2c] px-7 text-base font-black text-white shadow-lg shadow-black/20 transition hover:bg-[#bf5520]"
              >
                <PhoneIcon />
                Call Now
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-white/15 bg-[#fffdf8] p-5 text-[#1f2933] shadow-2xl lg:self-end">
            <p className="text-sm font-bold uppercase tracking-wide text-[#7a5541]">Free quote request</p>
            <h2 className="mt-2 text-2xl font-black">Need roof help today?</h2>
            <p className="mt-3 text-[#5f6670]">
              Call now or send a quick message. A-1 Roofing And Handyman Repairs serves Glendale and nearby areas.
            </p>
            <div className="mt-5 grid gap-3 text-sm font-semibold text-[#33404c]">
              <div className="rounded-md bg-[#f3eadc] p-4">24/7 emergency leak repair</div>
              <div className="rounded-md bg-[#f3eadc] p-4">Roof inspections and repairs</div>
              <div className="rounded-md bg-[#f3eadc] p-4">Affordable local service</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#fffdf8] py-8">
        <div className="mx-auto grid max-w-7xl gap-3 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {trustItems.map(([title, detail], index) => (
            <div key={title} className="rounded-lg border border-[#e6dfd2] bg-white p-5">
              <div className="flex items-center gap-1 text-[#d96c2c]">
                {index === 0 && Array.from({ length: 5 }).map((_, starIndex) => <StarIcon key={starIndex} />)}
              </div>
              <p className="mt-1 text-lg font-black text-[#1f2933]">{title}</p>
              <p className="mt-1 text-sm font-medium text-[#6f7680]">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="bg-[#f7f1e8] py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-black tracking-tight text-[#1f2933] sm:text-4xl">Roofing services built around fast answers</h2>
            <p className="mt-4 text-lg leading-8 text-[#5f6670]">
              Clear repairs, practical installations, and emergency leak support for Glendale homes and properties.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map(([title, description], index) => (
              <article key={title} className="flex gap-4 rounded-lg border border-[#e1d5c2] bg-[#fffdf8] p-5 shadow-sm">
                <Icon>
                  {index === 0 && <><path d="M4 12 12 5l8 7" /><path d="M6 10v9h12v-9" /><path d="m9 17 6-6" /></>}
                  {index === 1 && <><path d="M3 12 12 4l9 8" /><path d="M5 10.5 12 5l7 5.5" /><path d="M7 12v8h10v-8" /></>}
                  {index === 2 && <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /><path d="M8 11h6" /></>}
                  {index === 3 && <><path d="M4 6h16" /><path d="M6 6v6a4 4 0 0 0 8 0V6" /><path d="M18 6v12" /></>}
                  {index === 4 && <><path d="M4 12 12 5l8 7" /><path d="M9 12h6v6H9z" /></>}
                  {index === 5 && <><path d="M13 2 4 14h7l-1 8 10-13h-7l1-7Z" /></>}
                </Icon>
                <div>
                  <h3 className="text-lg font-black text-[#1f2933]">{title}</h3>
                  <p className="mt-2 leading-7 text-[#5f6670]">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fffdf8] py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <h2 className="text-3xl font-black tracking-tight text-[#1f2933] sm:text-4xl">How it works</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {["Request a quote", "Get inspection", "We fix the issue"].map((step, index) => (
              <div key={step} className="border-l-4 border-[#d96c2c] bg-[#f7f1e8] p-6">
                <p className="text-sm font-black text-[#7a5541]">STEP {index + 1}</p>
                <h3 className="mt-2 text-xl font-black text-[#1f2933]">{step}</h3>
                <p className="mt-3 leading-7 text-[#5f6670]">
                  {index === 0 && "Call or send the form with your roofing problem and contact details."}
                  {index === 1 && "We check the roof, leak, gutter, or skylight and explain the work needed."}
                  {index === 2 && "You get reliable repair or installation work with clear communication."}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      

      <section className="bg-[#fffdf8] py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <h2 className="text-3xl font-black tracking-tight text-[#1f2933] sm:text-4xl">Customers call A-1 when the roof cannot wait</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              "Fixed my roof leak quickly even in the rain. Great service!",
              "Very professional and great pricing. Highly recommend.",
            ].map((quote) => (
              <figure key={quote} className="rounded-lg border border-[#e1d5c2] bg-[#f7f1e8] p-6">
                <div className="flex gap-1 text-[#d96c2c]" aria-label="5 star rating">
                  {Array.from({ length: 5 }).map((_, starIndex) => <StarIcon key={starIndex} />)}
                </div>
                <blockquote className="mt-4 text-xl font-bold leading-8 text-[#1f2933]">&ldquo;{quote}&rdquo;</blockquote>
                <figcaption className="mt-4 font-semibold text-[#6f7680]">Local customer</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#16232e] pb-24 pt-10 text-white sm:pb-10">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-3 lg:px-8">
          <div>
            <p className="text-xl font-black">A-1 Roofing And Handyman Repairs</p>
            <p className="mt-3 text-[#d8e0e7]">Roofing and handyman repair services in Glendale, CA.</p>
          </div>
          <div>
            <p className="font-black">Call</p>
            <a href={phoneHref} className="mt-2 block text-2xl font-black text-[#f4c86a]">{phone}</a>
          </div>
          <div>
            <p className="font-black">Address</p>
            <p className="mt-2 text-[#d8e0e7]">340 N Isabel St Apt C, Glendale, CA 91206</p>
            <p className="mt-3 text-[#d8e0e7]">Service area: Glendale and nearby areas</p>
          </div>
        </div>
      </footer>

      <a
        href={phoneHref}
        className="fixed inset-x-4 bottom-4 z-50 flex min-h-14 items-center justify-center gap-2 rounded-md bg-[#d96c2c] text-base font-black text-white shadow-2xl shadow-[#16232e]/30 sm:hidden"
      >
        <PhoneIcon />
        Call Now: {phone}
      </a>
    </main>
  );
}
