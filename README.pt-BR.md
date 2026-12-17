# ARA 1309 · Ateliê de Patrimônio Cultural

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1309](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1309" width="96">

> **Consentimento antes do ofício.** Uma bancada de restauro em cobre que
> planeja projetos inspirados em patrimônio cultural — prontidão, semanas,
> unidades de orçamento e etapas, com o consentimento comunitário como
> estrutura, não decoração.

ARA 1309 · Ateliê de Patrimônio Cultural — cria projetos inspirados em
patrimônio cultural (família ARA 13xx · Cultura, Memória & Futuro). Roda
**só na sua máquina** em `http://127.0.0.1:13090/`: sem conta, sem
telemetria, sem rede externa, zero dependências (biblioteca padrão do
Node 22+, TypeScript com type stripping nativo).

## O que faz

Descreva cada projeto — `name`, `tradition`, `technique`, `materials`,
`complexity` (1–5), se a referência é `sacred` (sagrada) e se a comunidade
detentora deu `communityConsent` (mais os opcionais `contextResearched`,
`materialsSourcedResponsibly`, `mentorAvailable`) — e a bancada devolve,
por projeto:

- **Prontidão (0–100)** — consentimento 30 · pesquisa de contexto 25 ·
  materiais 20 · mentor 15 · simplicidade 10 — e uma faixa:
  `ready` / `almost` / `research` / `pause` / `blocked`.
- **Semanas estimadas** e **orçamento em unidades abstratas** (unidades de
  planejamento, não dinheiro: converta com os seus custos locais).
- **Etapas ordenadas**: pesquisar o contexto → buscar/confirmar
  consentimento → obter materiais com responsabilidade → encontrar mentor
  → prototipar pequeno → fazer com cuidado → documentar → devolver à
  comunidade.
- **Alertas** com severidade: referência sagrada sem consentimento
  (crítico), consentimento não confirmado, falta de pesquisa de contexto,
  origem dos materiais desconhecida, sem materiais, sem mentor, muito
  complexo.

**Referência sagrada sem consentimento comunitário fica `blocked` e a
prontidão é limitada a 49** — nenhuma combinação dos outros campos a torna
"pronta". O resumo traz prontidão média, semanas sequenciais, orçamento
total em unidades, contagens de faixas/alertas, o projeto mais pronto, o
que precisa de atenção e recomendações.

## Demo (saída real, projetos fictícios)

```console
$ ./bin/ara1309 demo --lang pt
ARA 1309 Cultural Heritage Atelier — demo (projetos fictícios) (2026-12-17)
Projetos: 6 · Prontidão média: 69.2/100 · Semanas (sequencial): 72 · Orçamento: 1675 unidades
Bands: ready 3 · almost 1 · research 1 · pause 0 · blocked 1

  Copper Repoussé Tray         readiness  96/100  ready    10w  250u  steps: source-materials-responsibly → prototype-small → …
  Woven Story Cloth            readiness  86/100  ready    12w  310u  steps: source-materials-responsibly → prototype-small → …
  Ceremonial Mask Study        readiness  27/100  blocked  19w  450u  steps: research-context → seek-community-consent → …
  Clay Water Jar               readiness  59/100  almost   10w  195u  steps: research-context → confirm-community-consent → …
  Sacred Chant Archive         readiness  94/100  ready    14w  360u  steps: source-materials-responsibly → prototype-small → …
  Paper Kite Festival Piece    readiness  53/100  research  7w  110u  steps: research-context → source-materials-responsibly → …

Alertas: 12 (critical 1, high 2, medium 6, low 3)
  [critical] Ceremonial Mask Study sacred-without-consent — sacred reference without community consent — do not proceed; seek consent from the holder community first
  …
Mais pronto: Copper Repoussé Tray · Precisa de atenção: Ceremonial Mask Study
Recomendações: resolve-consent-before-anything, research-context-first, confirm-materials-origin, find-mentors, start-with-ready-projects
```

![Bancada de restauro do ARA 1309](assets/print.png)

![Prontidão por projeto da demo](assets/grafico.svg)

## Como rodar

Requer Node.js 22.18+ (type stripping nativo de TypeScript). Sem
instalação, sem dependências.

```bash
./bin/ara1309 demo                          # demo offline (projetos fictícios)
./bin/ara1309 demo --lang pt                # relatório em português (en|pt|es)
./bin/ara1309 plan exemplo/projetos.json    # planeja seus projetos de um JSON
./bin/ara1309 plan exemplo/projetos.json --json
./bin/ara1309 grafico                       # imprime o gráfico SVG determinístico
./bin/ara1309 serve                         # bancada em http://127.0.0.1:13090/
./bin/ara1309 --version
make test                                   # node --test tests/*.test.ts
make check                                  # testes + diff do gráfico + demo + exemplo
```

O JSON de entrada é um array de projetos ou `{"projects":[...]}` — veja
[`exemplo/projetos.json`](exemplo/projetos.json).

A página web é uma bancada de restauro escura em cobre (vidro fosco, neon
cobre, bandejas de projeto etiquetadas) com interface completa
**EN / PT / ES**: seletor de idioma visível, preferência salva em
`localStorage`, inglês como padrão, e formulário para planejar seu projeto.

## API local (só 127.0.0.1:13090)

| Rota | Descrição |
|---|---|
| `GET /` | Página trilíngue da bancada de restauro |
| `GET /api/health` | `{"ok":true,"agente":"ara1309","porta":13090}` |
| `GET /api/demo` | Plano da demo fictícia determinística em JSON |
| `POST /api/plan` | Planeja `{"projects":[...]}` (alias: `POST /api/planejar`) |

## Testes

```bash
make test    # núcleo (pontuação/bloqueio), contrato do servidor, dicionários trilíngues + READMEs
make check   # + diff byte a byte do grafico.svg, demo e plano do exemplo
```

## Privacidade

Tudo é local e privado: o servidor escuta só em `127.0.0.1`, sem CDN, sem
telemetria, sem conta e sem requisições externas. As descrições dos seus
projetos nunca saem da máquina. O único armazenamento no navegador é a
preferência de idioma (`ara1309-lang` no `localStorage`).

## Limites honestos

- Esta bancada só organiza projetos **que você descreve**; os projetos e
  tradições da demo são fictícios e não representam nenhuma comunidade real.
- **Não substitui comunidades detentoras nem especialistas de patrimônio**,
  e não pode conceder, verificar ou substituir o consentimento comunitário
  — só a própria comunidade pode. Na dúvida, pergunte, credite e devolva.
- Prontidão, semanas e unidades de orçamento são heurísticas transparentes
  de planejamento, não aconselhamento cultural, jurídico ou financeiro; as
  unidades são abstratas e precisam da sua conversão para custos reais.
- Não verifica a legalidade dos materiais (madeiras protegidas, penas,
  marfim…) nem questões de propriedade intelectual/marca — confira você.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
