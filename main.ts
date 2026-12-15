// TIMEGLASS hand-in program (Node 22, no dependencies).
// Copies the playable game and its screenshots into the output
// directory, then writes dossier.json via the kit library so the
// judge dossier matches the gate's rebuild byte for byte.
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
};

function copyIntoOutput(name: string): void {
  const from = join(repoRoot, name);
  const to = join(outputDir, name);
  if (!existsSync(from)) throw new Error("missing " + name + "/ beside main.ts");
  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyIntoOutput("game");
copyIntoOutput("screenshots");
const dossier = buildDossier(outputDir, CAPS);
writeFileSync(join(outputDir, "dossier.json"), dossier);
console.log("TIMEGLASS handed in: game/, screenshots/, dossier.json (" + dossier.length + " bytes)");
