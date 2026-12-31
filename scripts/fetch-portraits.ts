import fs from 'node:fs';
import path from 'node:path';
import { PILLARS } from '../src/data/pillars';

interface WikiSummaryResponse {
  thumbnail?: { source?: string; width?: number; height?: number };
  originalimage?: { source?: string };
  title?: string;
}

const MANUAL_WIKI_TITLES: Record<string, { es?: string; en?: string }> = {
  'platon': { es: 'Platón' },
  'aristoteles': { es: 'Aristóteles' },
  'heraclito': { es: 'Heráclito' },
  'parmenides': { es: 'Parménides_de_Elea' },
  'san-agustin': { es: 'Agustín_de_Hipona' },
  'santo-tomas': { es: 'Tomás_de_Aquino' },
  'duns-escoto': { es: 'Duns_Escoto' },
  'ockham': { es: 'Guillermo_de_Ockham' },
  'maestro-eckhart': { es: 'Maestro_Eckhart' },
  'san-juan-de-la-cruz': { es: 'Juan_de_la_Cruz' },
  'santa-teresa': { es: 'Teresa_de_Jesús' },
  'san-atanasio': { es: 'Atanasio_de_Alejandría' },
  'san-gregorio-nisa': { es: 'Gregorio_de_Nisa' },
  'san-buenaventura': { es: 'Buenaventura_de_Fidanza' },
  'newman': { es: 'John_Henry_Newman' },
  'ratzinger': { es: 'Benedicto_XVI' },
  'chesterton': { es: 'G._K._Chesterton' },
  'cs-lewis': { es: 'C._S._Lewis' },
  'rumi': { es: 'Yalal_ad-Din_Muhammad_Rumi', en: 'Rumi' },
  'ibn-arabi': { es: 'Ibn_Arabi' },
  'al-ghazali': { es: 'Al-Ghazali' },
  'shankara': { es: 'Adi_Shankara' },
  'ramanuja': { es: 'Rāmānuja' },
  'nagarjuna': { es: 'Nāgārjuna' },
  'lao-tse': { es: 'Lao-Tsé' },
  'confucio': { es: 'Confucio' },
  'maimonides': { es: 'Maimónides' },
  'dostoyevski': { es: 'Fiódor_Dostoyevski' },
  'soloviov': { es: 'Vladímir_Soloviov' },
  'florenski': { es: 'Pável_Florenski' },
  'maquiavelo': { es: 'Nicolás_Maquiavelo' },
  'socrates': { es: 'Sócrates' },
  'pericles': { es: 'Pericles' },
  'pericles-phil': { es: 'Pericles' },
  'boethius': { es: 'Boecio' },
  'nick-land': { en: 'Nick_Land' },
  'bonaventure': { es: 'Buenaventura_de_Fidanza', en: 'Bonaventure' },
  'solovyov': { es: 'Vladímir_Soloviov', en: 'Vladimir_Solovyov_(philosopher)' },
  'oscar-romero': { es: 'Óscar_Romero', en: 'Óscar_Romero' },
  'disraeli': { es: 'Benjamin_Disraeli' },
  'burke': { es: 'Edmund_Burke' },
  'tocqueville': { es: 'Alexis_de_Tocqueville' },
  'locke': { es: 'John_Locke' },
  'hayek': { es: 'Friedrich_Hayek' },
  'mises': { es: 'Ludwig_von_Mises' },
  'rothbard': { es: 'Murray_Rothbard' },
  'marx': { es: 'Karl_Marx' },
  'gramsci': { es: 'Antonio_Gramsci' },
  'kropotkin': { es: 'Piotr_Kropotkin' },
  'proudhon': { es: 'Pierre-Joseph_Proudhon' },
  'schmitt': { es: 'Carl_Schmitt' },
  'donoso-cortes': { es: 'Juan_Donoso_Cortés' },
  'vazquez-de-mella': { es: 'Juan_Vázquez_de_Mella' },
  'maeztu': { es: 'Ramiro_de_Maeztu' },
  'ortega-y-gasset': { es: 'José_Ortega_y_Gasset' },
  'ortega': { es: 'José_Ortega_y_Gasset' },
  'zubiri': { es: 'Xavier_Zubiri' },
  'unamuno': { es: 'Miguel_de_Unamuno' },
  'zambrano': { es: 'María_Zambrano' },
  'macintyre': { es: 'Alasdair_MacIntyre' },
  'scruton': { es: 'Roger_Scruton' },
  'gomez-davila': { es: 'Nicolás_Gómez_Dávila' },
  'guenon': { es: 'René_Guénon' },
  'gustavo-bueno': { es: 'Gustavo_Bueno' },
  'byung-chul-han': { es: 'Byung-Chul_Han' },
  'marco-aurelio': { es: 'Marco_Aurelio' },
  'seneca': { es: 'Séneca' },
  'ciceron': { es: 'Cicerón' },
  'caton': { es: 'Catón_el_Joven' },
  'solon': { es: 'Solón' },
  'licurgo': { es: 'Licurgo_(Esparta)', en: 'Lycurgus_of_Sparta' },
  'augusto': { es: 'César_Augusto' },
  'constantino': { es: 'Constantino_I' },
  'carloman': { es: 'Carlomagno' },
  'carlomagno': { es: 'Carlomagno' },
  'alfonso-x': { es: 'Alfonso_X_de_Castilla' },
  'isabel-catolica': { es: 'Isabel_I_de_Castilla' },
  'felipe-ii': { es: 'Felipe_II_de_España' },
  'carlos-v': { es: 'Carlos_I_de_España' },
  'richelieu': { es: 'Cardenal_Richelieu' },
  'bismarck': { es: 'Otto_von_Bismarck' },
  'adenauer': { es: 'Konrad_Adenauer' },
  'de-gaulle': { es: 'Charles_de_Gaulle' },
  'churchill': { es: 'Winston_Churchill' },
  'washington': { es: 'George_Washington' },
  'jefferson': { es: 'Thomas_Jefferson' },
  'madison': { es: 'James_Madison' },
  'lincoln': { es: 'Abraham_Lincoln' },
  'fdr': { es: 'Franklin_D._Roosevelt' },
  'thatcher': { es: 'Margaret_Thatcher' },
  'reagan': { es: 'Ronald_Reagan' },
  'lee-kuan-yew': { es: 'Lee_Kuan_Yew' },
  'deng-xiaoping': { es: 'Deng_Xiaoping' },
  'lenin': { es: 'Vladímir_Lenin' },
  'rosa-luxemburgo': { es: 'Rosa_Luxemburgo' },
  'olof-palme': { es: 'Olof_Palme' },
  'gandhi': { es: 'Mahatma_Gandhi' },
  'mandela': { es: 'Nelson_Mandela' },
  'mlk': { es: 'Martin_Luther_King' },
  'ashoka': { es: 'Aśoka' },
  'salazar': { es: 'António_de_Oliveira_Salazar' },
  'garcia-moreno': { es: 'Gabriel_García_Moreno' },
  'juarez': { es: 'Benito_Juárez' },
  'bolivar': { es: 'Simón_Bolívar' },
  'san-martin': { es: 'José_de_San_Martín' },
  'san-benito': { es: 'Benito_de_Nursia' },
  'san-francisco': { es: 'Francisco_de_Asís' },
  'san-ignacio': { es: 'Ignacio_de_Loyola' },
  'erasmo': { es: 'Erasmo_de_Róterdam' },
  'tomas-moro': { es: 'Tomás_Moro' },
  'juandeaustria': { es: 'Juan_de_Austria' },
  'alfredo-grande': { es: 'Alfredo_el_Grande' },
  'san-luis': { es: 'Luis_IX_de_Francia' },
  'akbar': { es: 'Akbar' },
  'saladino': { es: 'Saladino' },
  'juliano': { es: 'Juliano_el_Apóstata' },
  'hipatia': { es: 'Hipatia' },
  'boecio': { es: 'Boecio' },
  'dante': { es: 'Dante_Alighieri' },
  'pico-mirandola': { es: 'Giovanni_Pico_della_Mirandola' },
  'leonardo': { es: 'Leonardo_da_Vinci' },
  'galileo': { es: 'Galileo_Galilei' },
  'newton': { es: 'Isaac_Newton' },
  'einstein': { es: 'Albert_Einstein' },
  'goethe': { es: 'Johann_Wolfgang_von_Goethe' },
  'humboldt': { es: 'Alexander_von_Humboldt' },
  'tocqueville-hist': { es: 'Alexis_de_Tocqueville' },
  'mill': { es: 'John_Stuart_Mill' },
  'smith': { es: 'Adam_Smith' },
  'keynes': { es: 'John_Maynard_Keynes' },
  'aristides': { es: 'Arístides' },
  'epicteto': { es: 'Epicteto' },
  'diogenes': { es: 'Diógenes_de_Sinope' },
  'pitagoras': { es: 'Pitágoras' },
  'buda': { es: 'Buda_Gautama' },
  'moises': { es: 'Moisés' },
  'san-pablo': { es: 'Pablo_de_Tarso' },
  'mahoma': { es: 'Mahoma' },
  'constantino-hist': { es: 'Constantino_I' },
  'savonarola': { es: 'Girolamo_Savonarola' },
  'hus': { es: 'Jan_Hus' },
  'wesley': { es: 'John_Wesley' },
  'torquemada': { es: 'Tomás_de_Torquemada' },
  'las-casas': { es: 'Bartolomé_de_las_Casas' },
  'vitoria': { es: 'Francisco_de_Vitoria' },
  'sor-juana': { es: 'Sor_Juana_Inés_de_la_Cruz' },
  'ramakrishna': { es: 'Ramakrishna' },
  'vivekananda': { es: 'Swami_Vivekananda' },
  'tagore': { es: 'Rabindranath_Tagore' },
  'tolstoi': { es: 'León_Tolstói' },
  'camus': { es: 'Albert_Camus' },
  'sartre': { es: 'Jean-Paul_Sartre' },
  'weil': { es: 'Simone_Weil' },
  'arendt': { es: 'Hannah_Arendt' },
  'popper': { es: 'Karl_Popper' },
  'wittgenstein': { es: 'Ludwig_Wittgenstein' },
  'russell': { es: 'Bertrand_Russell' },
  'hume': { es: 'David_Hume' },
  'kant': { es: 'Immanuel_Kant' },
  'hegel': { es: 'Georg_Wilhelm_Friedrich_Hegel' },
  'schopenhauer': { es: 'Arthur_Schopenhauer' },
  'kierkegaard': { es: 'Søren_Kierkegaard' },
  'nietzsche': { es: 'Friedrich_Nietzsche' },
  'husserl': { es: 'Edmund_Husserl' },
  'heidegger': { es: 'Martin_Heidegger' },
  'spinoza': { es: 'Baruch_Spinoza' },
  'leibniz': { es: 'Gottfried_Leibniz' },
  'descartes': { es: 'René_Descartes' },
  'pascal': { es: 'Blaise_Pascal' },
  'voltaire': { es: 'Voltaire' },
  'rousseau': { es: 'Jean-Jacques_Rousseau' },
  'montesquieu': { es: 'Montesquieu' },
  'hobbes': { es: 'Thomas_Hobbes' },
  'lutero': { es: 'Martín_Lutero' },
  'calvino': { es: 'Juan_Calvino' },
  'bonhoeffer': { es: 'Dietrich_Bonhoeffer' },
  'buber': { es: 'Martin_Buber' },
  'guardini': { es: 'Romano_Guardini' },
  'schuon': { es: 'Frithjof_Schuon' },
  'eliade': { es: 'Mircea_Eliade' },
  'epicuro': { es: 'Epicuro' },
  'plotino': { es: 'Plotino' },
  'taylor': { es: 'Charles_Taylor_(filósofo)', en: 'Charles_Taylor_(philosopher)' },
  'charles-taylor': { es: 'Charles_Taylor_(filósofo)', en: 'Charles_Taylor_(philosopher)' },
  'phidias': { es: 'Fidias' },
  'vitruvius': { es: 'Vitruvio' },
  'durer': { es: 'Alberto_Durero' },
  'friedrich': { es: 'Caspar_David_Friedrich' },
  'baudelaire': { es: 'Charles_Baudelaire' },
  'kandinsky': { es: 'Vasili_Kandinski' },
  'dali': { es: 'Salvador_Dalí' },
  'gropius': { es: 'Walter_Gropius' },
  'kahlo': { es: 'Frida_Kahlo' },
  'hopper': { es: 'Edward_Hopper' },
  'rothko': { es: 'Mark_Rothko' },
  'pollock': { es: 'Jackson_Pollock' },
  'warhol': { es: 'Andy_Warhol' },
  'oteiza': { es: 'Jorge_Oteiza' },
  'chillida': { es: 'Eduardo_Chillida' },
  'antonio-lopez': { es: 'Antonio_López_García', en: 'Antonio_López_García' },
  'kusama': { es: 'Yayoi_Kusama' },
  'oscar-wilde': { es: 'Oscar_Wilde' },
  'benjamin': { es: 'Walter_Benjamin' },
  'greenberg': { es: 'Clement_Greenberg' },
  'danto': { es: 'Arthur_Danto' },
  'pericles-art': { es: 'Pericles' },
  'augustus-art': { es: 'César_Augusto' },
  'lorenzo-medici': { es: 'Lorenzo_de_Médici' },
  'julius-ii': { es: 'Julio_II' },
  'isabella-deste': { es: 'Isabel_de_Este' },
  'philip-ii-art': { es: 'Felipe_II_de_España' },
  'louis-xiv': { es: 'Luis_XIV_de_Francia' },
  'winckelmann': { es: 'Johann_Joachim_Winckelmann' },
  'diderot': { es: 'Denis_Diderot' },
  'catherine-great': { es: 'Catalina_II_de_Rusia' },
  'napoleon-art': { es: 'Napoleón_Bonaparte' },
  'ruskin': { es: 'John_Ruskin' },
  'william-morris': { es: 'William_Morris' },
  'peggy-guggenheim': { es: 'Peggy_Guggenheim' },
  'diaghilev': { es: 'Serguéi_Diáguilev' },
  'malraux': { es: 'André_Malraux' },
  'disney': { es: 'Walt_Disney' },
  'kubrick': { es: 'Stanley_Kubrick' },
  'kurosawa': { es: 'Akira_Kurosawa' },
  'miyazaki': { es: 'Hayao_Miyazaki' },
  'hildebrand': { es: 'Dietrich_von_Hildebrand' },
  'warburg': { es: 'Aby_Warburg' },
  'gombrich': { es: 'Ernst_Gombrich' },
  'floyd-wright': { es: 'Frank_Lloyd_Wright' },
  'zaha-hadid': { es: 'Zaha_Hadid' },
  'panofsky': { es: 'Erwin_Panofsky' },
};

async function fetchSummary(lang: 'es' | 'en', title: string): Promise<string | null> {
  const url = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`;
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'AgoraWorldviewApp/1.0 (https://agora.local; contact@agora.local)' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as WikiSummaryResponse;
    const src = data.thumbnail?.source ?? null;
    if (!src) return null;
    // Skip Wikipedia non-portrait generic icons/SVG flags if any
    if (src.endsWith('.svg') || src.includes('Question_book') || src.includes('Disambig')) {
      return null;
    }
    return src;
  } catch {
    return null;
  }
}

async function resolvePersonPortrait(id: string, name: string): Promise<string | null> {
  const override = MANUAL_WIKI_TITLES[id];
  const cleanName = name.replace(/\s*\(.*?\)\s*/g, '').trim();

  const candidates: Array<{ lang: 'es' | 'en'; title: string }> = [];
  if (override?.es) candidates.push({ lang: 'es', title: override.es });
  if (override?.en) candidates.push({ lang: 'en', title: override.en });
  candidates.push({ lang: 'es', title: cleanName });
  candidates.push({ lang: 'en', title: cleanName });

  for (const c of candidates) {
    const thumb = await fetchSummary(c.lang, c.title);
    if (thumb) return thumb;
  }
  return null;
}

async function main() {
  const peopleMap = new Map<string, string>();
  for (const pillar of PILLARS) {
    for (const t of pillar.thinkers) {
      if (!peopleMap.has(t.id)) peopleMap.set(t.id, t.name);
    }
    for (const f of pillar.historicalFigures) {
      if (!peopleMap.has(f.id)) peopleMap.set(f.id, f.name);
    }
  }

  console.log(`Found ${peopleMap.size} unique people across all pillars.`);

  const outPath = path.resolve(process.cwd(), 'src/data/portraits.ts');
  let existing: Record<string, string> = {};
  try {
    const raw = fs.readFileSync(outPath, 'utf8');
    const jsonMatch = raw.match(/=\s*(\{[\s\S]*\});/);
    if (jsonMatch) {
      existing = JSON.parse(jsonMatch[1]) as Record<string, string>;
    }
  } catch {
    // ignore if missing
  }

  const entries = Array.from(peopleMap.entries()).filter(([id]) => !existing[id]);
  const results: Record<string, string> = { ...existing };
  const missing: Array<{ id: string; name: string }> = [];

  const CONCURRENCY = 3;
  for (let i = 0; i < entries.length; i += CONCURRENCY) {
    const batch = entries.slice(i, i + CONCURRENCY);
    await Promise.all(
      batch.map(async ([id, name]) => {
        const url = await resolvePersonPortrait(id, name);
        if (url) {
          results[id] = url;
        } else {
          missing.push({ id, name });
        }
      }),
    );
    await new Promise((r) => setTimeout(r, 150));
  }

  const sortedKeys = Object.keys(results).sort();
  const ordered: Record<string, string> = {};
  for (const k of sortedKeys) ordered[k] = results[k];

  const fileContent = `// Auto-generated verified Wikipedia/Wikimedia Commons portrait thumbnails for thinkers and historical figures.\nexport const PORTRAITS: Record<string, string> = ${JSON.stringify(ordered, null, 2)};\n`;
  fs.writeFileSync(outPath, fileContent, 'utf8');

  console.log(`Resolved ${sortedKeys.length}/${peopleMap.size} portraits -> ${outPath}`);
  if (missing.length > 0) {
    console.log('Missing portraits:', JSON.stringify(missing, null, 2));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
