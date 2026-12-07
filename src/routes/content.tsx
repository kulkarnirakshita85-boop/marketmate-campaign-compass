import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Copy, Wand2, RefreshCw } from "lucide-react";
import { Page } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useProfile } from "@/lib/profile";
import { generateContent } from "@/lib/marketing";

export const Route = createFileRoute("/content")({
  head: () => ({ meta: [{ title: "AI Content Generator – MarketMate AI" }, { name: "description", content: "Generate Instagram captions, hashtags and promo messages." }, { property: "og:title", content: "AI Content Generator – MarketMate AI" }, { property: "og:description", content: "Generate Instagram captions, hashtags and promo messages." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: ContentPage,
});

const copy = (t: string) => { void navigator.clipboard.writeText(t); toast.success("Copied!"); };

function ContentPage() {
  const { profile } = useProfile();
  const [f, setF] = useState({ product: "", price: "", audience: "" });
  const [out, setOut] = useState<ReturnType<typeof generateContent> | null>(null);
  const [seed, setSeed] = useState(0);
  const run = (s: number) => {
    if (!f.product || !f.price || !f.audience) { toast.error("Please fill in all three fields."); return; }
    setSeed(s); setOut(generateContent(profile, f.product, f.price, f.audience, s));
  };
  return (
    <Page title="AI Content Generator" subtitle="Enter a product and get ready-to-post Instagram content.">
      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <form className="grid h-fit gap-4 rounded-xl border bg-card p-6 shadow-sm" onSubmit={(e) => { e.preventDefault(); run(seed); }}>
          <div className="grid gap-2"><Label htmlFor="p">Product name</Label><Input id="p" value={f.product} onChange={(e) => setF({ ...f, product: e.target.value })} placeholder="Chocolate Truffle Cake" /></div>
          <div className="grid gap-2"><Label htmlFor="pr">Price</Label><Input id="pr" value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })} placeholder="₹499" /></div>
          <div className="grid gap-2"><Label htmlFor="a">Target audience</Label><Input id="a" value={f.audience} onChange={(e) => setF({ ...f, audience: e.target.value })} placeholder="Young couples" /></div>
          <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90"><Wand2 /> Generate content</Button>
        </form>
        {out ? (
          <div className="grid gap-5">
            <div className="flex justify-end"><Button variant="outline" onClick={() => run(seed + 1)}><RefreshCw /> Regenerate</Button></div>
            <Card title="Instagram captions">{out.captions.map((c) => <Row key={c} text={c} />)}</Card>
            <Card title="Hashtags"><div className="flex flex-wrap gap-2">{out.hashtags.map((t) => <span key={t} className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground">{t}</span>)}</div>
              <Button size="sm" variant="outline" className="mt-3" onClick={() => copy(out.hashtags.join(" "))}><Copy /> Copy all</Button></Card>
            <Card title="Promotional messages">{out.promos.map((c) => <Row key={c} text={c} />)}</Card>
          </div>
        ) : (
          <div className="grid place-items-center rounded-xl border border-dashed p-10 text-center text-muted-foreground">Your generated captions, hashtags and messages will appear here.</div>
        )}
      </div>
    </Page>
  );
}
function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="rounded-xl border bg-card p-5 shadow-sm"><h3 className="mb-3 font-semibold">{title}</h3><div className="grid gap-3">{children}</div></div>;
}
function Row({ text }: { text: string }) {
  return <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 rounded-lg bg-muted p-3 text-sm"><p className="min-w-0">{text}</p><Button size="icon" variant="ghost" aria-label="Copy" onClick={() => copy(text)}><Copy /></Button></div>;
}
