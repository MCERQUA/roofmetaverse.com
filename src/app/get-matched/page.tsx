import type { Metadata } from "next";
import { Radar, Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/StaggerChildren";
import { LeadForm } from "@/components/forms/LeadForm";
import { PHONE_DISPLAY, PHONE_TEL, EMAIL, HQ_ADDRESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Get Matched With a Tech-Forward, Insured Roofing Contractor",
  description:
    "Tell us about your project. We'll connect you with a licensed, insured roofing contractor from the Contractors Choice Agency network who documents the job right.",
  alternates: { canonical: "/get-matched" },
};

const STEPS = [
  { title: "You Submit", description: "A few quick details about your roofing project and location." },
  { title: "CCA Reviews & Matches", description: "We match you with a vetted, insured roofing contractor from our network." },
  { title: "The Contractor Contacts You", description: "You decide whether to move forward — no pressure, no obligation." },
];

export default function GetMatchedPage() {
  return (
    <>
      <Section band="blueprint" className="pb-12">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-blueprint-foreground/10 px-4 py-1.5 text-sm font-medium text-blueprint-foreground ring-1 ring-blueprint-foreground/20">
            <Radar className="h-4 w-4 text-accent" /> Free. No obligation.
          </span>
          <h1 className="mt-6 font-heading text-4xl sm:text-5xl font-semibold text-blueprint-foreground">
            Get Matched With a Tech-Forward, Insured Roofing Contractor
          </h1>
          <p className="mt-5 text-blueprint-foreground/80 leading-relaxed">
            Every contractor in our network is licensed and insured — and increasingly, that
            means better documentation of your project too.
          </p>
        </FadeIn>
      </Section>

      <Section band="base" className="pt-0 -mt-8">
        <FadeIn className="mx-auto max-w-2xl rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-md">
          <LeadForm />
        </FadeIn>
      </Section>

      <Section band="clay">
        <FadeIn className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="font-heading text-3xl font-semibold text-foreground">What Happens Next</h2>
        </FadeIn>
        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {STEPS.map((step, i) => (
            <StaggerItem key={step.title} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground font-heading text-xl font-semibold">
                {i + 1}
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Section>

      <Section band="base">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-semibold text-foreground">
            Why Our Network Is Different
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Every contractor we match you with is already licensed and insured. Many are also
            adopting the documentation technology this site covers — accurate measurements,
            clear records — which means fewer disputes if you ever need to file a claim.
          </p>
          <ul className="mt-6 inline-flex flex-col gap-2 text-left">
            <li className="flex items-center gap-2 text-sm text-foreground">
              <CheckCircle2 className="h-4 w-4 text-verdigris shrink-0" /> License verified before you ever hear from them
            </li>
            <li className="flex items-center gap-2 text-sm text-foreground">
              <CheckCircle2 className="h-4 w-4 text-verdigris shrink-0" /> General liability &amp; workers&apos; comp confirmed
            </li>
            <li className="flex items-center gap-2 text-sm text-foreground">
              <CheckCircle2 className="h-4 w-4 text-verdigris shrink-0" /> You still make the final call — no obligation to hire
            </li>
          </ul>
        </FadeIn>
      </Section>

      <Section band="blueprint" className="text-center">
        <FadeIn className="mx-auto max-w-xl">
          <h2 className="font-heading text-2xl font-semibold text-blueprint-foreground">
            Prefer to talk it through first?
          </h2>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-6 text-blueprint-foreground/90 text-sm">
            <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-2 hover:text-accent cursor-pointer">
              <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
            </a>
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 hover:text-accent cursor-pointer">
              <Mail className="h-4 w-4" /> {EMAIL}
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> {HQ_ADDRESS}
            </span>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
