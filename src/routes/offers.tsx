import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import { Page } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/lib/profile";
import { offers } from "@/lib/marketing";

export const Route = createFileRoute("/offers")({
  head: () => ({ meta: [{ title: "Offers & Discounts – MarketMate AI" }, { name: "description", content: "Promotional offers that suit your business." }, { property: "og:title", content: "Offers & Discounts – MarketMate AI" }, { property: "og:description", content: "Promotional offers that suit your business." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: OffersPage,
});

function OffersPage() {
  const { profile } = useProfile();
  return (
    <Page title="Offers & Discounts" subtitle="Promotions that work well for businesses like yours.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {offers(profile).map((o) => (
          <div key={o.title} className="flex flex-col rounded-xl border bg-card p-6 shadow-sm">
            <h3 className="font-semibold">{o.title}</h3>
            <p className="mt-2 grow text-sm text-muted-foreground">{o.detail}</p>
            <p className="mt-3 text-xs text-muted-foreground">Best for: <span className="font-medium text-foreground">{o.best}</span></p>
            <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg border border-dashed border-accent bg-accent/10 p-2">
              <code className="truncate font-bold text-primary">{o.code}</code>
              <Button size="sm" variant="ghost" disabled={o.code === "—"} onClick={() => { void navigator.clipboard.writeText(o.code); toast.success(`Code ${o.code} copied`); }}><Copy /> Copy</Button>
            </div>
          </div>
        ))}
      </div>
    </Page>
  );
}
