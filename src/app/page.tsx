import { ArchitecturalSeries } from "@/components/ArchitecturalSeries"
import { ContactForm } from "@/components/ContactForm"
import { HeroText } from "@/components/HeroText"
import { ImmersiveBackground } from "@/components/ImmersiveBackground"
import { Reveal } from "@/components/Reveal"
import { SiteNav } from "@/components/SiteNav"
import { Stats, type Stat } from "@/components/Stats"
import { TransactionCards, type Deal } from "@/components/TransactionCards"

const transactions: Deal[] = [
  { logo: "/Deals/Monarch.png", alt: "Monarch Mental Health Group", type: "Rights Issue", year: "2024" },
  {
    logo: "/Deals/Wyntec.png",
    alt: "Wyntec",
    type: "has been acquired by",
    counter: "/Deals/Canary.png",
    counterAlt: "Canary Technology Solutions",
    year: "2024",
  },
  { logo: "/Deals/PowerPlay.png", alt: "PowerPlay", type: "Strategic Advice", year: "2025" },
  {
    logo: "/Deals/Eureka.png",
    alt: "Eureka Pet Co.",
    type: "has acquired",
    counter: "/Deals/MRPF.png",
    counterAlt: "Murray River Pet Food",
    year: "2025",
  },
  {
    logo: "/Deals/Measurem.png",
    alt: "Measurem",
    type: "has raised capital from",
    counter: "/Deals/Aura.png",
    counterAlt: "Aura Group",
    year: "2026",
  },
]

const stats: Stat[] = [
  { value: 50, suffix: "+", label: "Deals advised" },
  { value: 5, prefix: "$", suffix: "b+", label: "Deal value" },
  { value: 15, suffix: "+", label: "Years of experience" },
  { value: 5, suffix: "+", label: "Industry sectors" },
]

const advisoryServices = [
  {
    title: "Mergers & acquisitions",
    body: "Senior-led advice across acquisitions and divestments, from the first strategic question through to completion.",
  },
  {
    title: "Capital raisings",
    body: "Clear advice on capital structure, investor engagement and the transaction process required to fund the next stage.",
  },
  {
    title: "Industry roll-ups & strategic advice",
    body: "Commercial judgement for consolidation, ownership, growth and the decisions that shape long-term enterprise value.",
  },
]

// schema.org description of the firm for search engines and AI assistants.
// Services are derived from `advisoryServices` so the two never drift apart.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://www.mirascapital.com/#organization",
      name: "Miras Capital",
      url: "https://www.mirascapital.com/",
      logo: "https://www.mirascapital.com/android-chrome-512x512.png",
      image: "https://www.mirascapital.com/miras-cover-art.png",
      description:
        "Miras Capital is an independent advisory and investment firm based in Sydney, specialising in mergers and acquisitions, capital raisings, industry roll-ups and strategic advisory services for businesses across Australia. It advises founder-owned and family businesses, private equity and listed companies on transactions from $10m to $1bn in enterprise value.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sydney",
        addressRegion: "NSW",
        addressCountry: "AU",
      },
      areaServed: { "@type": "Country", name: "Australia" },
      employee: {
        "@type": "Person",
        "@id": "https://www.mirascapital.com/#nihat-engel",
        name: "Nihat Engel",
        sameAs: ["https://www.linkedin.com/in/nihatengel/"],
        worksFor: { "@id": "https://www.mirascapital.com/#organization" },
      },
      knowsAbout: [
        "Mergers and acquisitions",
        "Capital raising",
        "Industry roll-ups",
        "Strategic advisory",
        "Divestments",
        "Technology",
        "Healthcare",
        "Consumer",
        "Business services",
        "General industrials",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Advisory services",
        itemListElement: advisoryServices.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.body,
            provider: { "@id": "https://www.mirascapital.com/#organization" },
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.mirascapital.com/#website",
      url: "https://www.mirascapital.com/",
      name: "Miras Capital",
      inLanguage: "en-AU",
      publisher: { "@id": "https://www.mirascapital.com/#organization" },
    },
  ],
}

export default function Home() {
  return (
    <main className="relative overflow-clip bg-ink text-cloud">
      <script
        type="application/ld+json"
        // Escape "<" so the JSON can never close the script tag early.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <SiteNav />
      <ImmersiveBackground />

      <section id="top" className="relative z-10 min-h-[100dvh] px-5 pb-10 pt-20 sm:px-8 sm:pb-12 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <HeroText />
        </div>
      </section>

      <section id="about" className="relative z-10 bg-ink px-5 py-28 sm:px-8 sm:py-36 lg:px-12 lg:py-44">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <p className="mb-8 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-accent">
                About Miras
              </p>
              <h2 className="max-w-[13ch] font-serif text-[3.3rem] leading-[1.04] tracking-[-0.01em] text-balance sm:text-[5rem] lg:text-[6.9rem]">
                Independent advice. Aligned interests.
              </h2>
            </div>
            <div className="flex flex-col justify-end lg:col-span-4 lg:col-start-9 lg:pb-2">
              <p className="text-[1.05rem] leading-[1.7] tracking-[-0.005em] text-cloud/72 sm:text-xl">
                We work alongside business owners, boards and investors when the decisions carry lasting consequences, bringing senior attention, commercial judgement and an investor mindset to every engagement.
              </p>
              <p className="mt-7 text-[1.05rem] leading-[1.7] tracking-[-0.005em] text-cloud/72 sm:text-xl">
                Our advice is shaped around each business and its ambitions, with experienced involvement from the first strategic question through to completion. We advise on transactions from $10m to $1bn in enterprise value across technology, healthcare, consumer, business services and general industrials.
              </p>
            </div>
          </Reveal>

          <Stats stats={stats} />
        </div>
      </section>

      <section className="relative z-10 bg-ink px-5 pb-28 sm:px-8 sm:pb-36 lg:px-12 lg:pb-44">
        <div className="mx-auto grid max-w-[1440px] gap-12 border-t border-cloud/12 pt-10 lg:grid-cols-12 lg:gap-8 lg:pt-14">
          <Reveal className="relative min-h-[430px] overflow-hidden sm:min-h-[600px] lg:col-span-6 lg:min-h-[720px]">
            <ArchitecturalSeries />
          </Reveal>

          <div className="lg:col-span-5 lg:col-start-8 lg:pt-14">
            <Reveal>
              <h2 className="max-w-[13ch] font-serif text-[2.5rem] leading-[1.05] tracking-[-0.01em] text-balance sm:text-[4.1rem]">
                <span className="whitespace-nowrap">Senior-led</span> advice. Investor mindset.
              </h2>
              <p className="mt-8 max-w-[38rem] text-[1.05rem] leading-[1.7] tracking-[-0.005em] text-cloud/68 sm:text-[1.2rem]">
                We bring direct, experienced judgement to consequential business decisions. Every engagement is shaped around the opportunity, never a standard template. Our clients include founder-owned and family businesses, private equity and listed companies.
              </p>
            </Reveal>

            <div className="mt-14">
              {advisoryServices.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.06}>
                  <article className="capability-row border-t border-cloud/12 py-8 sm:grid sm:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)] sm:gap-12 lg:py-9">
                    <h3 className="font-serif text-[1.65rem] leading-[1.08] tracking-[-0.012em] text-cloud/92 sm:text-[1.9rem]">
                      {item.title}
                    </h3>
                    <p className="mt-4 max-w-[42ch] text-[0.94rem] leading-[1.65] tracking-[-0.005em] text-cloud/62 sm:mt-0 sm:pt-1 sm:text-[0.98rem]">
                      {item.body}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="transactions" className="relative z-10 bg-smoke px-5 py-28 sm:px-8 sm:py-36 lg:px-12 lg:py-44">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="mb-8 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-accent">
                Selected experience
              </p>
              <h2 className="max-w-[12ch] font-serif text-[3.3rem] leading-[1.05] tracking-[-0.01em] text-balance sm:text-[5rem]">
                Recent transactions.
              </h2>
            </div>
            <p className="max-w-md self-end text-[1.05rem] leading-[1.7] tracking-[-0.005em] text-cloud/62 sm:text-xl lg:col-span-3 lg:col-start-10">
              Selected work across mergers and acquisitions, capital raisings and strategic advice.
            </p>
          </Reveal>

          <TransactionCards transactions={transactions} />
        </div>
      </section>

      <section className="relative z-10 bg-ink px-5 py-28 sm:px-8 sm:py-36 lg:px-12 lg:py-44">
        <div className="mx-auto max-w-[1440px] border-y border-cloud/12 py-10 sm:py-14 lg:py-20">
          <Reveal>
            <h2 className="max-w-[16ch] font-serif text-[3.6rem] leading-[0.98] tracking-[-0.015em] text-balance sm:text-[5.8rem] lg:text-[7.4rem]">
              Advice built around the outcome.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-8 border-t border-cloud/12 pt-10 sm:mt-20 sm:grid-cols-2 sm:gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-8 lg:pt-12">
            <Reveal className="sm:max-w-[34rem] lg:col-span-4 lg:col-start-2">
              <p className="text-[1.05rem] leading-[1.7] tracking-[-0.005em] text-cloud/72 sm:text-xl">
              We prioritise aligned interests and long-term trusted-advisor partnerships.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="sm:max-w-[34rem] lg:col-span-4 lg:col-start-7">
              <p className="text-[1.05rem] leading-[1.7] tracking-[-0.005em] text-cloud/72 sm:text-xl">
              Our flexible fee structures often include equity participation, keeping our interests connected to the value created beyond a transaction.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="contact" className="relative z-10 bg-smoke px-5 pt-28 sm:px-8 sm:pt-36 lg:px-12 lg:pt-44">
        <div className="mx-auto grid max-w-[1440px] gap-16 border-b border-cloud/12 pb-28 lg:grid-cols-12 lg:gap-8 lg:pb-36">
          <Reveal className="lg:col-span-6">
            <h2 className="max-w-[10ch] font-serif text-[3.3rem] leading-[1.05] tracking-[-0.01em] text-balance sm:text-[5rem]">
              Your first move shapes the game.
            </h2>
            <p className="mt-9 max-w-sm text-[1.05rem] leading-[1.7] tracking-[-0.005em] text-cloud/70 sm:text-xl">
              Tell us your goals, and together we&apos;ll help you make them happen.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8 lg:pt-4">
            <ContactForm />
          </Reveal>
        </div>

        <footer className="mx-auto flex max-w-[1440px] flex-col gap-5 py-8 text-xs text-cloud/62 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Miras Capital</span>
          <div className="flex gap-6">
            <a href="#top" className="transition-colors duration-200 hover:text-cloud">Back to top</a>
          </div>
        </footer>
      </section>
    </main>
  )
}
