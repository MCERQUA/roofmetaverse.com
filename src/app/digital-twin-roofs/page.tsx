import type { Metadata } from "next";
import Image from "next/image";
import { Layers3, ScanLine, Glasses, GraduationCap, ArrowRight, FileClock, Ruler, ShieldCheck } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/StaggerChildren";
import { TechCard } from "@/components/ui/TechCard";
import { CaveatCallout } from "@/components/ui/CaveatCallout";
import { FAQAccordion } from "@/components/ui/FAQAccordion";

export const metadata: Metadata = {
  title: "Digital Twin Roofs, Explained",
  description:
    "A digital twin is more than a 3D scan — it's a living, updatable record of your roof. Here's what makes it different, and why that matters for claims and warranties.",
  alternates: { canonical: "/digital-twin-roofs" },
};

const TWIN_TRAITS = [
  { icon: FileClock, title: "Persistent Record", description: "Tied to one specific roof, not a generic template — referenced again and again over its lifetime." },
  { icon: Layers3, title: "Updates Over Time", description: "New measurements, repairs, or material changes can be layered onto the same underlying model." },
  { icon: Ruler, title: "Links to Material & Warranty Data", description: "Product, install date, and warranty information can attach directly to the model." },
  { icon: ShieldCheck, title: "A Lifetime Reference", description: "Useful for maintenance, resale, and any future insurance claim tied to that roof." },
];

const RELATED = [
  { icon: ScanLine, title: "Drone & 3D Roof Modeling", description: "The capture technology a digital twin is often built on.", href: "/drone-and-3d-roof-modeling" },
  { icon: Glasses, title: "AR Damage Visualization", description: "A conceptual extension of digital-twin data for in-place visualization.", href: "/ar-damage-visualization" },
  { icon: GraduationCap, title: "VR Contractor Training", description: "How immersive training is changing how roofers learn the trade.", href: "/vr-contractor-training" },
];

const FAQS = [
  {
    question: "Is a digital twin the same as a 3D model?",
    answer:
      "Related, but not identical. A one-time 3D model is a snapshot — accurate the day it's captured. A digital twin is meant to be a persistent, updatable record tied to a specific roof over time, ideally linked to material, warranty, and repair history rather than existing as a single static file.",
  },
  {
    question: "Who owns the digital twin data?",
    answer:
      "This varies by provider and contract — there's no single industry standard yet. Some contractors retain the data as part of their own records; others make it directly accessible to the homeowner. Ask your contractor directly who retains the model and whether you can get a copy.",
  },
  {
    question: "How often is a digital twin updated?",
    answer:
      "It depends entirely on the tools and provider — some are updated only after significant work (a repair or replacement), others aim for more continuous documentation. Standardized update practices are still an emerging part of the category.",
  },
];

export default function DigitalTwinPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-blueprint">
        <div className="absolute inset-0">
          <Image
            src="/images/roof-plan-to-model.jpg"
            alt="An annotated roof plan with warm copper measurement lines"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-blueprint/70" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24 sm:py-28">
          <FadeIn>
            <p className="text-sm font-medium text-blueprint-foreground/70">Home / Digital Twin Roofs</p>
            <h1 className="mt-3 font-heading text-4xl sm:text-5xl font-semibold text-blueprint-foreground">
              What Is a Digital Twin of a Roof?
            </h1>
            <p className="mt-5 text-blueprint-foreground/80 leading-relaxed max-w-2xl">
              A living, updatable record — not just a fancier photo. Here&apos;s what makes it
              different, and why that matters for claims and warranties.
            </p>
          </FadeIn>
        </div>
      </section>

      <Section band="base">
        <FadeIn className="mx-auto max-w-3xl space-y-5 text-foreground/90 leading-relaxed">
          <p>
            A <strong>digital twin</strong> is a persistent, updatable 3D data model tied to one
            specific, real roof — not a generic template, and not just a one-time drone scan. The
            distinction matters: a static 3D model is accurate the day it&apos;s captured. A
            digital twin is meant to stay current and useful for the life of that roof, layering
            in new measurements, repairs, or material changes as they happen.
          </p>
          <p>
            This is genuinely one of the newer, less standardized ideas covered on this site —
            we&apos;re being direct about that rather than overselling it as more established than
            it is.
          </p>
        </FadeIn>
      </Section>

      <Section band="clay">
        <FadeIn className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
            What Makes It a &ldquo;Twin&rdquo;
          </h2>
        </FadeIn>
        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TWIN_TRAITS.map((t) => (
            <StaggerItem key={t.title}>
              <TechCard icon={t.icon} title={t.title} description={t.description} />
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Section>

      <Section band="base">
        <FadeIn className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground text-center">
            Why It Matters for Claims &amp; Warranties
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            A persistent digital record can help document a roof&apos;s condition before a storm,
            making it easier to distinguish pre-existing wear from new damage when you file a
            claim. It can also serve as a reference for warranty compliance — proof of what
            material was installed, when, and by whom.
          </p>
          <div className="mt-6">
            <CaveatCallout
              title="Still an emerging, less standardized category"
              description="Cost, data-standardization, and industry-wide adoption are all still maturing. There's no single universal format yet, and not every contractor offers this level of ongoing documentation — ask directly what a specific provider actually delivers."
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
          <Layers3 className="mx-auto h-9 w-9 text-primary" />
          <h2 className="mt-4 font-heading text-2xl sm:text-3xl font-semibold text-foreground">
            Work With a Contractor Who Documents the Job Right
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
