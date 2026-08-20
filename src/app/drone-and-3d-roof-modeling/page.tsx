import type { Metadata } from "next";
import Image from "next/image";
import { ScanLine, Camera, Layers3, Ruler, ArrowRight, Glasses, GraduationCap } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/StaggerChildren";
import { ChecklistItem } from "@/components/ui/ChecklistItem";
import { TechCard } from "@/components/ui/TechCard";
import { CaveatCallout } from "@/components/ui/CaveatCallout";
import { FAQAccordion } from "@/components/ui/FAQAccordion";

export const metadata: Metadata = {
  title: "Drone & 3D Roof Modeling, Explained",
  description:
    "How drone photogrammetry turns a roof into an accurate, measurable 3D model — the real process, real accuracy, and real limitations.",
  alternates: { canonical: "/drone-and-3d-roof-modeling" },
};

const STEPS = [
  { title: "Drone Captures Overlapping Aerial Photos", description: "A drone flies a preset pattern over the roof, capturing dozens of overlapping photos from multiple angles." },
  { title: "Software Stitches a Point Cloud", description: "Photogrammetry software matches shared points across photos to build a 3D point cloud of the roof surface." },
  { title: "Point Cloud Becomes a Measured Model", description: "The point cloud is converted into a dimensional 3D model with precise edge, slope, and area measurements." },
  { title: "Contractor Generates an Estimate", description: "The model feeds directly into material takeoffs and a written estimate — no manual tape-measure climb required." },
];

const RELATED = [
  { icon: Layers3, title: "Digital Twin Roofs", description: "A persistent, updatable record built on this same kind of measurement data.", href: "/digital-twin-roofs" },
  { icon: Glasses, title: "AR Damage Visualization", description: "An early-stage extension of this technology for visualizing damage in place.", href: "/ar-damage-visualization" },
  { icon: GraduationCap, title: "VR Contractor Training", description: "How immersive training is changing how roofers learn the trade.", href: "/vr-contractor-training" },
];

const FAQS = [
  {
    question: "Can I inspect my roof with a drone?",
    answer:
      "Yes — many roofing contractors and independent inspection services now offer drone-based aerial capture as a standard part of an estimate or inspection, especially for steep or hard-to-access roofs.",
  },
  {
    question: "How much is a drone roof inspection?",
    answer:
      "Pricing varies widely by market and provider — some contractors include it free as part of an estimate, while standalone aerial measurement reports from third-party services typically run in the range of a modest add-on fee. Ask your contractor directly what's included.",
  },
  {
    question: "Are drone roof inspections accurate?",
    answer:
      "For measurements — area, pitch, edges — yes, generally accurate to within a few inches on most residential roofs, which is precise enough for material estimates and much insurance documentation. For assessing material condition or subtle structural issues, a drone photo is a strong starting point but doesn't fully replace a human inspector's judgment up close.",
  },
  {
    question: "Is a drone roof survey worth it?",
    answer:
      "For most homeowners, yes — it's faster, safer (no one has to climb a steep roof), and produces a documented measurement record you can reference later, including for insurance claims.",
  },
];

export default function DroneModelingPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-blueprint">
        <div className="absolute inset-0">
          <Image
            src="/images/drone-closeup-flight.jpg"
            alt="A drone in flight above a residential neighborhood at golden hour"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-blueprint/70" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24 sm:py-28">
          <FadeIn>
            <p className="text-sm font-medium text-blueprint-foreground/70">Home / Drone &amp; 3D Roof Modeling</p>
            <h1 className="mt-3 font-heading text-4xl sm:text-5xl font-semibold text-blueprint-foreground">
              How Drones Turn a Roof Into a 3D Model
            </h1>
            <p className="mt-5 text-blueprint-foreground/80 leading-relaxed max-w-2xl">
              The real process behind aerial measurement — how it works, how accurate it is, and
              where it still has limits.
            </p>
          </FadeIn>
        </div>
      </section>

      <Section band="base">
        <FadeIn className="mx-auto max-w-3xl space-y-5 text-foreground/90 leading-relaxed">
          <p>
            Drone roof scanning uses <strong>photogrammetry</strong> — the science of extracting
            3D measurements from overlapping 2D photographs. A drone flies a preset grid pattern
            over a roof, capturing dozens of high-resolution images from slightly different
            angles. Software then identifies shared reference points across those images and
            triangulates their position in 3D space, building a precise digital model of the
            roof&apos;s exact shape, slope, and dimensions.
          </p>
          <p>
            This is a mature, widely used category — companies like EagleView, Hover, and
            DroneDeploy have built established software products around exactly this workflow for
            the roofing and construction industry. It&apos;s not experimental technology; it&apos;s
            a standard part of how many roofing estimates get built today.
          </p>
        </FadeIn>
      </Section>

      <Section band="clay">
        <FadeIn className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
            How It Works
          </h2>
        </FadeIn>
        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {STEPS.map((step, i) => (
            <StaggerItem key={step.title}>
              <ChecklistItem number={i + 1} title={step.title} description={step.description} />
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Section>

      <Section band="base">
        <FadeIn className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground text-center">
            Accuracy &amp; Limitations
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            For measurement — roof area, pitch, edge lengths — drone-based models are generally
            accurate to within a few inches on most residential roofs, which is precise enough for
            material estimates and much of what insurance documentation requires. Whether a
            specific insurer accepts a drone-based measurement report varies by company, but it&apos;s
            an increasingly common and accepted practice.
          </p>
          <div className="mt-6">
            <CaveatCallout
              title="Where it doesn't replace a human inspector"
              description="A drone photo is an excellent starting point for assessing material condition and structural concerns, but it doesn't fully replace a trained inspector's up-close judgment — particularly for subtle damage or issues hidden under existing material."
            />
          </div>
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
          <ScanLine className="mx-auto h-9 w-9 text-primary" />
          <h2 className="mt-4 font-heading text-2xl sm:text-3xl font-semibold text-foreground">
            Work With a Contractor Who Uses Modern Measurement Tech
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
