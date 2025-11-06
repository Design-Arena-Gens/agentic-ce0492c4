import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Studio Horizon. Share project details and we’ll schedule an intro call.",
};

export default function ContactPage() {
  return (
    <div className="grid gap-16 lg:grid-cols-[minmax(0,0.8fr),minmax(0,1fr)] lg:items-start lg:gap-20">
      <section className="space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-neutral-500">
          Let’s collaborate
        </p>
        <h1 className="text-4xl font-semibold text-neutral-900 sm:text-5xl">
          Tell us about your next project.
        </h1>
        <p className="text-base leading-relaxed text-neutral-600 sm:text-lg">
          Share timeline, goals, and reference points. We’ll respond within two
          business days to schedule a discovery call and confirm availability. If
          you prefer email, reach out at{" "}
          <a
            href="mailto:hello@studiohorizon.com"
            className="text-[color:var(--accent)] underline decoration-from-font underline-offset-4"
          >
            hello@studiohorizon.com
          </a>
          .
        </p>

        <div className="grid gap-6 rounded-3xl border border-neutral-200 bg-white/80 p-8 text-sm text-neutral-600 shadow-sm backdrop-blur">
          <h2 className="text-base font-semibold uppercase tracking-[0.3em] text-neutral-500">
            Project FAQs
          </h2>
          <div>
            <p className="font-semibold text-neutral-900">
              Typical engagement length
            </p>
            <p className="mt-2 leading-relaxed">
              Most collaborations run 6–12 weeks with options for ongoing design
              system support and content retainers.
            </p>
          </div>
          <div>
            <p className="font-semibold text-neutral-900">
              Ideal project kickoff
            </p>
            <p className="mt-2 leading-relaxed">
              We usually book projects 4–6 weeks in advance. Larger initiatives
              are scheduled quarterly.
            </p>
          </div>
          <div>
            <p className="font-semibold text-neutral-900">
              Collaboration tools
            </p>
            <p className="mt-2 leading-relaxed">
              Expect structured milestones via Notion, design reviews in Figma,
              and transparent progress updates each week.
            </p>
          </div>
        </div>
      </section>

      <ContactForm />
    </div>
  );
}
