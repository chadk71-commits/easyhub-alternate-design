import Logo from "./Logo";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b-2 border-brand-gold bg-white/90 backdrop-blur-md pt-[env(safe-area-inset-top,0px)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-gutter py-3">
        <a href="#top" className="flex items-center gap-3">
          <Logo />
          <span className="leading-tight">
            <b className="block font-head text-xl text-brand-navy">easyhub</b>
            <span className="block text-xs text-brand-muted">The Agency Operations Platform</span>
          </span>
        </a>
        <nav className="flex items-center gap-6 text-sm">
          <a href="#perform" className="hidden text-brand-muted transition-colors hover:text-brand-navy sm:inline">Platform</a>
          <a href="#signin" className="rounded-lg bg-brand-gold px-4 py-2 font-semibold text-brand-navy transition hover:-translate-y-0.5 hover:brightness-105">Sign in</a>
        </nav>
      </div>
    </header>
  );
}
