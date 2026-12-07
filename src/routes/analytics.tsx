import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Page } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { demoAnalytics } from "@/lib/marketing";

export const Route = createFileRoute("/analytics")({
  head: () => ({ meta: [{ title: "Analytics Dashboard – MarketMate AI" }, { name: "description", content: "Campaign reach, engagement, clicks and conversions (demo data)." }, { property: "og:title", content: "Analytics Dashboard – MarketMate AI" }, { property: "og:description", content: "Campaign reach, engagement, clicks and conversions (demo data)." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: AnalyticsPage,
});

const metrics = [["reach", "Campaign Reach"], ["engagement", "Engagement"], ["clicks", "Clicks"], ["conversions", "Conversions"]] as const;
type M = (typeof metrics)[number][0];

function AnalyticsPage() {
  const [m, setM] = useState<M>("reach");
  const max = Math.max(...demoAnalytics.weekly.map((w) => w[m]));
  return (
    <Page title="Analytics Dashboard" subtitle="See how your marketing is performing over the last 4 weeks.">
      <div className="mb-6 rounded-lg bg-secondary p-3 text-sm font-medium text-secondary-foreground">📊 Demo data — these numbers are sample figures to show how the dashboard works.</div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map(([k, label]) => (
          <button key={k} onClick={() => setM(k)} className={`rounded-xl border bg-card p-5 text-left shadow-sm transition ${m === k ? "border-accent ring-2 ring-accent/30" : "hover:border-accent"}`}>
            <p className="text-sm text-muted-foreground">{label} <span className="text-xs">(demo)</span></p>
            <p className="mt-1 text-3xl font-bold">{demoAnalytics.totals[k].toLocaleString()}</p>
          </button>
        ))}
      </div>
      <div className="mt-6 rounded-xl border bg-card p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">Weekly {metrics.find(([k]) => k === m)?.[1]} (demo data)</h3>
          <div className="flex flex-wrap gap-1">{metrics.map(([k, l]) => <Button key={k} size="sm" variant={m === k ? "default" : "outline"} onClick={() => setM(k)}>{l}</Button>)}</div>
        </div>
        <div className="mt-6 flex h-56 items-end gap-4">
          {demoAnalytics.weekly.map((w) => (
            <div key={w.week} className="flex flex-1 flex-col items-center gap-2">
              <span className="text-sm font-semibold">{w[m].toLocaleString()}</span>
              <div className="w-full rounded-t-md bg-accent transition-all" style={{ height: `${(w[m] / max) * 170}px` }} />
              <span className="text-xs text-muted-foreground">{w.week}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">Conversion rate (demo): {((demoAnalytics.totals.conversions / demoAnalytics.totals.clicks) * 100).toFixed(1)}% of clicks became sales.</p>
      </div>
    </Page>
  );
}
