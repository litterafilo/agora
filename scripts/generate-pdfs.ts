import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { PILLARS } from '../src/data/pillars';
import { PILLAR_ACCENTS } from '../src/lib/accentTheme';
import { PillarDataset, Question } from '../src/types/worldview';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUT_DIR = path.resolve('pdfs');

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function depthLabel(depths: Question['depths']): string {
  if (depths.includes('essential')) return 'Esencial (20) · Profundo (40) · Exhaustivo (60)';
  if (depths.includes('deep')) return 'Profundo (40) · Exhaustivo (60)';
  return 'Exhaustivo (60)';
}

function buildHtmlForPillar(pillar: PillarDataset): string {
  const accentHex = PILLAR_ACCENTS[pillar.id].hexLight;

  const axesTable = pillar.axes
    .map(
      (a) => `
      <tr>
        <td class="axis-num">${a.order}</td>
        <td class="axis-name">${escapeHtml(a.name)}</td>
        <td class="axis-poles">${escapeHtml(a.negativePole.shortLabel)}${
          a.middlePole ? ` &harr; ${escapeHtml(a.middlePole.shortLabel)}` : ''
        } &harr; ${escapeHtml(a.positivePole.shortLabel)}</td>
      </tr>`
    )
    .join('');

  const sectionsHtml = pillar.axes
    .map((axis) => {
      const qs = pillar.questions.filter((q) => q.primaryAxis === axis.id);
      const cards = qs
        .map((q) => {
          const optionsHtml =
            q.format === 'likert'
              ? `<div class="likert-row">
                  <span>[1] Totalmente en desacuerdo</span>
                  <span>[2] En desacuerdo</span>
                  <span>[3] Neutral / Depende</span>
                  <span>[4] De acuerdo</span>
                  <span>[5] Totalmente de acuerdo</span>
                </div>`
              : `<ol class="dilemma-list">
                  ${q.options
                    .map(
                      (o) =>
                        `<li><span class="opt-key">${o.key}</span> ${escapeHtml(o.label)}</li>`
                    )
                    .join('')}
                </ol>`;

          return `
            <article class="q-card">
              <div class="q-meta">
                <span class="q-id">#${q.id} · ${escapeHtml(axis.shortName)}</span>
                <span class="q-depth">${depthLabel(q.depths)}</span>
              </div>
              <p class="q-prompt">${escapeHtml(q.prompt)}</p>
              ${optionsHtml}
            </article>`;
        })
        .join('');

      return `
        <section class="axis-section">
          <div class="axis-header">
            <h2>Eje ${axis.order}. ${escapeHtml(axis.name)}</h2>
            <p class="axis-sub">
              <strong>-100:</strong> ${escapeHtml(axis.negativePole.label)}
              ${
                axis.middlePole
                  ? ` &nbsp;|&nbsp; <strong>0:</strong> ${escapeHtml(axis.middlePole.label)}`
                  : ''
              }
              &nbsp;|&nbsp; <strong>+100:</strong> ${escapeHtml(axis.positivePole.label)}
            </p>
          </div>
          ${cards}
        </section>`;
    })
    .join('');

  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<title>Ágora — ${escapeHtml(pillar.title)}</title>
<style>
  @page {
    size: A4;
    margin: 18mm 16mm 18mm 16mm;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
    color: #1A1A1D;
    background: #FFFFFF;
    font-size: 10pt;
    line-height: 1.45;
  }
  .doc-header {
    border-top: 4px solid ${accentHex};
    padding-top: 14px;
    padding-bottom: 16px;
    border-bottom: 1px solid #E4E0D8;
    margin-bottom: 18px;
  }
  .eyebrow {
    font-size: 8.5pt;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: ${accentHex};
    font-weight: 700;
    margin: 0 0 6px 0;
  }
  h1 {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 24pt;
    font-weight: 500;
    margin: 0 0 6px 0;
    color: #1A1A1D;
  }
  .lead {
    margin: 0;
    font-size: 10pt;
    color: #5C5C64;
  }
  .axes-table {
    width: 100%;
    border-collapse: collapse;
    margin: 14px 0 22px 0;
    font-size: 8.8pt;
  }
  .axes-table td {
    border-bottom: 1px solid #EAE6DE;
    padding: 5px 6px;
    vertical-align: top;
  }
  .axis-num { width: 22px; font-weight: 700; color: ${accentHex}; }
  .axis-name { width: 34%; font-weight: 600; }
  .axis-poles { color: #5C5C64; }
  .axis-section { margin-top: 18px; }
  .axis-header {
    break-after: avoid;
    border-left: 3px solid ${accentHex};
    padding-left: 10px;
    margin: 18px 0 10px 0;
  }
  .axis-header h2 {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 14pt;
    font-weight: 500;
    margin: 0 0 2px 0;
  }
  .axis-sub {
    margin: 0;
    font-size: 8.2pt;
    color: #5C5C64;
  }
  .q-card {
    break-inside: avoid;
    border: 1px solid #E4E0D8;
    border-radius: 6px;
    padding: 9px 12px;
    margin-bottom: 9px;
    background: #FAF9F6;
  }
  .q-meta {
    display: flex;
    justify-content: space-between;
    font-size: 7.8pt;
    color: #5C5C64;
    margin-bottom: 4px;
  }
  .q-id { font-weight: 600; color: ${accentHex}; }
  .q-prompt {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 10.6pt;
    margin: 0 0 7px 0;
    color: #1A1A1D;
  }
  .likert-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 14px;
    font-size: 8pt;
    color: #4A4A52;
  }
  .dilemma-list {
    list-style: none;
    padding: 0;
    margin: 0;
    font-size: 8.8pt;
    color: #2B2B30;
  }
  .dilemma-list li {
    margin-bottom: 3px;
  }
  .opt-key {
    display: inline-block;
    min-width: 16px;
    font-weight: 700;
    color: ${accentHex};
  }
</style>
</head>
<body>
  <header class="doc-header">
    <p class="eyebrow">Ágora · Cartografía de Cosmovisión · Pilar ${pillar.order} de ${PILLARS.length}</p>
    <h1>${escapeHtml(pillar.title)}</h1>
    <p class="lead">${escapeHtml(pillar.description)} Banco íntegro de ${pillar.questions.length} preguntas organizadas en ${pillar.axes.length} ejes independientes.</p>
  </header>

  <table class="axes-table">
    <tbody>${axesTable}</tbody>
  </table>

  ${sectionsHtml}
</body>
</html>`;
}

function main() {
  if (!fs.existsSync(CHROME_PATH)) {
    throw new Error(`Chrome not found at ${CHROME_PATH}`);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const fileNames: Record<string, string> = {
    philosophy: '01-Agora-Pensamiento-Filosofico.pdf',
    politics: '02-Agora-Pensamiento-Politico.pdf',
    religion: '03-Agora-Pensamiento-Religioso.pdf',
    art: '04-Agora-Pensamiento-Artistico.pdf',
  };

  for (const pillar of PILLARS) {
    const htmlPath = path.join(OUT_DIR, `_tmp_${pillar.id}.html`);
    const pdfPath = path.join(OUT_DIR, fileNames[pillar.id]);
    fs.writeFileSync(htmlPath, buildHtmlForPillar(pillar), 'utf8');

    const fileUrl = `file:///${htmlPath.replace(/\\/g, '/')}`;
    execFileSync(
      CHROME_PATH,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-pdf-header-footer',
        `--print-to-pdf=${pdfPath}`,
        fileUrl,
      ],
      { stdio: 'pipe' }
    );
    fs.unlinkSync(htmlPath);
    console.log(`Generated ${pdfPath} (${fs.statSync(pdfPath).size} bytes)`);
  }
}

main();
