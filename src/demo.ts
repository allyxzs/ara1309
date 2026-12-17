// demo.ts — deterministic offline demo: 6 fictional projects, fixed date.
// All names/traditions below are invented for the demo; no real community
// is described or represented.
import { planejar } from "./patrimonio.ts";
import type { Plano, ProjetoEntrada } from "./patrimonio.ts";

export const DATA_REFERENCIA = "2026-12-17";

export const PROJETOS_DEMO: ProjetoEntrada[] = [
  { name: "Copper Repoussé Tray", tradition: "fictional riverside metalwork", technique: "repoussé and chasing",
    materials: ["copper sheet", "beeswax"], complexity: 3, sacred: false, communityConsent: true,
    contextResearched: true, materialsSourcedResponsibly: true, mentorAvailable: true },
  { name: "Woven Story Cloth", tradition: "fictional highland weaving", technique: "backstrap loom",
    materials: ["cotton yarn", "natural dyes"], complexity: 4, sacred: false, communityConsent: true,
    contextResearched: true, materialsSourcedResponsibly: false, mentorAvailable: true },
  { name: "Ceremonial Mask Study", tradition: "fictional festival carving", technique: "wood carving",
    materials: ["fallen wood", "pigments"], complexity: 5, sacred: true, communityConsent: false,
    contextResearched: false, materialsSourcedResponsibly: false, mentorAvailable: false },
  { name: "Clay Water Jar", tradition: "fictional desert pottery", technique: "coil building",
    materials: ["local clay"], complexity: 2, sacred: false, communityConsent: false,
    contextResearched: false, materialsSourcedResponsibly: true, mentorAvailable: false },
  { name: "Sacred Chant Archive", tradition: "fictional coastal song tradition", technique: "audio documentation",
    materials: ["recorder", "notebooks"], complexity: 4, sacred: true, communityConsent: true,
    contextResearched: true, materialsSourcedResponsibly: true, mentorAvailable: true },
  { name: "Paper Kite Festival Piece", tradition: "fictional harbour kite making", technique: "bamboo and paper",
    materials: [], complexity: 1, sacred: false, communityConsent: true,
    contextResearched: false, materialsSourcedResponsibly: false, mentorAvailable: false },
];

export function executarDemo(): Plano {
  return planejar(PROJETOS_DEMO, DATA_REFERENCIA);
}

const ROTULOS = {
  en: { title: "demo (fictional projects)", projects: "Projects", avg: "Average readiness",
    weeks: "Weeks (sequential)", budget: "Budget", units: "units", alerts: "Alerts",
    most: "Most ready", attention: "Needs attention", rec: "Recommendations",
    note: ["Note: projects described by you (fictional in the demo). This does",
      "not replace holder communities or heritage specialists, and a",
      "sacred reference without community consent stays blocked."] },
  pt: { title: "demo (projetos fictícios)", projects: "Projetos", avg: "Prontidão média",
    weeks: "Semanas (sequencial)", budget: "Orçamento", units: "unidades", alerts: "Alertas",
    most: "Mais pronto", attention: "Precisa de atenção", rec: "Recomendações",
    note: ["Nota: projetos descritos por você (fictícios na demo). Isto não",
      "substitui comunidades detentoras nem especialistas de patrimônio,",
      "e referência sagrada sem consentimento comunitário fica bloqueada."] },
  es: { title: "demo (proyectos ficticios)", projects: "Proyectos", avg: "Preparación media",
    weeks: "Semanas (secuencial)", budget: "Presupuesto", units: "unidades", alerts: "Alertas",
    most: "Más preparado", attention: "Necesita atención", rec: "Recomendaciones",
    note: ["Nota: proyectos descritos por ti (ficticios en la demo). Esto no",
      "reemplaza a las comunidades titulares ni a especialistas en",
      "patrimonio, y una referencia sagrada sin consentimiento queda bloqueada."] },
} as const;
export type IdiomaCli = keyof typeof ROTULOS;

export function relatorioDemo(a: Plano = executarDemo(), titulo?: string, lang: IdiomaCli = "en"): string {
  const r = ROTULOS[lang];
  const s = a.summary;
  const lines = [
    `ARA 1309 Cultural Heritage Atelier — ${titulo ?? r.title} (${s.referenceDate})`,
    `${r.projects}: ${s.projectCount} · ${r.avg}: ${s.averageReadiness}/100 · ${r.weeks}: ${s.totalWeeksSequential} · ${r.budget}: ${s.totalBudgetUnits} ${r.units}`,
    `Bands: ready ${s.bands.ready} · almost ${s.bands.almost} · research ${s.bands.research} · pause ${s.bands.pause} · blocked ${s.bands.blocked}`,
    "",
    ...a.projects.map((p) =>
      `  ${p.name.padEnd(28)} readiness ${String(p.readiness).padStart(3)}/100  ${p.band.padEnd(8)} ${p.estimatedWeeks}w  ${p.budgetUnits}u  steps: ${p.steps.join(" → ")}`),
    "",
    `${r.alerts}: ${a.alerts.length} (critical ${s.alertCounts.critical}, high ${s.alertCounts.high}, medium ${s.alertCounts.medium}, low ${s.alertCounts.low})`,
    ...a.alerts.map((al) => `  [${al.severity}] ${al.project} ${al.type} — ${al.detail}`),
    "",
    `${r.most}: ${s.mostReadyProject} · ${r.attention}: ${s.needsAttentionProject}`,
    `${r.rec}: ${s.recommendations.join(", ")}`,
    ...r.note,
  ];
  return lines.join("\n") + "\n";
}
