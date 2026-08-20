import type { Metadata } from "next";
import Image from "next/image";
import {
  Radar,
  ScanLine,
  Layers3,
  Glasses,
  GraduationCap,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Phone,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/StaggerChildren";
import { TechCard } from "@/components/ui/TechCard";
import { FAQAccordion } from "@/components/ui/FAQAccordion";

export const metadata: Metadata = {
  title: "The Technology Reshaping Roofing",
  description:
    "A Contractors Choice Agency resource on the real technology changing roofing: drone & 3D roof modeling, digital twins, AR damage visualization, and VR contractor training.",
  alternates: { canonical: "/" },
};

const TECHNOLOGIES = [
  {
    icon: ScanLine,
    title: "Drone & 3D Roof Modeling",
    description: "Aerial capture and photogrammetry turn a roof into a precise, measurable 3D model.",
    href: "/drone-and-3d-roof-modeling",
  },
  {
    icon: Layers3,
    title: "Digital Twin Roofs",
    description: "A persistent, updatable 3D record of a specific roof — not a one-time snapshot.",
    href: "/digital-twin-roofs",
  },
  {
    icon: Glasses,
    title: "AR Damage Visualization",
    description: "Overlaying damage assessments onto a physical roof through a tablet or headset.",
    href: "/ar-damage-visualization",
  },
  {
    icon: GraduationCap,
    title: "VR Contractor Training",
    description: "Immersive training lets new roofers practice technique before climbing a real roof.",
    href: "/vr-contractor-training",
  },
];

const FAQS = [
  {
    question: "Is RoofMetaverse an actual VR product or virtual world?",
    answer:
      "No. \"RoofMetaverse\" is our own term for a real technology category — not a product, not a virtual world, and not related to NFTs or crypto. Every technology we cover (drone modeling, digital twins, AR visualization, VR training) exists and is documented today; this site explains it in plain language.",
  },
  {
    question: "How accurate is drone roof measurement, really?",
    answer:
      "Modern aerial measurement reports are generally accurate to within a few inches for most residential roofs — accurate enough for material estimates and most insurance documentation. It's not a full replacement for a physical inspection when structural issues are suspected, but for measurement and estimating, it's a mature, widely used category.",
  },
  {
    question: "Is this technology available everywhere, or just in some markets?",
    answer:
      "Drone/3D measurement and VR training are both established and broadly available. Digital twin documentation and AR damage visualization are real but earlier-stage — adoption varies more by contractor and region. We're upfront about that distinction on each technology page.",
  },
  {
    question: "Does using this technology affect my insurance claim?",
    answer:
      "Better documentation generally works in your favor. A precise 3D model or digital record of your roof's condition can make it easier to substantiate a claim and resolve disputes over scope or pre-existing damage — though it doesn't change your policy's coverage terms.",
  },
  {
    question: "How do I find a contractor who uses this technology?",
    answer:
      "Ask directly — most contractors who use drone measurement or digital documentation will say so readily. Or use our Get Matched form and we'll connect you with a vetted, insured contractor from the Contractors Choice Agency network.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-blueprint">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-drone-roof.jpg"
            alt="A drone flying over a residential roof capturing aerial imagery"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-blueprint/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-blueprint via-blueprint/40 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <FadeIn className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-blueprint-foreground/10 px-4 py-1.5 text-sm font-medium text-blueprint-foreground ring-1 ring-blueprint-foreground/20">
              <Radar className="h-4 w-4 text-accent" /> A Contractors Choice Agency resource
            </span>
            <h1 className="mt-6 font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] text-blueprint-foreground">
              The Technology Changing How Roofs Get Measured, Modeled, and Insured
            </h1>
            <p className="mt-6 text-lg text-blueprint-foreground/85 leading-relaxed max-w-xl">
              Drones, 3D models, digital twins, and VR training are real, available technologies
              reshaping roofing — not science fiction. Here&apos;s what&apos;s real, what&apos;s
              still maturing, and how it affects your next roof.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button href="/get-matched" size="lg" variant="secondary">
                Get Matched with a Tech-Forward Contractor <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href="/drone-and-3d-roof-modeling"
                size="lg"
                variant="outline"
                className="border-blueprint-foreground/30 text-blueprint-foreground hover:border-accent hover:text-accent"
              >
                See How It Works
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* WHAT IS THE ROOF METAVERSE — honest definition */}
      <Section band="blueprint" className="py-10 sm:py-12">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="font-heading text-xl sm:text-2xl font-medium text-blueprint-foreground leading-relaxed">
            &ldquo;RoofMetaverse&rdquo; is our own term for a real technology convergence —{" "}
            <span className="text-accent">not a literal virtual world, and not a product.</span>
          </p>
          <p className="mt-4 text-sm text-blueprint-foreground/70">
            Four real technologies, explained honestly: what&apos;s available today, and what&apos;s still maturing.
          </p>
        </FadeIn>
      </Section>

      {/* TECHNOLOGY GRID */}
      <Section band="base">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
            Four Technologies Reshaping Roofing
          </h2>
        </FadeIn>
        <StaggerChildren className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TECHNOLOGIES.map((tech) => (
            <StaggerItem key={tech.title}>
              <TechCard icon={tech.icon} title={tech.title} description={tech.description} href={tech.href} />
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Section>

      {/* WHY IT MATTERS FOR INSURANCE */}
      <Section band="clay">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
              Why It Matters for Insurance
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              A precise 3D model or digital record of a roof&apos;s condition makes it easier to
              substantiate a claim, document pre-existing wear versus storm damage, and resolve
              scope disputes — before they become drawn-out arguments.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              That&apos;s the real, defensible reason an insurance agency built this resource:
              better documentation technology tends to mean fewer disputes and cleaner claims for
              everyone involved.
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src="/images/annotated-roof-plan.jpg"
              alt="An annotated roof measurement plan with a tape measure"
              fill
              className="object-cover"
            />
          </FadeIn>
        </div>
      </Section>

      {/* REAL VS HYPE */}
      <Section band="base">
        <FadeIn className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
            Real vs. Hype
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            We&apos;d rather tell you what&apos;s actually available than sell you a vision.
          </p>
        </FadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <div className="rounded-xl border border-verdigris/25 bg-verdigris/5 p-6">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-verdigris" />
              <h3 className="font-heading font-semibold text-foreground">Available Today</h3>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>Drone &amp; 3D roof measurement</li>
              <li>VR contractor training</li>
              <li>Aerial measurement reports for estimates</li>
            </ul>
          </div>
          <div className="rounded-xl border border-destructive/25 bg-destructive/5 p-6">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              <h3 className="font-heading font-semibold text-foreground">Still Maturing</h3>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>AR damage visualization at scale</li>
              <li>Standardized digital twin data formats</li>
              <li>Industry-wide adoption outside early movers</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* HOW MATCHING WORKS */}
      <Section band="accent-wash">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
            How Getting Matched Works
          </h2>
        </FadeIn>
        <StaggerChildren className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <StaggerItem className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground font-heading text-xl font-semibold">1</div>
            <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">Tell Us Your Project</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">A few quick details about your roof and location.</p>
          </StaggerItem>
          <StaggerItem className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground font-heading text-xl font-semibold">2</div>
            <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">Matched With a Tech-Forward, Insured Contractor</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">From CCA&apos;s vetted roofing-contractor network.</p>
          </StaggerItem>
          <StaggerItem className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground font-heading text-xl font-semibold">3</div>
            <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">You Choose</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">No obligation. You stay in control of the decision.</p>
          </StaggerItem>
        </StaggerChildren>
      </Section>

      {/* FAQ */}
      <Section band="clay">
        <FadeIn className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
            Frequently Asked Questions
          </h2>
        </FadeIn>
        <FAQAccordion items={FAQS} />
      </Section>

      {/* FINAL CTA */}
      <Section band="blueprint" className="text-center">
        <FadeIn className="mx-auto max-w-2xl">
          <ShieldCheck className="mx-auto h-10 w-10 text-accent" />
          <h2 className="mt-4 font-heading text-3xl sm:text-4xl font-semibold text-blueprint-foreground">
            Ready to Hire a Tech-Forward Contractor?
          </h2>
          <p className="mt-4 text-blueprint-foreground/75 leading-relaxed">
            Tell us about your project and we&apos;ll match you with a vetted, insured roofing
            contractor — no cost, no obligation.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/get-matched" size="lg" variant="secondary" icon={ArrowRight}>
              Get Matched
            </Button>
            <Button
              href="tel:+18449675247"
              size="lg"
              variant="outline"
              className="border-blueprint-foreground/30 text-blueprint-foreground hover:border-accent hover:text-accent"
              icon={Phone}
            >
              Call 844-967-5247
            </Button>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
