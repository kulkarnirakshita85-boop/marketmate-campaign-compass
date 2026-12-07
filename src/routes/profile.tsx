import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Page } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useProfile } from "@/lib/profile";
import { categories } from "@/lib/marketing";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Business Profile – MarketMate AI" }, { name: "description", content: "Tell MarketMate AI about your business." }, { property: "og:title", content: "Business Profile – MarketMate AI" }, { property: "og:description", content: "Tell MarketMate AI about your business." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const { profile, setProfile } = useProfile();
  const [f, setF] = useState(profile);
  const navigate = useNavigate();
  useEffect(() => setF(profile), [profile]);
  return (
    <Page title="Business Profile" subtitle="Tell us about your business so every suggestion fits you.">
      <form className="grid max-w-2xl gap-5 rounded-xl border bg-card p-6 shadow-sm" onSubmit={(e) => {
        e.preventDefault();
        if (!f.name || !f.category || !f.location) { toast.error("Please fill in name, category and location."); return; }
        setProfile(f); toast.success("Profile saved!"); void navigate({ to: "/content" });
      }}>
        <div className="grid gap-2"><Label htmlFor="name">Business name</Label><Input id="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="e.g. Sweet Crumbs Bakery" /></div>
        <div className="grid gap-2"><Label htmlFor="cat">Business category</Label>
          <select id="cat" className="h-9 rounded-md border bg-background px-3 text-sm" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })}>
            <option value="">Choose a category</option>{categories.map((c) => <option key={c}>{c}</option>)}
          </select></div>
        <div className="grid gap-2"><Label htmlFor="loc">Location</Label><Input id="loc" value={f.location} onChange={(e) => setF({ ...f, location: e.target.value })} placeholder="e.g. Pune" /></div>
        <div className="grid gap-2"><Label htmlFor="prod">Product details</Label><Textarea id="prod" value={f.products} onChange={(e) => setF({ ...f, products: e.target.value })} placeholder="e.g. Chocolate cakes, cupcakes, cookies" /></div>
        <Button type="submit" className="w-fit bg-accent text-accent-foreground hover:bg-accent/90">Save profile</Button>
      </form>
    </Page>
  );
}
