// Boost X manifest publisher for the daily make.fun round.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const fromDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const toDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(toDir, { recursive: true });
copyFileSync(join(fromDir, "POSTS.json"), join(toDir, "POSTS.json"));
console.log(`Manifest delivered into ${toDir}.`);
