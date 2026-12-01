import Reveal from "./Reveal";

// Same line icons as the live EasyHub login page, drawn as SVG.
const icons = {
  perform: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  serve: (<><path d="M4 13v-1a8 8 0 0 1 16 0v1" /><path d="M4 13h3v6H5a1 1 0 0 1-1-1zM20 13h-3v6h2a1 1 0 0 0 1-1z" /></>),
  retain: <path d="M12 20s-7.5-4.6-7.5-10A4 4 0 0 1 12 7.5 4 4 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />,
  manage: (<><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></>),
  train: (<><path d="M2 9l10-4 10 4-10 4z" /><path d="M6 11v5c3 2.5 9 2.5 12 0v-5" /></>),
  grow: (<><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></>),
};
export type Pillar = keyof typeof icons;

export function PillarIcon({ icon, className = "h-6 w-6" }: { icon: Pillar; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-none stroke-brand`} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[icon]}
    </svg>
  );
}

// One full section per pillar; the band alternates between white and light gray.
export default function PillarSection({ id, icon, title, body, items, tone }: { id: string; icon: Pillar; title: string; body: string; items: string[]; tone: "white" | "gray" }) {
  return (
    <section id={id} className={`py-16 sm:py-20 ${tone === "white" ? "bg-white" : "bg-brand-page"}`}>
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-gutter md:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <span className="grid h-14 w-14 place-items-center rounded-xl bg-brand-mist"><PillarIcon icon={icon} className="h-8 w-8" /></span>
          <h2 className="mt-5 text-3xl sm:text-4xl">{title}</h2>
          <p className="mt-3 max-w-md text-lg text-brand-muted">{body}</p>
        </Reveal>
        <Reveal>
          <ul className="grid gap-3 sm:grid-cols-2">
            {items.map((it) => (
              <li key={it} className="rounded-lg border border-brand-rule bg-white px-4 py-3 font-medium text-brand-navy transition duration-200 hover:-translate-y-0.5 hover:border-brand hover:shadow-sm">
                {it}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
