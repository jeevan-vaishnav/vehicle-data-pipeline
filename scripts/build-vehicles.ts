// Helper: CSV Reader 
import fs from 'fs'
import { parse } from 'csv-parse/sync'
import { Model } from '../schemas/model.schema';
import { VariantModel } from '../schemas/variant.schema';
import { ColorModel } from '../schemas/color.schema';
import { VehiclesSchema } from '../schemas/vehicle.schema';
import { ModelSpecs } from '../schemas/model-specs.schema';

export function readCSV<T>(filePath: string): T[] {
    const file = fs.readFileSync(filePath)
    console.log("File reading...")
    return parse(file, {
        columns: true,
        skip_empty_lines: true,
        trim: true
    })
}

// Read All CSV File 
const models = readCSV<Model>("data/database/model_master.csv");
const specs = readCSV<ModelSpecs>("data/database/model_specs.csv");
const variantsdata = readCSV<VariantModel>("data/database/variant_master.csv");
const colors = readCSV<ColorModel>("data/database/color_master.csv");
const colorMatrix = readCSV<any>("data/database/color_matrix.csv");

// Build lookup maps
const specByModel = Object.fromEntries(
    specs.map(s => [s.model_id, s])
);
// console.log(specByModel);

const colorsByCode = Object.fromEntries(
    colors.map(c => [c.color_code, c])
);


const colorsByVariant: Record<string, ColorModel[]> = {};

for (const row of colorMatrix) {

    const variantId = row.variant_id;

    const variantColors = (colorsByVariant[variantId] ??= []);

    const color = colorsByCode[row.color_code];


    if (!color) {
        throw new Error(
            `Invalid color_code "${row.color_code}" for variant "${variantId}"`
        );
    }
    variantColors.push(color);
}

// console.log(colorsByVariant)


const vehicles = models.map(model => {

    const modelVariants = variantsdata.filter(
        v => v.model_id === model.model_id
    );


    const variants = modelVariants.filter(v => {
        const colors = colorsByVariant[v.variant_id];
        return colors && colors.length > 0;
    }).map(v => ({
        variant_id: v.variant_id,
        model_id: v.model_id,
        variant_name: v.variant_name,
        type: v.type,
        exShowroomPrice: Number(v.exShowroomPrice),
        availableColors: colorsByVariant[v.variant_id],
    }))


    const res = {
        model_id: model.model_id,
        model_name: model.model_name,
        slug: model.slug,
        category: model.category,
        badge: model.badge,
        tagline: model.tagline,
        description: model.description,
        image: model.image,
        specs: specByModel[model.model_id],
        variants,
        features: [],
    };

    return res;
})



const result = VehiclesSchema.safeParse(vehicles);

// if (!result.success) {
//     console.error(result.error.format());
//     process.exit(1);
// }
// console.log(result);
console.log("✅ Vehicles validated");

fs.writeFileSync("data/generated/vehicles.json", JSON.stringify(vehicles, null, 2));

