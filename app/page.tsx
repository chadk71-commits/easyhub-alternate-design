import Header from "@/components/Header";
import SignIn from "@/components/SignIn";
import PillarSection, { PillarIcon, type Pillar } from "@/components/PillarSection";
import Reveal from "@/components/Reveal";
import Footer from "@/components/Footer";

// The six names come from the live site. The descriptions and item lists are placeholders to edit.
const pillars: { id: Pillar; title: string; body: string; items: string[] }[] = [
  { id: "perform", title: "Perform", body: "Sales, leaderboards and monthly goals in one view, so everyone knows where the month stands.", items: ["Sales", "Leaderboard", "Monthly goals", "Daily accountability"] },
  { id: "serve", title: "Serve", body: "Work through renewals, cancellations and customer requests without losing track of any.", items: ["Customer service queue", "Notes and activity", "Google reviews"] },
  { id: "retain", title: "Retain", body: "Spot customers at risk and follow up before they leave.", items: ["Retain tool", "Follow-ups", "At-risk customers"] },
  { id: "manage", title: "Manage", body: "Team schedules, time off and agency standards in one place.", items: ["TeamHR", "Agency handbook", "Resources", "Owner's dashboard"] },
  { id: "train", title: "Train", body: "Onboarding, call scoring and practice so new producers ramp up faster.", items: ["Academy", "Call scoring", "Sales process", "Role-play practice"] },
  { id: "grow", title: "Grow", body: "Track leads and quotes to see what turns into new policies.", items: ["Leads and quotes", "Rankings by source", "Import data", "Income calculator"] },
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        {/* Hero: text left, sign-in card right */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-gutter md:grid-cols-[1.1fr_1fr]">
            <div className="min-w-0">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-brand">The Agency Operations Platform</p>
              <h1 className="text-4xl sm:text-6xl">Running an agency is complicated. It doesn&apos;t have to be.</h1>
              <p className="mt-6 max-w-xl text-lg text-brand-muted">The all-in-one workspace built to simplify insurance agency operations.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#signin" className="rounded-lg bg-brand-gold px-5 py-3 font-semibold text-brand-navy transition hover:-translate-y-0.5 hover:brightness-105">Sign in</a>
                <a href="#perform" className="rounded-lg border border-brand-navy px-5 py-3 font-semibold text-brand-navy transition hover:bg-brand-mist">See the platform</a>
              </div>
            </div>
            <div className="min-w-0"><SignIn /></div>
          </div>
        </section>

        {/* Quick links to all six sections */}
        <nav aria-label="Platform sections" className="border-y border-brand-rule bg-white">
          <ul className="mx-auto flex max-w-6xl flex-wrap gap-2 px-gutter py-4">
            {pillars.map((p) => (
              <li key={p.id}>
                <a href={`#${p.id}`} className="flex items-center gap-2 rounded-full border border-brand-rule px-4 py-2 text-sm font-semibold text-brand-navy transition hover:border-brand hover:bg-brand-mist">
                  <PillarIcon icon={p.id} className="h-4 w-4" />{p.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* All six sections */}
        {pillars.map((p, i) => (
          <PillarSection key={p.id} {...p} icon={p.id} tone={i % 2 === 0 ? "white" : "gray"} />
        ))}

        {/* Closing call-to-action */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-gutter">
            <Reveal>
              <div className="flex flex-wrap items-center justify-between gap-6 rounded-xl border border-brand-rule bg-white p-8 shadow-sm sm:p-10">
                <h2 className="max-w-md text-3xl sm:text-4xl">Everything Agency. Made Easy.</h2>
                <a href="#signin" className="rounded-lg bg-brand-gold px-5 py-3 font-semibold text-brand-navy transition hover:-translate-y-0.5 hover:brightness-105">Sign in</a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
