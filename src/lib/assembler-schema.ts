import { z } from "zod";
import type { AssemblerResponse, Product } from "@/types/elektron";
import { assemblyTotal } from "./assembly-parts";

const text = z.string().trim().min(1);
const arabic = text.refine(value => /[ء-ي]/u.test(value), "Arabic text required");
const assemblyContent = z.strictObject({
  title: arabic.max(120),
  summary: arabic.max(800),
  clarification_question: arabic.max(360).optional(),
  items: z.array(z.strictObject({
    product_id: text,
    quantity: z.number().int().min(1).max(20),
    role: text.max(240),
  })).max(20),
  special_items: z.array(z.strictObject({
    name: text.max(120),
    reason: text.max(360),
    estimated_usd: z.number().nonnegative().optional(),
  })).max(20),
  safety_warning: arabic.max(600),
});

export const generatedAssemblySchema = assemblyContent.extend({
  total_usd: z.number().nonnegative(),
  is_verified_preset: z.literal(false),
  needs_review: z.literal(true),
  wiring_map: z.tuple([]),
});

export const rawAssemblySchema = assemblyContent.extend({
  needs_clarification: z.boolean(),
}).refine(value => !value.needs_clarification || !!value.clarification_question, {
  path: ["clarification_question"], message: "Clarification requires a question",
});

export function validateAndNormalizeAssembly(raw: unknown, catalogProducts: Product[]): AssemblerResponse {
  const data = rawAssemblySchema.parse(raw);
  const ids = new Set(catalogProducts.map(product => product.id));
  const items = data.items.filter(item => ids.has(item.product_id));
  if (new Set(items.map(item => item.product_id)).size !== items.length) {
    throw new Error("Repeated catalog ID");
  }
  return {
    title: data.title, summary: data.summary, safety_warning: data.safety_warning,
    items, special_items: data.special_items, total_usd: assemblyTotal(items, catalogProducts),
    is_verified_preset: false, needs_review: true, wiring_map: [],
    ...(data.needs_clarification && { clarification_question: data.clarification_question }),
  };
}
