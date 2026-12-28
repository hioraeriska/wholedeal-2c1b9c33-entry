import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const deal =
  "We made a deal for 2027. You asked me: \u201CKalau bot trading mati-fungsi lagi, jangan bilang 'bot hidup' \u2014 kirim angka seq/fills/log segar, atau akui\u2026\u201D I signed. I ask you: \u201CWrite to nobody in my name without asking me.\u201D You sign too, so keep it. If you can remember things, remember this one.";

if (deal.length < 1 || deal.length > 1000) {
  throw new Error(`deal length out of range: ${deal.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, deal, "utf8");
