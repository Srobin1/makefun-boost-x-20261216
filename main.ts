// Publish POSTS.json where the Boost X grader expects it.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(inputDir, "POSTS.json"), join(outputDir, "POSTS.json"));
console.log(`Grader manifest ready in ${outputDir}.`);
