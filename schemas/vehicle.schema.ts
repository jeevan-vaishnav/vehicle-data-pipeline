import { z } from "zod";

import { ColorSchema } from "./color.schema";
import { VariantSchema } from "./variant.schema";
import { ModelSpecsSchema } from "./model-specs.schema";

export const VariantWithColorsSchema = VariantSchema.extend({
   availableColors: z.array(ColorSchema)
});

export type VariantWithColors = z.infer<typeof VariantWithColorsSchema>;


export const VehicleSchema = z.object({
   model_id: z.string(),
   model_name: z.string(),
   category: z.string(),
   slug: z.string(),
   image: z.string().nullable(),

   badge: z.string().optional(),
   tagline: z.string().optional(),
   description: z.string().optional(),
   specs: ModelSpecsSchema,
   // variants: VariantSchema,
   variants: z.array(VariantWithColorsSchema),
   features: z.array(z.string()),
});

export type Vehicle = z.infer<typeof VehicleSchema>;

/* ----------------------------------
   FINAL EXPORT (ARRAY)
---------------------------------- */
export const VehiclesSchema = z.array(VehicleSchema);
