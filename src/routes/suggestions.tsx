import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { Page } from "@/components/Layout";
import { suggestions } from "@/lib/marketing";

export const Route = createFileRoute("/suggestions")({
  head: () => ({ meta: [{ title: "Improvement Suggestions – MarketMate AI" }, { name: "description", content: "Recommendations to improve your marketing performance." }, { property: "og:title", content: "Improvement Suggestions – MarketMate AI" }, { property: "og:description", content: "Recommendations to improve your marketing performance." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: SuggestionsPage,
});

function SuggestionsPage() {
  const [done, setDone] = useState<string[]>([]);
  return (
    <Page title="Improvement Suggestions" subtitle="Simple actions to boost your results. Tick them off as you go.">
      <p className="mb-4 font-medium">{done.length} of {suggestions.length} done</p>
      <div className="grid gap-4 md:grid-cols-2">
        {suggestions.map((s) => {
          const on = done.includes(s.title);
          return (
            <button key={s.title} onClick={() => setDone(on ? done.filter((x) => x !== s.title) : [...done, s.title])} className={`grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-xl border bg-card p-5 text-left shadow-sm transition hover:border-accent ${on ? "opacity-70" : ""}`}>
              {on ? <CheckCircle2 className="text-accent" /> : <Circle className="text-muted-foreground" />}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2"><h3 className={`font-semibold ${on ? "line-through" : ""}`}>{s.title}</h3>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${s.impact === "High" ? "bg-accent/15 text-accent" : "bg-muted text-muted-foreground"}`}>{s.impact} impact</span></div>
                <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
              </div>
            </button>
          );
        })}
      </div>
    </Page>
  );
}
