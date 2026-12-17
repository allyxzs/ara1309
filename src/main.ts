// main.ts — CLI of ARA 1309 Cultural Heritage Atelier
// (Ateliê de Patrimônio Cultural).
//
//   bin/ara1309 demo [--json] [--lang en|pt|es]
//   bin/ara1309 plan exemplo/projetos.json [--json] [--lang en|pt|es]
//   bin/ara1309 grafico [file.svg]
//   bin/ara1309 serve [--porta 13090]
//   bin/ara1309 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { planejar, ErroPatrimonio } from "./patrimonio.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import type { IdiomaCli } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1309 · Cultural Heritage Atelier ${VERSAO}
A restoration bench for projects inspired by cultural heritage — local and private.

Describe projects (tradition, technique, materials, complexity 1–5,
whether the reference is sacred, and whether the holder community has
consented) and get a readiness score (0–100), estimated weeks, a budget
in abstract units, ordered steps and alerts. A sacred reference without
community consent is blocked, whatever the score. This does not replace
holder communities or heritage specialists.

Usage:
  ./bin/ara1309 demo                          offline demo (fictional projects)
  ./bin/ara1309 demo --json                   the same demo as JSON
  ./bin/ara1309 demo --lang pt                demo report in Portuguese (en|pt|es)
  ./bin/ara1309 plan exemplo/projetos.json    plan projects from a JSON file
  ./bin/ara1309 plan file.json --json         full plan as JSON
  ./bin/ara1309 grafico                       print assets/grafico.svg
  ./bin/ara1309 grafico out.svg               write the chart to out.svg
  ./bin/ara1309 serve                         bench at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1309 --version                     version
  ./bin/ara1309 help                          this help

Input JSON: an array of projects, or {"projects":[...]}. Each project:
  name, tradition, technique, materials (array of strings),
  complexity (integer 1–5), sacred (boolean),
  communityConsent (boolean), and optionally contextResearched,
  materialsSourcedResponsibly, mentorAvailable (booleans).
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}
function idioma(args: string[]): IdiomaCli {
  const v = opcao(args, "--lang") ?? "en";
  if (v !== "en" && v !== "pt" && v !== "es")
    throw new ErroPatrimonio("--lang must be en, pt or es");
  return v;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1309 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2)
        : relatorioDemo(demo, undefined, idioma(rest)).trimEnd());
    } else if (cmd === "plan" || cmd === "planejar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroPatrimonio("usage: ara1309 plan <projects.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroPatrimonio(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const plano = planejar(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(plano, null, 2)
        : relatorioDemo(plano, `plan of ${file}`, idioma(rest)).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroPatrimonio("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
