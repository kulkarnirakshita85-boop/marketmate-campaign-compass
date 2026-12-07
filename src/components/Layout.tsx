import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { useProfile } from "@/lib/profile";

const nav = [
  ["/profile", "Profile"], ["/content", "Content"], ["/campaigns", "Campaigns"], ["/segments", "Customers"],
  ["/offers", "Offers"], ["/analytics", "Analytics"], ["/suggestions", "Tips"],
] as const;

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-bold text-lg text-primary-foreground">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-accent-foreground"><Sparkles className="h-5 w-5" /></span>
      MarketMate <span className="text-accent">AI</span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-primary">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Logo />
        <nav className="hidden gap-1 lg:flex">
          {nav.map(([to, label]) => (
            <Link key={to} to={to} className="rounded-md px-3 py-2 text-sm text-primary-foreground/80 hover:bg-white/10 hover:text-primary-foreground" activeProps={{ className: "bg-white/10 !text-accent" }}>{label}</Link>
          ))}
        </nav>
        <button aria-label="Menu" className="text-primary-foreground lg:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="grid gap-1 px-4 pb-4 lg:hidden">
          {nav.map(([to, label]) => (
            <Link key={to} to={to} onClick={() => setOpen(false)} className="rounded-md px-3 py-2 text-primary-foreground/90 hover:bg-white/10">{label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Page({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  const { profile } = useProfile();
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold text-foreground md:text-4xl">{title}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">{subtitle}</p>
      {!profile.name && (
        <div className="mt-4 rounded-lg border border-accent/40 bg-accent/10 p-3 text-sm">
          Tip: <Link to="/profile" className="font-semibold text-accent underline">fill in your business profile</Link> to get personalised suggestions.
        </div>
      )}
      <div className="mt-8">{children}</div>
    </main>
  );
}
