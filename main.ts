// Daily Boost X manifest publisher for make.fun.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const fromDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const toDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(toDir, { recursive: true });
copyFileSync(join(fromDir, "POSTS.json"), join(toDir, "POSTS.json"));
console.log(`Quote manifest copied to ${toDir}.`);
