import type { Metadata } from "next";
import Image from "next/image";
import { GraduationCap, ScanLine, Layers3, Glasses, ArrowRight, CheckCircle2 } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/StaggerChildren";
import { TechCard } from "@/components/ui/TechCard";
import { FAQAccordion } from "@/components/ui/FAQAccordion";

export const metadata: Metadata = {
  title: "VR Contractor Training in Roofing",
  description:
    "Virtual reality is already training roofers on real techniques before they ever climb a ladder. Here's how it works and why it's spreading.",
  alternates: { canonical: "/vr-contractor-training" },
};

const RELATED = [
  { icon: ScanLine, title: "Drone & 3D Roof Modeling", description: "The measurement technology reshaping how roofs get estimated.", href: "/drone-and-3d-roof-modeling" },
  { icon: Layers3, title: "Digital Twin Roofs", description: "A persistent, updatable 3D record tied to a specific roof.", href: "/digital-twin-roofs" },
  { icon: Glasses, title: "AR Damage Visualization", description: "A more speculative, early-stage extension of this technology.", href: "/ar-damage-visualization" },
];

const FAQS = [
  {
    question: "Is VR training replacing hands-on training?",
    answer:
      "No — it's a supplement, not a replacement. VR lets a trainee practice technique, sequencing, and safety scenarios repeatedly in a controlled, risk-free environment before or alongside real job-site work. Actual roofing still requires hands-on, supervised experience.",
  },
  {
    question: "How much does it cost a contractor to adopt VR training?",
    answer:
      "Costs vary significantly depending on whether a contractor builds their own program or partners with an existing manufacturer/training-provider partnership. Larger organizations with manufacturer partnerships have publicly discussed their investment; smaller contractors more often access VR training through a partner program rather than building one independently.",
  },
];

export default function VRTrainingPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-blueprint">
        <div className="absolute inset-0">
          <Image
            src="/images/contractor-training-session.jpg"
            alt="A roofing crew in a training session"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-blueprint/70" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24 sm:py-28">
          <FadeIn>
            <p className="text-sm font-medium text-blueprint-foreground/70">Home / VR Contractor Training</p>
            <h1 className="mt-3 font-heading text-4xl sm:text-5xl font-semibold text-blueprint-foreground">
              Why VR Training Is Changing How Roofers Learn the Trade
            </h1>
            <p className="mt-5 text-blueprint-foreground/80 leading-relaxed max-w-2xl">
              Already in use, already documented — here&apos;s how immersive training actually
              works and why it&apos;s spreading.
            </p>
          </FadeIn>
        </div>
      </section>

      <Section band="base">
        <FadeIn className="mx-auto max-w-3xl space-y-5 text-foreground/90 leading-relaxed">
          <p>
            VR trade training puts a new roofer inside a simulated job site — a headset and
            controllers replace a real roof, but the technique, sequencing, and decision-making
            being practiced are the same. A trainee can run through fall-protection setup,
            material handling, or an installation sequence as many times as it takes, without the
            real-world cost or risk of a mistake on an actual roof.
          </p>
          <p>
            This is genuinely established technology in the roofing industry. Owens Corning
            University has publicly discussed a VR training partnership with PIXO VR, covered
            directly by trade press like Roofing Contractor magazine — a real, documented example
            of a major roofing manufacturer building immersive training into its contractor
            education program.
          </p>
        </FadeIn>
      </Section>

      <Section band="clay">
        <FadeIn className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground text-center">
            How It Works
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            A trainee practices a technique or safety scenario inside a simulated environment —
            repeatable, low-stakes, and consistent every time. That consistency is the real value:
            a new hire can rehearse a specific sequence dozens of times before ever performing it
            on a real job, which is difficult to replicate through observation alone.
          </p>
          <div className="mt-6 flex items-center gap-2 justify-center text-sm font-medium text-verdigris">
            <CheckCircle2 className="h-5 w-5" /> Available today — an established training category, not speculative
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
          <GraduationCap className="mx-auto h-9 w-9 text-primary" />
          <h2 className="mt-4 font-heading text-2xl sm:text-3xl font-semibold text-foreground">
            Work With a Contractor Who Invests in Their Crew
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
