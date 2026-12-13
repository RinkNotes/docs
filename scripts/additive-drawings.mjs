// D5/D6 assets only: semantic names keep build 16's coach section separate from
// the frozen build 9 M7_* reel drawings. No MDX, navigation, or global CSS writes.
// Call through drawings.mjs --additive <guide.html> <RINKLINK.md> [--check].
import { decode, innerOf, scopeRules, spriteInliner, toJsx } from "./convert.mjs";

const docsRoot = new URL("../", import.meta.url);
const fixtureURL = new URL("fixtures/send-to-video.html", import.meta.url);
const sharingFixtureURL = new URL("fixtures/coach-sharing.html", import.meta.url);
const COACH = [
  ["m7-1", "CoachMoment", "Make it a coach moment"],
  ["m7-2", "CoachNote", "Add a short note"],
  ["m7-3", "CoachFrameDrawing", "Draw on a frame"],
  ["m7-4", "CoachDrawingSteps", "Colours and steps"],
  ["m7-5", "CoachReel", "Make the coach reel"],
  ["m7-6", "CoachMomentFilter", "Only the coach moments"],
];
const HANDOFF = [
  ["send-to-video", "SendToVideo", "rn-lshot rn-handoff-shot not-prose"],
  ["receive-from-lineups", "ReceiveFromLineups", "rn-shot rn-handoff-shot not-prose"],
];
const COACH_SELECTORS = [".verd", ".verd.good", ".verd.better", ".drawn", ".drawn.ghost", ".darrow", ".darrow::after"];
const escapeRE = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const normalize = (s) => decode(s).replace(/\s+/g, " ").trim();
const digest = async (s) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].map((n) => n.toString(16).padStart(2, "0")).join("");

function section(html, id) {
  const match = html.match(new RegExp(`<section id="${escapeRE(id)}"[^>]*>([\\s\\S]*?)</section>`));
  if (!match) throw new Error(`missing source section #${id}`);
  return match[1];
}
function stage(html) {
  const start = html.indexOf('<div class="stage">');
  if (start < 0) throw new Error("missing drawing stage");
  return innerOf(html, start);
}
function component({ name, wrapper, html, source }) {
  return `\n// ${source}\nexport const ${name} = () => (\n  <div className="${wrapper}">\n${toJsx(html, 4)}\n  </div>\n);\n`;
}

// Every word in the D5 fixture must come from the explicitly approved screen
// tables. Comments reserve unknown controls; nothing invents their wording.
function checkHandoffWording(fixture, wording) {
  const approved = wording.match(/### 13\.1[\s\S]*?(?=\n## 14\.)/)?.[0];
  if (!approved || !wording.includes("The user approved every line of screen wording in both tables")) {
    throw new Error("cannot find RINKLINK §13's approved screen wording");
  }
  const allowed = [...approved.matchAll(/`([^`]+)`|"([^"]+)"/g)].map((m) => normalize(m[1] ?? m[2]));
  const src = fixture.replace(/<!--[\s\S]*?-->/g, "");
  const visible = [...src.matchAll(/>([^<>]+)</g)].map((m) => normalize(m[1]));
  const labels = [...src.matchAll(/aria-label="([^"]+)"/g)].map((m) => normalize(m[1]));
  for (const text of [...visible, ...labels].filter(Boolean)) {
    if (!allowed.includes(text)) throw new Error(`D5 text lacks an exact approved source: ${text}`);
  }
  if (/<(?:script|img|iframe|input)\b|\b(?:src|href)\s*=/i.test(src)) throw new Error("D5 fixture must remain a static local drawing");
}

function checkSharingWording(fixture, home) {
  // This is the already-approved D1 sentence, not the still-draft web controls.
  const approved = home.match(/^- (Choose who sees each note: (coaches only), (the players' families), or (the team)\. (Coming)\.)$/m);
  if (!approved) throw new Error("cannot find the exact approved D1 sharing sentence on the docs home page");
  const src = fixture.replace(/<!--[\s\S]*?-->/g, "");
  const visible = [...src.matchAll(/>([^<>]+)</g)].map((m) => normalize(m[1])).filter(Boolean);
  const labels = [...src.matchAll(/aria-label="([^"]+)"/g)].map((m) => normalize(m[1]));
  const expected = [approved[5], approved[2], approved[3], approved[4]];
  if (JSON.stringify(visible) !== JSON.stringify(expected) || labels.length !== 1 || labels[0] !== approved[1]) {
    throw new Error("sharing diagram differs from the approved D1 words");
  }
  if (/<(?:script|img|iframe|input|button)\b|\b(?:src|href|tabindex)\s*=/i.test(src)) throw new Error("sharing diagram must remain a static concept, without controls");
  return approved[1];
}

// Returns the same source fragments used for JSX so a local review gallery can
// render them without Mintlify. For HTML, rename class token s to rn-s, just as
// toJsx does. Load drawings.css, lineups-drawings.css, additive-drawings.css and
// visual-refinements.css. The .dark ancestor selects the existing docs theme.
export async function buildAdditiveDrawings(guidePath, wordingPath) {
  const [guide, wording, fixture, sharingFixture, home] = await Promise.all([
    Deno.readTextFile(guidePath), Deno.readTextFile(wordingPath), Deno.readTextFile(fixtureURL),
    Deno.readTextFile(sharingFixtureURL), Deno.readTextFile(new URL("index.mdx", docsRoot)),
  ]);
  checkHandoffWording(fixture, wording);
  const sharingSentence = checkSharingWording(sharingFixture, home);
  const build = guide.match(/version 0\.1 \((\d+)\)/)?.[1];
  if (!build) throw new Error("missing tester-guide build provenance");
  const coachSource = section(guide, "m-coach");
  const articles = [...coachSource.matchAll(/<article class="step[^"]*" id="([\w-]+)">([\s\S]*?)<\/article>/g)];
  if (articles.length !== COACH.length) throw new Error("the approved six-drawing coach section has changed");
  const inlineSprites = spriteInliner(guide);
  const coach = COACH.map(([id, name, title]) => {
    const article = articles.find((m) => m[1] === id)?.[2];
    if (!article || !article.includes(`</span>${title}</h3>`)) throw new Error(`coach source moved: #${id} ${title}`);
    return { name, wrapper: "rn-shot rn-coach-shot not-prose", html: inlineSprites(stage(article)), source: `video/docs/testers/index.html#${id}: ${title}` };
  });
  const handoff = HANDOFF.map(([id, name, wrapper]) => ({
    name, wrapper, html: stage(section(fixture, id)), source: `scripts/fixtures/send-to-video.html#${id}; RINKLINK §13 approved screen words`,
  }));
  const sharing = {
    name: "CoachSharingLevels", wrapper: "rn-shot rn-sharing-shot not-prose",
    html: stage(section(sharingFixture, "coach-sharing-levels")),
    source: "scripts/fixtures/coach-sharing.html#coach-sharing-levels; approved D1 sentence in index.mdx",
  };
  const guideHash = await digest(guide);
  const wordingHash = await digest(wording);
  const fixtureHash = await digest(fixture);
  const header = "// Made by drawings.mjs --additive. Don't edit generated files by hand.\n";
  const coachJSX = header + `// D6: approved tester-guide build 0.1 (${build}), source SHA-256 ${guideHash}.\n// New page prose/navigation are owned separately; these assets do not publish a page.\n` + coach.map(component).join("");
  const handoffJSX = header + `// D5: design-only assets; insert into a how-to only after the feature ships.\n// RINKLINK §13 screen wording approved 2026-12-08; source SHA-256 ${wordingHash}.\n// Fixture SHA-256 ${fixtureHash}.\n// Empty prose slot: copy owner supplies the approved steps.\n// Empty screen slots: L1 selection and L2 review await their approved screen sources.\n` + handoff.map(component).join("");
  const sharingJSX = header + `// Concept only: the approved D1 sharing sentence, with Coming retained.\n// Approved sentence SHA-256 ${await digest(sharingSentence)}.\n// Empty placement slot: copy owner decides the D1/D6 page position and prose.\n// Separate from today's local Mac features; no draft sharing controls or page publication.\n` + component(sharing);

  // Copy only the seven missing coach primitives. Existing base frames, controls,
  // fonts, palette and paint layer remain owned by their frozen/shared stylesheets.
  const coachCSS = COACH_SELECTORS.map((selector) => {
    const body = guide.match(new RegExp(`^${escapeRE(selector)}\\{([^}]*)\\}`, "m"))?.[1];
    if (!body) throw new Error(`missing coach style ${selector}`);
    return `${selector}{${body.replaceAll("#3fb950", "var(--a-gb)").replaceAll("#d29922", "var(--a-amber)")}}`;
  }).join("\n");
  const css = `/* Additive D6 primitives from tester-guide build 0.1 (${build}).\n   Generated by drawings.mjs --additive; no frozen drawing or global selector changes.\n   Uses the existing docs fonts, dark app palette, base frames and paint layer. */\n` + scopeRules(coachCSS, ".rn-shot.rn-coach-shot", /$a/)
    + `/* The small coach-note placeholder needs the existing muted tone rather than\n   the source's faint inline tone. Scope this paint-only override to that field. */\n.rn-shot.rn-coach-shot .fbox[style*="--a-ghost"]{color:var(--a-muted)!important}\n`
    + `/* D1's future sharing concept: neutral audience nodes, not app controls. */\n.rn-shot.rn-sharing-shot .rn-sharing{display:grid;gap:14px;width:100%;max-width:560px}\n.rn-shot.rn-sharing-shot .rn-sharing-status{justify-self:center;padding:.3em .7em;border:1px solid var(--line2);border-radius:99em;color:var(--ink);font-size:.85em}\n.rn-shot.rn-sharing-shot .rn-sharing-audiences{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\n.rn-shot.rn-sharing-shot .rn-sharing-node{display:flex;align-items:center;justify-content:center;padding:.65em .9em;border:1px solid var(--line2);border-radius:1em;background:var(--panel);color:var(--ink);font-size:.85em;text-align:center}\n@media(max-width:640px){.rn-shot.rn-sharing-shot .rn-sharing-audiences{grid-template-columns:1fr}}\n`;
  return {
    drawings: [...handoff, ...coach, sharing],
    files: new Map([
      ["snippets/video/coach-notes.jsx", coachJSX],
      ["snippets/lineups/send-to-video.jsx", handoffJSX],
      ["snippets/video/coach-sharing.jsx", sharingJSX],
      ["additive-drawings.css", css],
    ]),
  };
}

export async function generateAdditiveDrawings(args) {
  const [guidePath, wordingPath, mode] = args;
  if (!guidePath || !wordingPath || args.length > 3 || (mode && mode !== "--check")) {
    throw new Error("usage: drawings.mjs --additive <guide.html> <RINKLINK.md> [--check]");
  }
  const result = await buildAdditiveDrawings(guidePath, wordingPath);
  for (const [relative, contents] of result.files) {
    const path = new URL(relative, docsRoot);
    if (mode === "--check") {
      if (await Deno.readTextFile(path) !== contents) throw new Error(`generated drawing is stale: ${relative}`);
    } else {
      await Deno.mkdir(new URL("./", path), { recursive: true });
      await Deno.writeTextFile(path, contents);
    }
  }
  console.log(`${mode === "--check" ? "checked" : "generated"}: 2 D5 drawings, 6 D6 drawings, 1 sharing concept, 4 additive files; frozen snippets and global CSS untouched`);
}
