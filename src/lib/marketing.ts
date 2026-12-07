export type Profile = { name: string; category: string; location: string; products: string };

export const categories = ["Bakery & Cafe", "Clothing & Fashion", "Beauty & Salon", "Grocery", "Handicrafts", "Fitness", "Electronics", "Other"];

const pick = <T,>(arr: T[], seed: number): T => arr[Math.abs(seed) % arr.length] as T;
const tag = (s: string) => "#" + s.replace(/[^a-zA-Z0-9]/g, "");

export function generateContent(p: Profile, product: string, price: string, audience: string, seed: number) {
  const biz = p.name || "our shop";
  const loc = p.location || "your city";
  const openers = ["✨ Meet your new favourite:", "🔥 Just landed:", "💛 Made with love:", "🎉 Say hello to"];
  const closers = ["Tap the link in bio to order!", "DM us to grab yours today.", "Visit us before they're gone!", "Limited stock — don't miss out."];
  const captions = [0, 1, 2].map((i) =>
    `${pick(openers, seed + i)} ${product} for just ${price}! Perfect for ${audience}. ${pick(closers, seed + i * 2)} 📍 ${loc}`,
  );
  const hashtags = [product, biz, loc, p.category.split(" ")[0] ?? "local", "SmallBusiness", "ShopLocal", "SupportLocal", "NewArrival", "BestDeals", audience.split(" ")[0] ?? "Everyone"]
    .map(tag).filter((t) => t.length > 1);
  const promos = [
    `Hi! 👋 ${biz} has ${product} at just ${price}. Specially picked for ${audience}. Reply YES to reserve yours!`,
    `Weekend special at ${biz}, ${loc}: ${product} for ${price}. Bring a friend and share the joy! 🛍️`,
  ];
  return { captions, hashtags: [...new Set(hashtags)], promos };
}

export function campaigns(p: Profile) {
  const prod = p.products.split(",")[0]?.trim() || "your best product";
  return [
    { title: "Festive Season Launch", channel: "Instagram + WhatsApp", duration: "2 weeks", budget: "₹3,000", goal: "Awareness", desc: `Showcase ${prod} with festive photos, daily stories and a countdown to a special offer.` },
    { title: "Customer Love Week", channel: "Instagram Reels", duration: "1 week", budget: "₹1,500", goal: "Engagement", desc: `Share real customer reviews of ${p.name || "your business"} and run a 'tag a friend' contest.` },
    { title: "Local Neighbourhood Push", channel: "Google Business + Flyers", duration: "1 month", budget: "₹2,500", goal: "Footfall", desc: `Target people within 5 km of ${p.location || "your shop"} with a first-visit discount.` },
    { title: "Repeat Buyer Rewards", channel: "WhatsApp Broadcast", duration: "Ongoing", budget: "₹500", goal: "Retention", desc: "Send a thank-you message with a loyalty code to every past customer." },
  ];
}

export function segments(p: Profile) {
  const loc = p.location || "your area";
  return [
    { name: "Young Professionals", age: "22–35", share: 35, need: "Quick, stylish and convenient options", reach: "Instagram, Reels" },
    { name: "Families & Homemakers", age: "30–50", share: 28, need: "Value for money and trusted quality", reach: "WhatsApp, Facebook" },
    { name: "Students", age: "16–24", share: 20, need: "Budget-friendly, trendy products", reach: "Instagram, YouTube Shorts" },
    { name: `Local Regulars in ${loc}`, age: "All ages", share: 17, need: "Personal service and loyalty perks", reach: "In-store, Google Maps" },
  ];
}

export function offers(p: Profile) {
  const prod = p.products.split(",")[0]?.trim() || "any product";
  return [
    { title: "First Order 15% Off", code: "WELCOME15", best: "New customers", detail: `15% off the first purchase of ${prod}.` },
    { title: "Buy 2 Get 1 Free", code: "B2G1", best: "Families", detail: "Increases order size and clears stock faster." },
    { title: "Student Tuesday", code: "STUDENT10", best: "Students", detail: "10% off every Tuesday with a student ID." },
    { title: "Refer a Friend", code: "FRIEND100", best: "Regulars", detail: "₹100 off for both you and your friend." },
    { title: "Festive Combo Pack", code: "FESTIVE", best: "Gift buyers", detail: "Bundle 3 popular items at a special combo price." },
    { title: "Loyalty Stamp Card", code: "—", best: "Repeat buyers", detail: "Every 6th purchase is free." },
  ];
}

export const demoAnalytics = {
  totals: { reach: 24850, engagement: 3920, clicks: 1460, conversions: 218 },
  weekly: [
    { week: "Week 1", reach: 4200, engagement: 610, clicks: 220, conversions: 31 },
    { week: "Week 2", reach: 5600, engagement: 880, clicks: 330, conversions: 46 },
    { week: "Week 3", reach: 6900, engagement: 1150, clicks: 410, conversions: 62 },
    { week: "Week 4", reach: 8150, engagement: 1280, clicks: 500, conversions: 79 },
  ],
};

export const suggestions = [
  { title: "Post consistently", impact: "High", text: "Post 4–5 times a week at 7–9 PM when your followers are most active." },
  { title: "Use more Reels", impact: "High", text: "Short videos get about 2× more reach than photos. Show behind-the-scenes moments." },
  { title: "Add a clear call-to-action", impact: "Medium", text: "End every post with 'DM to order' or 'Visit today' to turn likes into sales." },
  { title: "Reply within an hour", impact: "Medium", text: "Fast replies to comments and messages build trust and increase conversions." },
  { title: "Collect reviews", impact: "Medium", text: "Ask happy customers for a Google review — it boosts local search visibility." },
  { title: "Improve your click-to-sale rate", impact: "High", text: "Only ~15% of clicks convert. Make ordering easier with a WhatsApp order link." },
];
