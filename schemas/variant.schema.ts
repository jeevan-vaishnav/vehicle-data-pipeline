import { z } from "zod";

export const VariantSchema = z.object({
    variant_id: z.string(),
    model_id: z.string(),
    variant_name: z.string(),
    type: z.string(),
    exShowroomPrice: z.coerce.number(),
});

export type VariantModel = z.infer<typeof VariantSchema>;
