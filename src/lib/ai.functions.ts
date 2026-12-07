import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { runAI } from "./ai.server";

const input = z.object({
  kind: z.enum(["content", "campaigns", "segments", "offers", "suggestions"]),
  profile: z.object({ name: z.string().max(200), category: z.string().max(100), location: z.string().max(200), products: z.string().max(2000) }),
  extra: z.object({ product: z.string().max(200), price: z.string().max(50), audience: z.string().max(200) }).optional(),
});

export const generateMarketing = createServerFn({ method: "POST" })
  .inputValidator((d) => input.parse(d))
  .handler(async ({ data }) => {
    const p = data.profile;
    let ctx = `Business: ${p.name || "unspecified"}\nCategory: ${p.category || "unspecified"}\nLocation: ${p.location || "unspecified"}\nProducts: ${p.products || "unspecified"}`;
    if (data.extra) ctx += `\nProduct: ${data.extra.product}\nPrice: ${data.extra.price}\nTarget audience: ${data.extra.audience}`;
    const r = await runAI(data.kind, ctx);
    return { data: JSON.stringify(r.data), error: r.error };
  });
