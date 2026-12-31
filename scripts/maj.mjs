// Mise a jour de data/base.json, lancee chaque jour par .github/workflows/quotidien.yml
import {readFileSync, writeFileSync, existsSync} from "node:fs";
const lire = f => readFileSync(new URL("../" + f, import.meta.url), "utf8");
const code = lire("index.html").match(/\/\*<sources>([\s\S]*?)\/\*<\/sources>\*\//)[0];
const {aFaire, adresse, ranger, cle, EXCLUS} = new Function(code + "\nreturn {aFaire, adresse, ranger, cle, EXCLUS}")();
const fichier = new URL("../data/base.json", import.meta.url);
const avant = existsSync(fichier) ? JSON.parse(readFileSync(fichier, "utf8")) : {gens: [], faits: {}};
const base = Object.fromEntries(avant.gens.map(x => [x.i, x])), faits = avant.faits;
const agent = `GauchisteOuDroitard/1.0 (https://github.com/${process.env.GITHUB_REPOSITORY || "local"})`;
const pause = ms => new Promise(r => setTimeout(r, ms));
let rates = 0;
for (const x of aFaire(faits)) {
  let ok = false;
  for (let essai = 1; essai <= 4 && !ok; essai++) {
    try {
      const r = await fetch(adresse(x), {headers: {"User-Agent": agent, Accept: "application/sparql-results+json"}, signal: AbortSignal.timeout(70000)});
      if (!r.ok) throw Error("HTTP " + r.status);
      ranger(base, (await r.json()).results.bindings, x); faits[cle(x)] = Date.now(); ok = true;
    } catch (e) { console.log(cle(x), "essai", essai, e.message); await pause(+(process.env.ATTENTE ?? 5000) * essai) }
  }
  if (!ok) rates++;                    // sera retente demain
  await pause(+(process.env.ATTENTE ?? 1000));
}
const gens = Object.values(base).filter(x => !EXCLUS.includes(x.i)).sort((a, b) => a.i.localeCompare(b.i));
JSON.parse(lire("data/fiches.json"));  // une erreur de frappe dans les fiches arrete tout ici, avant la mise en ligne
writeFileSync(fichier, `{"faits":${JSON.stringify(faits)},"gens":[\n${gens.map(x => JSON.stringify(x)).join(",\n")}\n]}\n`);
console.log(`${avant.gens.length} -> ${gens.length} personnes, ${rates} source(s) a retenter`);
if (!gens.length) process.exit(1);
