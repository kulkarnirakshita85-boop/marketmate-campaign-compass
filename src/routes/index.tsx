import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Wand2, CalendarRange, Users, Tag, BarChart3, Lightbulb, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Smart Marketing Assistant – MarketMate AI" }, { name: "description", content: "AI marketing helper for small businesses: captions, campaigns, offers and insights." }, { property: "og:title", content: "Smart Marketing Assistant – MarketMate AI" }, { property: "og:description", content: "AI marketing helper for small businesses: captions, campaigns, offers and insights." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Index,
});

const features = [
  { to: "/content", icon: Wand2, title: "AI Content Generator", text: "Instagram captions, hashtags and promo messages in one click." },
  { to: "/campaigns", icon: CalendarRange, title: "Campaign Planner", text: "Ready-made campaign ideas for your products." },
  { to: "/segments", icon: Users, title: "Customer Groups", text: "Know who your best customers are." },
  { to: "/offers", icon: Tag, title: "Offers & Discounts", text: "Promotions that bring people back." },
  { to: "/analytics", icon: BarChart3, title: "Analytics Dashboard", text: "Reach, engagement, clicks and sales at a glance." },
  { to: "/suggestions", icon: Lightbulb, title: "Improvement Tips", text: "Simple steps to grow faster." },
] as const;

function Index() {
  return (
    <>
      <section className="bg-hero text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <span className="rounded-full bg-white/10 px-3 py-1 text-sm">Built for small businesses</span>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">Your smart marketing assistant, <span className="text-accent">powered by AI</span></h1>
          <p className="mt-5 max-w-xl text-lg text-primary-foreground/80">MarketMate AI writes your posts, plans your campaigns and suggests offers — no marketing experience needed.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90"><Link to="/profile">Get Started <ArrowRight /></Link></Button>
            <Button asChild size="lg" variant="outline" className="border-white/30 bg-transparent text-primary-foreground hover:bg-white/10"><Link to="/content">Try the generator</Link></Button>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-bold md:text-3xl">Everything you need in one place</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Link key={f.to} to={f.to} className="group rounded-xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:border-accent hover:shadow-md">
              <f.icon className="h-8 w-8 text-accent" />
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">Open <ArrowRight className="h-4 w-4" /></span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
