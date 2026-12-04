import { z } from "zod";

export const CATERING_CATEGORIES = [
  "teple",
  "slane_hlavni",
  "salaty",
  "mezze",
  "mala_jidla",
  "kanapky",
  "misy",
  "dort",
  "kuchyne",
  "predkrmy",
  "bufet",
  "vecere",
  "dezerty",
] as const;

export type CateringCategory = (typeof CATERING_CATEGORIES)[number];

export const CATERING_TAGS = ["vegan", "veggie", "palive", "bezlepek"] as const;

export type CateringTag = (typeof CATERING_TAGS)[number];

export const CATEGORY_LABELS: Record<CateringCategory, string> = {
  teple: "Hot dishes",
  slane_hlavni: "Sharing platters not on our regular menu",
  mezze: "Popular staples of our caterings, also always on our dinner menu",
  kanapky: "Canapés and small bites",
  misy: "Abundance platters in any quantity to match your budget",
  mala_jidla: "Small dishes from our all-day menu",
  salaty: "Salads",
  dort: "Cake",
  kuchyne: "Kitchen",
  predkrmy: "Vánoční catering — studené předkrmy",
  bufet: "Vánoční catering — bufet",
  vecere: "Evening menu",
  dezerty: "Vánoční catering — dezerty",
};

export const cateringItemSchema = z.object({
  id: z.string().min(1),
  kategorie: z.enum(CATERING_CATEGORIES),
  nazev: z.string().min(1),
  popis: z.string().optional(),
  jednotka: z.string().min(1),
  cena: z.union([z.number().nonnegative(), z.literal("individualne")]),
  min_pocet: z.number().int().positive().optional(),
  varianty: z.array(z.string()).optional(),
  varianty_ceny: z.record(z.string(), z.number().nonnegative()).optional(),
  tagy: z.array(z.enum(CATERING_TAGS)).optional(),
  aktivni: z.boolean(),
});

export type CateringItem = z.infer<typeof cateringItemSchema>;

export const cateringMenuSchema = z.array(cateringItemSchema);

export const cateringPickSchema = z.object({
  itemId: z.string().min(1),
  count: z.number().int().nonnegative().optional(),
  variant: z.string().optional(),
  budget: z.number().int().nonnegative().optional(),
});

export type CateringPick = z.infer<typeof cateringPickSchema>;

export type PricedCateringLine = {
  item: CateringItem;
  pick: CateringPick;
  lineTotal: number;
  isEstimate: boolean;
  label: string;
};

export type PricedCatering = {
  lines: PricedCateringLine[];
  total: number;
  hasEstimates: boolean;
};
