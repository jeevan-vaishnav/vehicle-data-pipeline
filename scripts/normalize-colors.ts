// data/
// └─ database/
//    ├─ allcolors.csv        ← INPUT (wide)
//    └─ color_matrix.csv     ← OUTPUT (normalized) sr_no,variant_id,color_code

// npm install csv-parse csv-stringify

import * as fs from 'fs';
import { parse } from 'csv-parse'
import { stringify } from 'csv-stringify'

const INPUT_FILE = "data/database/allcolors.csv";
const OUTPUT_FILE = "data/database/color_matrix.csv";

const FIXED_COLUMNS = ["S No", "Variant", "Description"];

type OutputRow = {
    sr_no: number;
    variant_id: string;
    color_code: string;
};

const outputRows: OutputRow[] = [];
let srNoCounter = 1;

fs.createReadStream(INPUT_FILE)
    .pipe(parse({ columns: true, trim: true }))
    .on('data', (row) => {
        const variant_id = row['Variant'];

        if (!variant_id) return;
        Object.keys(row).forEach((columnName) => {
            // Skip non-color columns
            if (FIXED_COLUMNS.includes(columnName)) return;

            const cellValue = row[columnName];
            // Only Y means available

            if (cellValue && cellValue.toUpperCase() === "Y") {
                outputRows.push({
                    sr_no: srNoCounter++,
                    variant_id: variant_id,
                    color_code: columnName,
                });
            }

        })

    }).on("end", () => {
        stringify(
            outputRows,
            {
                header: true,
                columns: ["sr_no", "variant_id", "color_code"],
            },
            (err, output) => {
                if (err) throw err;

                fs.writeFileSync(OUTPUT_FILE, output);
                console.log("✅ color_matrix.csv generated successfully");
            }
        );
    }).on("error", (err) => {
        console.error("❌ Error processing CSV:", err);
    });

