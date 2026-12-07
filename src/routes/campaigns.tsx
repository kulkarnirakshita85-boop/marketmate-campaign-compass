import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Page } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/lib/profile";
import { campaigns } from "@/lib/marketing";

export const Route = createFileRoute("/campaigns")({
  head: () => ({ meta: [{ title: "Campaign Planner – MarketMate AI" }, { name: "description", content: "Campaign ideas tailored to your business." }, { property: "og:title", content: "Campaign Planner – MarketMate AI" }, { property: "og:description", content: "Campaign ideas tailored to your business." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: CampaignsPage,
});

function CampaignsPage() {
  const { profile } = useProfile();
  const [added, setAdded] = useState<string[]>([]);
  return (
    <Page title="Marketing Campaign Planner" subtitle={`Suggested campaigns for ${profile.name || "your business"}.`}>
      <div className="grid gap-5 md:grid-cols-2">
        {campaigns(profile).map((c) => (
          <div key={c.title} className="rounded-xl border bg-card p-6 shadow-sm">
            <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">{c.goal}</span>
            <h3 className="mt-3 text-lg font-semibold">{c.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
            <dl className="mt-4 grid grid-cols-3 gap-2 text-sm">
              <div><dt className="text-muted-foreground">Channel</dt><dd className="font-medium">{c.channel}</dd></div>
              <div><dt className="text-muted-foreground">Duration</dt><dd className="font-medium">{c.duration}</dd></div>
              <div><dt className="text-muted-foreground">Budget</dt><dd className="font-medium">{c.budget}</dd></div>
            </dl>
            <Button className="mt-5" variant={added.includes(c.title) ? "outline" : "default"} onClick={() => {
              const on = added.includes(c.title);
              setAdded(on ? added.filter((x) => x !== c.title) : [...added, c.title]);
              toast.success(on ? "Removed from your plan" : "Added to your plan");
            }}>{added.includes(c.title) ? "✓ In my plan" : "Add to my plan"}</Button>
          </div>
        ))}
      </div>
    </Page>
  );
}
