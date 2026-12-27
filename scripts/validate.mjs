import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../data.js", import.meta.url), "utf8");
const window = {};
eval(src.replace("window.UCL_DATA", "window.UCL_DATA"));
const teams = window.UCL_DATA;
let errors = 0, warnings = 0;
const fail = m => { console.error("ERROR:", m); errors++; };
const warn = m => { console.warn("AVISO:", m); warnings++; };
if (!Array.isArray(teams) || teams.length !== 36) fail(`Se esperaban 36 equipos, hay ${teams?.length}`);
for (let pot = 1; pot <= 4; pot++) {
  const n = teams.filter(t => t.pot === pot).length;
  if (n !== 9) fail(`Bombo ${pot}: se esperaban 9 equipos, hay ${n}`);
}
const ids = new Set(), shorts = new Set(), seen = new Map();
for (const t of teams) {
  if (ids.has(t.id)) fail(`ID duplicado: ${t.id}`); ids.add(t.id);
  if (shorts.has(t.short)) fail(`Abreviatura duplicada: ${t.short}`); shorts.add(t.short);
  if (!t.players?.length) fail(`${t.name} sin jugadores`);
  const local = new Set();
  for (const p of t.players || []) {
    if (local.has(p)) warn(`${p} repetido en ${t.name}`); local.add(p);
    if (seen.has(p) && seen.get(p) !== t.name) warn(`${p} aparece en ${seen.get(p)} y en ${t.name}`);
    else seen.set(p, t.name);
  }
}
console.log(`${teams.length} equipos, ${seen.size} jugadores únicos, ${errors} errores, ${warnings} avisos`);
process.exit(errors ? 1 : 0);
