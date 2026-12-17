# ARA 1309 · Taller de Patrimonio Cultural

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo de ARA 1309](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1309" width="96">

> **Consentimiento antes que oficio.** Un banco de restauración en cobre
> que planifica proyectos inspirados en el patrimonio cultural —
> preparación, semanas, unidades de presupuesto y pasos, con el
> consentimiento comunitario como estructura, no decoración.

ARA 1309 · Ateliê de Patrimônio Cultural — crea proyectos inspirados en el
patrimonio cultural (familia ARA 13xx · Cultura, Memoria y Futuro).
Funciona **solo en tu máquina** en `http://127.0.0.1:13090/`: sin cuenta,
sin telemetría, sin red externa, cero dependencias (biblioteca estándar de
Node 22+, TypeScript con type stripping nativo).

## Qué hace

Describe cada proyecto — `name`, `tradition`, `technique`, `materials`,
`complexity` (1–5), si la referencia es `sacred` (sagrada) y si la
comunidad titular dio `communityConsent` (más los opcionales
`contextResearched`, `materialsSourcedResponsibly`, `mentorAvailable`) — y
el banco devuelve, por proyecto:

- **Preparación (0–100)** — consentimiento 30 · investigación de contexto
  25 · materiales 20 · mentor 15 · simplicidad 10 — y una franja:
  `ready` / `almost` / `research` / `pause` / `blocked`.
- **Semanas estimadas** y **presupuesto en unidades abstractas** (unidades
  de planificación, no dinero: conviértelas con tus costos locales).
- **Pasos ordenados**: investigar el contexto → buscar/confirmar
  consentimiento → obtener materiales con responsabilidad → encontrar un
  mentor → prototipar en pequeño → hacer con cuidado → documentar →
  devolver a la comunidad.
- **Alertas** con severidad: referencia sagrada sin consentimiento
  (crítica), consentimiento sin confirmar, falta de investigación de
  contexto, origen de materiales desconocido, sin materiales, sin mentor,
  muy complejo.

**Una referencia sagrada sin consentimiento comunitario queda `blocked` y
su preparación se limita a 49** — ninguna combinación de los demás campos
la vuelve «lista». El resumen añade preparación media, semanas
secuenciales, presupuesto total en unidades, conteos de franjas/alertas,
el proyecto más preparado, el que necesita atención y recomendaciones.

## Demo (salida real, proyectos ficticios)

```console
$ ./bin/ara1309 demo --lang es
ARA 1309 Cultural Heritage Atelier — demo (proyectos ficticios) (2026-12-17)
Proyectos: 6 · Preparación media: 69.2/100 · Semanas (secuencial): 72 · Presupuesto: 1675 unidades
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
Más preparado: Copper Repoussé Tray · Necesita atención: Ceremonial Mask Study
Recomendaciones: resolve-consent-before-anything, research-context-first, confirm-materials-origin, find-mentors, start-with-ready-projects
```

![Banco de restauración de ARA 1309](assets/print.png)

![Preparación por proyecto de la demo](assets/grafico.svg)

## Cómo ejecutar

Requiere Node.js 22.18+ (type stripping nativo de TypeScript). Sin
instalación, sin dependencias.

```bash
./bin/ara1309 demo                          # demo sin conexión (proyectos ficticios)
./bin/ara1309 demo --lang es                # informe en español (en|pt|es)
./bin/ara1309 plan exemplo/projetos.json    # planifica tus proyectos desde un JSON
./bin/ara1309 plan exemplo/projetos.json --json
./bin/ara1309 grafico                       # imprime el gráfico SVG determinista
./bin/ara1309 serve                         # banco en http://127.0.0.1:13090/
./bin/ara1309 --version
make test                                   # node --test tests/*.test.ts
make check                                  # pruebas + diff del gráfico + demo + ejemplo
```

El JSON de entrada es un arreglo de proyectos o `{"projects":[...]}` —
mira [`exemplo/projetos.json`](exemplo/projetos.json).

La página web es un banco de restauración oscuro en cobre (vidrio
esmerilado, neón cobre, bandejas de proyecto etiquetadas) con interfaz
completa **EN / PT / ES**: selector de idioma visible, preferencia guardada
en `localStorage`, inglés por defecto, y un formulario para planificar tu
propio proyecto.

## API local (solo 127.0.0.1:13090)

| Ruta | Descripción |
|---|---|
| `GET /` | Página trilingüe del banco de restauración |
| `GET /api/health` | `{"ok":true,"agente":"ara1309","porta":13090}` |
| `GET /api/demo` | Plan de la demo ficticia determinista en JSON |
| `POST /api/plan` | Planifica `{"projects":[...]}` (alias: `POST /api/planejar`) |

## Pruebas

```bash
make test    # núcleo (puntuación/bloqueo), contrato del servidor, diccionarios trilingües + READMEs
make check   # + diff byte a byte de grafico.svg, demo y plan del ejemplo
```

## Privacidad

Todo es local y privado: el servidor escucha solo en `127.0.0.1`, sin CDN,
sin telemetría, sin cuenta y sin peticiones externas. Las descripciones de
tus proyectos nunca salen de la máquina. El único almacenamiento en el
navegador es la preferencia de idioma (`ara1309-lang` en `localStorage`).

## Límites honestos

- Este banco solo organiza proyectos **que tú describes**; los proyectos y
  tradiciones de la demo son ficticios y no representan a ninguna comunidad real.
- **No reemplaza a las comunidades titulares ni a especialistas en
  patrimonio**, y no puede conceder, verificar ni sustituir el
  consentimiento comunitario — solo la propia comunidad puede. Ante la
  duda, pregunta, acredita y devuelve.
- Preparación, semanas y unidades de presupuesto son heurísticas
  transparentes de planificación, no asesoría cultural, legal ni
  financiera; las unidades son abstractas y necesitan tu conversión a
  costos reales.
- No verifica la legalidad de los materiales (maderas protegidas, plumas,
  marfil…) ni cuestiones de propiedad intelectual/marca — verifícalas tú.

## Licencia

MIT © 2026 allyxzs — mira [LICENSE](LICENSE).
