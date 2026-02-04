import { z } from "zod";

export const ColorSchema = z.object({
    color_code: z.string(),
    color_name: z.string(),
    category: z.string(),
});

export type ColorModel = z.infer<typeof ColorSchema>;
