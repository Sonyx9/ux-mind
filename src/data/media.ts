// Stránka „V médiích" (/v-mediich) — podcasty, reportáže a články, které o UX MIND vydal NĚKDO JINÝ.
// Vlastní texty patří na blog, výsledky z dat do případových studií.
//
// Zveřejnění: dokud je MEDIA_PAGE_LIVE = false, stránky se nebuildí (složka src/pages/_v-mediich/)
// a položka „V médiích" se neukazuje v menu, patičce ani na /o-nas.
// Spuštění = přepnout na true + přejmenovat složku _v-mediich → v-mediich.
//
// Stránka dílu s přepisem (/v-mediich/{slug}/): položka má `slug` a v src/content/prepisy/{slug}.md
// je přepis (Markdown, mezititulky ### …). Bez souboru s přepisem se stránka dílu negeneruje.
export const MEDIA_PAGE_LIVE = false;

export type MediaType = 'podcast' | 'reportaz' | 'clanek';

export interface MediaItem {
  type: MediaType;
  /** Médium / kanál, např. „AI s rozumem" */
  outlet: string;
  /** Autor / moderátor */
  author?: string;
  title: string;
  /** ISO datum vydání (YYYY-MM-DD) */
  date?: string;
  /** 1–3 věty, o čem to je */
  summary: string;
  /** Odkaz na originál (YouTube, článek…) */
  url?: string;
  /** YouTube ID → náhled + přehrávač až po kliknutí */
  youtubeId?: string;
  /** Délka videa ve formátu ISO 8601 (PT45M) — pro JSON-LD */
  duration?: string;
  /** Náš navazující článek na blogu (interní cesta) */
  ourArticle?: string;
  /** Rozpracovaná položka bez odkazu — na živé stránce se nezobrazí */
  placeholder?: boolean;
  /** URL stránky dílu /v-mediich/{slug}/ — zároveň název souboru s přepisem v src/content/prepisy/ */
  slug?: string;
  /** SEO title a description stránky dílu (jinak se použije title a summary) */
  seoTitle?: string;
  seoDescription?: string;
  /** Hlavní body (3–5) nahoře na stránce dílu */
  keyPoints?: string[];
  /** Kapitoly videa: čas „mm:ss" nebo „h:mm:ss" + název */
  chapters?: { time: string; title: string }[];
  /** Související stránky webu, o kterých se v dílu mluví */
  related?: { label: string; href: string }[];
  /** Náhled pro sdílení (OG/Twitter, primaryImageOfPage) — cesta v /public, 1200×675 */
  ogImage?: string;
  /** Ukázky výstupů z src/data/ukazky.ts (id) — galerie na stránce dílu */
  gallery?: string[];
}

export const mediaTypes: { type: MediaType; label: string; anchor: string }[] = [
  { type: 'podcast', label: 'Podcasty', anchor: 'podcasty' },
  { type: 'reportaz', label: 'Reportáže', anchor: 'reportaze' },
  { type: 'clanek', label: 'Články', anchor: 'clanky' },
];

// Nejnovější nahoře (řadí se podle date).
export const mediaItems: MediaItem[] = [
  {
    type: 'podcast',
    outlet: 'AI s rozumem',
    author: 'Filip Oborník',
    title: 'Eye tracking v praxi: co prozradí oči zákazníků',
    slug: 'podcast-eye-tracking-filip-obornik',
    seoTitle: 'Podcast o eye trackingu s Janem Petružálkem',
    seoDescription:
      'Jan Petružálek u Filipa Oborníka: co eye tracking, GSR a mimika prozradí o webech, e-shopech a provozech, jak probíhá zakázka a jak pomáhá AI. S přepisem.',
    duration: 'PT24M30S', // ověřit po vydání podle délky na YouTube
    ogImage: '/og/og-podcast-filip-obornik.jpg',
    gallery: ['zaznam', 'heatmapa', 'aoi', 'heatmapa-kanal'],
    keyPoints: [
      'Analytika a heatmapy kliků odhalí většinu problémů webu. Eye tracking dodá zbytek: co lidé přehlédnou a co je naopak na očích.',
      'Samotná heatmapa nestačí. Výsledek dává až spojení očí, odporu kůže, mimiky a rozhovoru s respondentem – a člověk, který data vyloží.',
      'Mobilní brýle měří i mimo laboratoř: v prodejně, ve výrobě, na stadionu nebo u venkovní reklamy.',
      'Zakázka začíná poznáním byznysu a UX analýzou. Měření se nasazuje jen tam, kde dává smysl.',
      'AI pomáhá zorientovat se v obrovských exportech dat a stavět vlastní nástroje na jejich vyhodnocení.',
    ],
    chapters: [
      { time: '0:00', title: 'Co je eye tracking a laboratoř kognitivních studií' },
      { time: '1:57', title: 'Co se měří kromě očí' },
      { time: '2:58', title: 'Akademický výzkum a komerční zakázky' },
      { time: '5:03', title: 'Eye tracking vs. analytika a heatmapy kliků' },
      { time: '6:39', title: 'Mobilní brýle v terénu' },
      { time: '8:10', title: 'Sport, venkovní reklama a robotizace' },
      { time: '9:12', title: 'Jak probíhá zakázka a co je výstupem' },
      { time: '14:48', title: 'Neuromarketing na UHK' },
      { time: '16:12', title: 'Technologie: oči, odpor kůže a mimika' },
      { time: '18:54', title: 'Jak v laboratoři pomáhá AI' },
      { time: '23:21', title: 'Kontakt' },
    ],
    related: [
      { label: 'Eye tracking', href: '/sluzby/eye-tracking' },
      { label: 'Terénní měření', href: '/sluzby/terenni-mereni' },
      { label: 'UX audit', href: '/sluzby/ux-audit' },
      { label: 'E-shopy', href: '/segmenty/e-shopy' },
      { label: 'Sport a stadiony', href: '/segmenty/sport-a-stadiony' },
      { label: 'Kde a čím měříme', href: '/o-nas/kde-merime' },
    ],
    summary:
      'Jan Petružálek v podcastu Filipa Oborníka o eye trackingu a laboratoři kognitivních studií FIM UHK: co měření očí, odporu kůže a mimiky prozradí o webech, e-shopech a provozech, jak probíhá zakázka a jak při vyhodnocení pomáhá AI.',
    placeholder: true,
  },
  {
    type: 'reportaz',
    outlet: 'Coffee Break',
    author: 'Filip Oborník',
    title: 'Měření pozornosti diváků na zápase FC Hradec Králové',
    summary:
      'Jak vypadá terénní eye tracking na stadionu: mobilní brýle, divák na tribuně a reklamní plochy během zápasu.',
    placeholder: true,
  },
  {
    type: 'clanek',
    outlet: 'Médium doplníme',
    title: 'Z akce 3. Národní den spin-offů na Univerzitě Hradec Králové',
    date: '2026-12-02',
    summary:
      'Jan Petružálek vystoupil s přednáškou „Cesta od akademického výzkumu ke spin-offu". Odkaz doplníme, až článek vyjde.',
    placeholder: true,
  },
];
