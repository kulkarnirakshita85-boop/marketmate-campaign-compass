import { streamResponse, GatewayError } from "@lovable.dev/ai-gateway";

const s = { type: "string" } as const;
const arr = (items: object) => ({ type: "array", items });
const obj = (props: Record<string, object>) => ({ type: "object", properties: props, required: Object.keys(props), additionalProperties: false });

export const schemas = {
  content: obj({ captions: arr(s), hashtags: arr(s), promos: arr(s) }),
  campaigns: obj({ items: arr(obj({ title: s, channel: s, duration: s, budget: s, goal: s, desc: s })) }),
  segments: obj({ items: arr(obj({ name: s, age: s, share: { type: "number" }, need: s, reach: s })) }),
  offers: obj({ items: arr(obj({ title: s, code: s, best: s, detail: s })) }),
  suggestions: obj({ items: arr(obj({ title: s, impact: { type: "string", enum: ["High", "Medium", "Low"] }, text: s })) }),
};
export type Kind = keyof typeof schemas;

const tasks: Record<Kind, string> = {
  content: "Write 3 distinct Instagram captions with emojis, 12-15 relevant hashtags (each starting with #), and 2 short promotional WhatsApp/SMS messages for the product below.",
  campaigns: "Suggest 4 practical marketing campaigns. Budgets in the local currency, small-business friendly. goal is one word like Awareness, Engagement, Footfall, Retention, Sales.",
  segments: "Identify 4 potential customer groups. share is an integer percent; all shares sum to 100. reach = best channels to reach them.",
  offers: "Suggest 6 suitable promotional offers or discounts, each with a short uppercase coupon code.",
  suggestions: "Give 6 specific, actionable recommendations to improve marketing performance (reach, engagement, clicks, conversions).",
};

export async function runAI(kind: Kind, context: string) {
  try {
    const stream = await streamResponse({
      model: "openai/gpt-6-astra",
      instructions: "You are MarketMate AI, a friendly marketing assistant for small businesses. Use simple language. Make every answer specific to the business, its location and products. Vary your ideas each time.",
      input: `${tasks[kind]}\n\n${context}`,
      text: { format: { type: "json_schema", name: kind, schema: schemas[kind], strict: true } },
    });
    let text = "";
    for await (const ev of stream) {
      if (ev.type === "response.output_text.delta") text += ev.delta;
    }
    return { data: JSON.parse(text) as unknown, error: null };
  } catch (e) {
    console.error("AI error", e);
    if (e instanceof GatewayError && e.httpStatus === 402) return { data: null, error: "AI credits have run out. Please top up and try again." };
    if (e instanceof GatewayError && e.httpStatus === 429) return { data: null, error: "Too many requests right now. Please wait a moment." };
    return { data: null, error: "The AI couldn't generate a result. Please try again." };
  }
}
