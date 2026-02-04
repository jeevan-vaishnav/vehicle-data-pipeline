import { z } from "zod";

export const ModelSchema = z.object({
    model_id: z.string(),
    model_name: z.string(),
    slug: z.string(),
    category: z.string(),
    badge: z.string().optional(),
    tagline: z.string().optional(),
    description: z.string().optional(),
    image: z.string().nullable(),
});

export type Model = z.infer<typeof ModelSchema>;
