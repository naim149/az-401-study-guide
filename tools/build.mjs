// Builds the single-file guide and the print PDF from the chapters in guide/.
// Needs Node, Playwright's Chromium and pdftotext (poppler-utils).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { Marked } from 'marked';
import { gfmHeadingId } from 'marked-gfm-heading-id';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const repo = 'https://github.com/naim149/az-401-study-guide';
const edition = 'January 1, 2027';
const slug = h => h.replace(/`/g, '').toLowerCase().replace(/[^\p{L}\p{N}_\- ]/gu, '').replace(/ /g, '-');
const noCode = t => t.replace(/^```[\s\S]*?^```/gm, '');

// short = running header in the PDF
const chapters = [
  ['guide/00-exam-map.md', 'Exam map'],
  ['guide/domain-1-processes-and-communication.md', 'Domain 1: Processes and communication'],
  ['guide/domain-2-source-control.md', 'Domain 2: Source control'],
  ['guide/domain-3-build-and-release.md', 'Domain 3: Build and release pipelines'],
  ['guide/domain-4-security-and-compliance.md', 'Domain 4: Security and compliance'],
  ['guide/domain-5-instrumentation.md', 'Domain 5: Instrumentation and AI operations'],
  ['guide/artifact-reading-labs.md', 'Artifact reading labs'],
  ['guide/reference-tables.md', 'Reference tables'],
  ['guide/self-check.md', 'Complete self-check'],
  ['skills-checklist.md', 'Skills checklist'],
  ['dates-and-changes.md', 'Dates and recent changes'],
  ['sources.md', 'Sources'],
].map(([file, short]) => {
  let md = read(file)
    .replace(/\n---\n\n[^\n]*\n$/, '\n')                       // page navigation
    .replace(/ · \[All domains\][^\n]*/, '')
    .replace(/\*\*In this chapter\*\*\n\n(?:- [^\n]*\n)+\n/, '') // replaced by the full contents
    .replace(/\n## Changes to this guide[\s\S]*$/, '\n');
  const title = md.match(/^# (.+)$/m)[1];
  return { file, short, title, md };
});

// Links between files become links inside the one document.
const top = Object.fromEntries(chapters.map(c => [path.basename(c.file), slug(c.title)]));
for (const c of chapters) {
  c.md = c.md
    .replace(/\]\((?:\.\.\/)?(?:guide\/)?([\w-]+\.md)(?:#([^)]+))?\)/g, (m, f, a) => {
      if (!top[f]) throw new Error(`${c.file}: no target for ${m}`);
      return `](#${a || top[f]})`;
    })
    .replaceAll('](../../issues)', `](${repo}/issues)`);
  c.sections = [...noCode(c.md).matchAll(/^## (.+)$/gm)].map(m => m[1]);
}
const listed = c => /^(guide\/domain|guide\/artifact)/.test(c.file);

// ---------- one Markdown file
const demote = md => md.split(/(^```[\s\S]*?^```)/m).map((p, i) => i % 2 ? p : p.replace(/^#/gm, '##')).join('');
const toc = chapters.map(c => `- [${c.title}](#${slug(c.title)})` +
  (listed(c) ? c.sections.map(s => `\n  - [${s}](#${slug(s)})`).join('') : '')).join('\n');
fs.writeFileSync(path.join(root, 'AZ-401-study-guide.md'), `# AZ-401 study guide

The complete guide to **Exam AZ-401: Designing and Implementing Microsoft Agentic DevOps Solutions** in one Markdown file.

By [Naim Saad](https://github.com/naim149) · Edition of ${edition} · [Latest version, separate chapters and PDF](${repo}) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

> [!IMPORTANT]
> This is not an exam dump. It contains no real exam questions, answer choices or recollections of the exam. Everything here comes from Microsoft's public skills outline and public product documentation, and every scenario is an original teaching example. This project is not affiliated with or endorsed by Microsoft or GitHub.

## Contents

${toc}

${chapters.map(c => demote(c.md).trim()).join('\n\n---\n\n')}
`);

// ---------- print PDF
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const answers = [];
const marked = new Marked(gfmHeadingId());
const body = chapters.map((c, i) => {
  let n = 0;
  const md = c.md
    .replace(/<details>\n<summary><b>Mini drill:<\/b> (.*?)<\/summary>\n\n([\s\S]*?)\n\n<\/details>/g, (m, q, a) => {
      const id = answers.length + 1;
      if (!n++) answers.push({ id, q, a, chapter: c.short }); else answers.push({ id, q, a });
      return `<div class="drill" id="drill-${id}"><b>Mini drill ${id}.</b> ${q} <a href="#answer-${id}">Answer on page <span data-page="answer-${id}"></span></a></div>`;
    });
  let html = marked.parse(md);
  html = html.replace(/<li><input [^>]*> ?/g, '<li class="tick">');
  return `<section class="s${i}${c.file === 'sources.md' ? ' links' : ''}" id="c${i}">${html}</section>`;
});
const answerHtml = `<section class="sa" id="answers"><h1>Mini drill answers</h1>` + answers.map(x =>
  (x.chapter ? `<h2 class="small">${x.chapter}</h2>` : '') +
  `<div class="answer" id="answer-${x.id}"><p><b><a href="#drill-${x.id}">${x.id}.</a> ${x.q}</b></p>${marked.parse(x.a)}</div>`).join('') + '</section>';
const at = chapters.findIndex(c => c.file === 'skills-checklist.md');
body.splice(at, 0, answerHtml);

const entry = (id, text, cls) => `<a class="${cls}" href="#${id}"><span>${esc(text).replace(/`/g, '')}</span><i></i><span data-page="${id}"></span></a>`;
const tocRows = chapters.map((c, i) => (i === at ? entry('answers', 'Mini drill answers', 't1') : '') + entry('c' + i, c.title, 't1') +
  (listed(c) ? c.sections.map(s => entry(slug(s), s, 't2')).join('') : '')).join('');

const named = [...chapters.map((c, i) => ['s' + i, c.short]), ['sa', 'Mini drill answers']]
  .map(([k, t]) => `.${k}{page:${k}}@page ${k}{@top-left{content:"${t}"}}`).join('\n');
const css = `
@page{size:A4;margin:21mm 20mm 19mm;font:9pt Carlito,Calibri,Arial,sans-serif;color:#57606a;
  @top-left{content:"Contents"} @top-right{content:"AZ-401 study guide"} @bottom-right{content:counter(page)} @bottom-left{content:"Edition of ${edition}"}}
@page cover{margin:0;@top-left{content:none}@top-right{content:none}@bottom-left{content:none}@bottom-right{content:none}}
${named}
*{box-sizing:border-box}
body{margin:0;font:10.6pt/1.42 Carlito,Calibri,Arial,sans-serif;font-variant-ligatures:none;color:#1b1f24}
section,.toc{break-before:page}
h1,h2,h3{line-height:1.25;break-after:avoid;font-weight:700}
h1{font-size:24pt;margin:0 0 12pt;letter-spacing:-.01em}
h2{font-size:15pt;margin:20pt 0 5pt}
h3{font-size:12pt;margin:14pt 0 4pt;color:#0b4f8a}
h2.small{font-size:12pt;color:#0b4f8a;margin:14pt 0 4pt}
p{margin:0 0 7pt;orphans:3;widows:3} ul{margin:0 0 8pt;padding-left:15pt} li{margin:2pt 0}
p:has(+pre),p:has(+table),p:has(+ul){break-after:avoid}
.links ul{columns:2;column-gap:10mm}
li.tick{list-style:none;position:relative}
li.tick::before{content:"";position:absolute;left:-14pt;top:2.5pt;width:8pt;height:8pt;border:.8pt solid #57606a}
table{border-collapse:collapse;width:100%;font-size:10pt;line-height:1.4;margin:8pt 0 10pt;break-inside:avoid}
th{background:#eaf1f8;font-weight:700} th,td{border:.5pt solid #c5cdd5;text-align:left;padding:4pt 6pt;vertical-align:top}
pre{background:#f4f6f8;border:.5pt solid #d5dbe1;padding:7pt 9pt;margin:7pt 0 9pt;white-space:pre-wrap;break-inside:avoid;font:7.9pt/1.45 "DejaVu Sans Mono",Consolas,monospace}
code{font-family:"DejaVu Sans Mono",Consolas,monospace;font-size:.8em;overflow-wrap:anywhere} pre code{font-size:1em}
a{color:#0b57a4;text-decoration:none}
.drill{border:.8pt solid #0b57a4;padding:6pt 9pt;margin:9pt 0 11pt;break-inside:avoid}
.drill a{white-space:nowrap;font-size:10pt}
.answer{break-inside:avoid;margin:0 0 8pt}.answer p{margin:0 0 2pt}
.cover{page:cover;height:296mm;padding:70mm 24mm 24mm;background:#0c2f50;color:#fff;display:flex;flex-direction:column}
.cover h1{font-size:46pt;margin:0 0 10pt;letter-spacing:-.02em}.cover .sub{font-size:16pt;line-height:1.35;max-width:135mm;margin:0 0 24pt}
.cover .note{margin-top:auto;font-size:10.5pt;max-width:135mm}.cover a{color:#fff}
.toc{columns:2;column-gap:12mm}.toc h1{column-span:all}
.t1,.t2{display:flex;align-items:baseline;color:#1b1f24;gap:4pt;break-inside:avoid}.t1{font-weight:700;margin-top:6pt;break-after:avoid}.t2{font-size:9pt;line-height:1.3;padding-left:8pt;margin-top:1pt}
.t1 i,.t2 i{flex:1}
`;
const page = pages => `<!doctype html><html lang="en"><meta charset="utf-8"><title>AZ-401 study guide</title><style>${css}</style><body>
<div class="cover"><h1>AZ-401<br>study guide</h1><p class="sub">Designing and Implementing Microsoft Agentic DevOps Solutions</p><p>Naim Saad<br>Edition of ${edition}</p>
<div class="note"><p>Latest version: <a href="${repo}">${repo.slice(8)}</a></p><p>An independent guide based on Microsoft's public skills outline and public documentation. It contains no real exam questions and is not affiliated with or endorsed by Microsoft or GitHub. Shared under CC BY 4.0.</p></div></div>
<div class="toc"><h1>Contents</h1>${tocRows}</div>
${body.join('\n')}</body></html>`.replace(/<span data-page="([^"]+)"><\/span>/g, (m, id) => `<span data-page="${id}">${pages[id] ?? '00'}</span>`);

const browser = await chromium.launch();
const out = path.join(root, 'print/az-401-study-guide.pdf');
fs.mkdirSync(path.dirname(out), { recursive: true });
const ids = [...new Set([...page({}).matchAll(/data-page="([^"]+)"/g)].map(m => m[1]))];
const render = async (html, file) => {
  const tab = await browser.newPage();
  await tab.setContent(html);
  const missing = await tab.evaluate(l => l.filter(i => !document.getElementById(i)), ids);
  if (missing.length) throw new Error('missing ids: ' + missing);
  if (file !== out) // invisible-size markers let pdftotext report the page of each target
    await tab.evaluate(l => l.forEach((id, n) => { const e = document.getElementById(id), s = document.createElement('span'); s.textContent = `@@${n}@@`; s.style.cssText = 'font-size:1px;letter-spacing:0;position:absolute'; (e.querySelector('h1,p') && e.tagName !== 'H2' ? e.querySelector('h1,p') : e).prepend(s); }), ids);
  await tab.pdf({ path: file, preferCSSPageSize: true, printBackground: true, outline: true, tagged: true });
  await tab.close();
};
const draft = path.join(os.tmpdir(), 'az-401-draft.pdf');
await render(page({}), draft);
const pages = {};
execFileSync('pdftotext', ['-raw', draft, '-'], { encoding: 'utf8', maxBuffer: 1e8 }).split('\f')
  .forEach((t, i) => { for (const m of t.matchAll(/@@(\d+)@@/g)) pages[ids[m[1]]] ??= i + 1; });
const lost = ids.filter(i => !pages[i]);
if (lost.length) throw new Error('no page found for: ' + lost);
await render(page(pages), out);
await browser.close();
console.log(`${answers.length} drills, ${ids.length} page references`);
