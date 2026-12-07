import { createFileRoute, Link } from "@tanstack/react-router";
import { Page } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/lib/profile";
import { segments } from "@/lib/marketing";

export const Route = createFileRoute("/segments")({
  head: () => ({ meta: [{ title: "Customer Segmentation – MarketMate AI" }, { name: "description", content: "Potential customer groups for your business." }, { property: "og:title", content: "Customer Segmentation – MarketMate AI" }, { property: "og:description", content: "Potential customer groups for your business." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: SegmentsPage,
});

function SegmentsPage() {
  const { profile } = useProfile();
  return (
    <Page title="Customer Segmentation" subtitle="These are the customer groups most likely to buy from you.">
      <div className="grid gap-5 sm:grid-cols-2">
        {segments(profile).map((s) => (
          <div key={s.name} className="rounded-xl border bg-card p-6 shadow-sm">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3"><h3 className="min-w-0 font-semibold">{s.name}</h3><span className="text-2xl font-bold text-accent">{s.share}%</span></div>
            <div className="mt-3 h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-accent" style={{ width: `${s.share * 2}%` }} /></div>
            <ul className="mt-4 grid gap-1 text-sm">
              <li><span className="text-muted-foreground">Age:</span> {s.age}</li>
              <li><span className="text-muted-foreground">What they want:</span> {s.need}</li>
              <li><span className="text-muted-foreground">Where to reach them:</span> {s.reach}</li>
            </ul>
            <Button asChild size="sm" variant="outline" className="mt-4"><Link to="/content">Create content for them</Link></Button>
          </div>
        ))}
      </div>
    </Page>
  );
}
