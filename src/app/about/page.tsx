import type { Metadata } from "next";
import Image from "next/image";
import { Radar, Users, Handshake, ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";

export const metadata: Metadata = {
  title: "About RoofMetaverse",
  description:
    "Why Contractors Choice Agency built a resource explaining the real technology reshaping roofing — and how the vetted-contractor matching network works.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-blueprint">
        <div className="absolute inset-0">
          <Image
            src="/images/roofer-tablet-model.jpg"
            alt="A roofing contractor reviewing a tablet on a job site"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-blueprint/70" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24 sm:py-28 text-center">
          <FadeIn>
            <p className="text-sm font-medium text-blueprint-foreground/70">Home / About</p>
            <h1 className="mt-3 font-heading text-4xl sm:text-5xl font-semibold text-blueprint-foreground">
              Why We Built RoofMetaverse
            </h1>
          </FadeIn>
        </div>
      </section>

      <Section band="base">
        <FadeIn className="mx-auto max-w-3xl space-y-6 text-foreground/90 leading-relaxed">
          <p>
            &quot;RoofMetaverse&quot; is our own term — not an industry standard, and not a
            literal virtual world. We coined it because there wasn&apos;t a single word for what
            we kept seeing: drones capturing precise roof measurements, 3D models replacing
            tape-measure guesswork, and training tools that let a new roofer practice before they
            ever climb a real roof. Four real, separate technologies, converging on the same
            trade at the same time.
          </p>
          <p>
            Contractors Choice Agency insures roofing contractors for a living. That vantage
            point means we see which tools actually change outcomes — fewer measurement disputes,
            better-documented claims, safer-trained crews — and which are still more promise than
            product. RoofMetaverse is our attempt to explain that honestly, technology by
            technology, without the hype a name like this could easily invite.
          </p>
        </FadeIn>
      </Section>

      <Section band="clay">
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground text-center">
              What We Believe
            </h2>
          </FadeIn>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <FadeIn delay={0.05} className="text-center">
              <Radar className="mx-auto h-9 w-9 text-verdigris" />
              <h3 className="mt-3 font-heading font-semibold text-foreground">Real Over Hype</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                We separate what&apos;s available today from what&apos;s still maturing — on
                every page, not just this one.
              </p>
            </FadeIn>
            <FadeIn delay={0.1} className="text-center">
              <Users className="mx-auto h-9 w-9 text-verdigris" />
              <h3 className="mt-3 font-heading font-semibold text-foreground">No Vendor Pitch</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                We explain the technology categories, not sell any single company&apos;s
                software.
              </p>
            </FadeIn>
            <FadeIn delay={0.15} className="text-center">
              <Handshake className="mx-auto h-9 w-9 text-verdigris" />
              <h3 className="mt-3 font-heading font-semibold text-foreground">Real Accountability</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Contractors in our matching network already carry verified licensing and
                insurance documentation.
              </p>
            </FadeIn>
          </div>
        </div>
      </Section>

      <Section band="base">
        <FadeIn className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground">
            How the Matching Network Works
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            When you submit a project through{" "}
            <a href="/get-matched" className="text-primary underline underline-offset-2">
              Get Matched
            </a>
            , our team — licensed insurance professionals who review contractor coverage for a
            living — connects you with a roofing contractor from CCA&apos;s network whose license
            and insurance documentation we&apos;ve already reviewed. You&apos;re never obligated
            to hire anyone we introduce you to.
          </p>
        </FadeIn>
      </Section>

      <Section band="blueprint" className="text-center">
        <FadeIn className="mx-auto max-w-xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-blueprint-foreground">
            Ready to hire with confidence?
          </h2>
          <Button href="/get-matched" variant="secondary" size="lg" className="mt-6" icon={ArrowRight}>
            Get Matched with a Tech-Forward Contractor
          </Button>
        </FadeIn>
      </Section>
    </>
  );
}
