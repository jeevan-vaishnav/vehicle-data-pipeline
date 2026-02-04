import { z } from "zod";

export const ModelSpecsSchema = z.object({
    model_id: z.string(),
    engine: z.string(),
    maxPower: z.string(),
    mileage: z.string(),
    fuelType: z.string(),
    transmission: z.string(),
    seatingCapacity: z.coerce.number(),
});

export type ModelSpecs = z.infer<typeof ModelSpecsSchema>;
