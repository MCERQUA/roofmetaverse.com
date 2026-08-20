import type { Metadata } from "next";
import Image from "next/image";
import { Glasses, ScanLine, Layers3, GraduationCap, ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/StaggerChildren";
import { TechCard } from "@/components/ui/TechCard";
import { CaveatCallout } from "@/components/ui/CaveatCallout";
import { FAQAccordion } from "@/components/ui/FAQAccordion";

export const metadata: Metadata = {
  title: "AR Roof Damage Visualization, Honestly Explained",
  description:
    "Augmented reality could let adjusters and homeowners see storm damage overlaid on a real roof. Here's what's real today, and what's still on the horizon.",
  alternates: { canonical: "/ar-damage-visualization" },
};

const RELATED = [
  { icon: ScanLine, title: "Drone & 3D Roof Modeling", description: "The established measurement technology AR visualization would build on.", href: "/drone-and-3d-roof-modeling" },
  { icon: Layers3, title: "Digital Twin Roofs", description: "The persistent data model that would power a future AR overlay.", href: "/digital-twin-roofs" },
  { icon: GraduationCap, title: "VR Contractor Training", description: "A more mature immersive technology already in use today.", href: "/vr-contractor-training" },
];

const FAQS = [
  {
    question: "Is AR damage visualization available today?",
    answer:
      "In pockets — early pilot use by some software vendors and forward-leaning contractors — but it is not yet a mainstream part of most roofing estimates or insurance claims workflows. We're covering it because the underlying idea is real and worth understanding, not because it's something you should expect to encounter on your next roof project.",
  },
  {
    question: "How is this different from a digital twin?",
    answer:
      "A digital twin is the underlying data — a persistent 3D record of the roof. AR damage visualization is one potential way to USE that data: overlaying it live, through a phone or tablet camera, onto the physical roof in front of you. The data model is the more established piece; the AR overlay experience is the newer, less common part.",
  },
];

export default function ARVisualizationPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-blueprint">
        <div className="absolute inset-0">
          <Image
            src="/images/roof-inspection-closeup.jpg"
            alt="A close-up hand inspection of roof shingles"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-blueprint/70" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24 sm:py-28">
          <FadeIn>
            <p className="text-sm font-medium text-blueprint-foreground/70">Home / AR Damage Visualization</p>
            <h1 className="mt-3 font-heading text-4xl sm:text-5xl font-semibold text-blueprint-foreground">
              AR Damage Visualization: Where the Technology Stands Today
            </h1>
            <p className="mt-5 text-blueprint-foreground/80 leading-relaxed max-w-2xl">
              The most speculative of the four technologies we cover — and the one where honesty
              matters most.
            </p>
          </FadeIn>
        </div>
      </section>

      <Section band="base">
        <FadeIn className="mx-auto max-w-3xl space-y-5 text-foreground/90 leading-relaxed">
          <p>
            In concept, <strong>AR damage visualization</strong> means pointing a phone, tablet, or
            headset camera at a roof and seeing a digital overlay — measurements, flagged damage
            areas, or a comparison against a prior scan — superimposed directly on the physical
            surface in real time. It&apos;s the kind of application that could make sense once
            drone measurement and digital-twin data become common enough to feed it.
          </p>
          <p>
            We&apos;re giving this page real space on the site not because it&apos;s widespread
            today, but because it&apos;s the most honest test of whether this site tells the
            truth about technology maturity — which is the whole point of RoofMetaverse.
          </p>
        </FadeIn>
      </Section>

      <Section band="clay">
        <FadeIn className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground text-center">
            How It Would Work
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Conceptually: a camera feed from a phone or tablet is matched in real time against
            existing measurement or digital-twin data for that roof. A damage-assessment layer —
            highlighted areas, annotations, measurements — is then rendered on top of the live
            camera view, so an adjuster or contractor can see the digital record and the physical
            roof at the same time, in the same field of view.
          </p>
        </FadeIn>
      </Section>

      <Section band="base">
        <FadeIn className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground text-center">
            Where It Stands Today
          </h2>
          <div className="mt-6">
            <CaveatCallout
              title="Early-stage — not yet mainstream"
              description="AR damage visualization exists in pilot programs and early software experiments, but it has not become a standard part of roofing estimates or insurance claims workflows. If a contractor or adjuster tells you this is a normal, expected part of the process today, that claim is ahead of where the industry broadly stands."
            />
          </div>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            The building blocks — accurate drone measurement and persistent digital-twin data —
            are real and increasingly common. The AR visualization layer on top of them is the
            part still catching up.
          </p>
        </FadeIn>
      </Section>

      <Section band="clay">
        <FadeIn className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="font-heading text-3xl font-semibold text-foreground">Related Technology</h2>
        </FadeIn>
        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {RELATED.map((r) => (
            <StaggerItem key={r.title}>
              <TechCard icon={r.icon} title={r.title} description={r.description} href={r.href} />
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Section>

      <Section band="accent-wash" className="text-center">
        <FadeIn className="mx-auto max-w-xl">
          <Glasses className="mx-auto h-9 w-9 text-primary" />
          <h2 className="mt-4 font-heading text-2xl sm:text-3xl font-semibold text-foreground">
            Skip the Hype — Work With a Contractor Who Documents the Job Right Today
          </h2>
          <Button href="/get-matched" className="mt-6" icon={ArrowRight}>
            Get Matched with a Tech-Forward Contractor
          </Button>
        </FadeIn>
      </Section>

      <Section band="base">
        <FadeIn className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="font-heading text-3xl font-semibold text-foreground">FAQ</h2>
        </FadeIn>
        <FAQAccordion items={FAQS} />
      </Section>
    </>
  );
}
