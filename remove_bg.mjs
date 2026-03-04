import { Jimp } from "jimp";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
    const inputPath = path.join(__dirname, "public", "logo.png");
    const outputPath = path.join(__dirname, "public", "logo-nobg.png");

    // Read the image
    const image = await Jimp.read(inputPath);

    // We will assume the top-left pixel is the background color,
    // or generally pure white. Let's make all white or near-white pixels transparent.
    const targetColor = 0xFFFFFFFF; // pure white with full alpha

    // We can scan each pixel
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
        const r = this.bitmap.data[idx];
        const g = this.bitmap.data[idx + 1];
        const b = this.bitmap.data[idx + 2];
        const a = this.bitmap.data[idx + 3];

        // If it's very close to white, make it transparent
        if (r > 240 && g > 240 && b > 240) {
            this.bitmap.data[idx + 3] = 0; // Set alpha to 0
        }
    });

    // Save the new image
    await image.write(outputPath);
    console.log("Successfully created logo-nobg.png");
}

main().catch(console.error);
