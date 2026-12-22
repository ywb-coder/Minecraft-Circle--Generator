import type { Locale } from "./locales";

export interface Dictionary {
  hub: {
    allSizes: string;
    intro: string;
  };
  siteName: string;
  tagline: string;
  nav: {
    tool: string;
    about: string;
    faq: string;
    guides: string;
  };
  hero: {
    title: string;
    subtitle: string;
  };
  home: {
    answerTitle: string;
    answer1: string;
    answer2: string;
    sourcesTitle: string;
    sourcesIntro: string;
    howToTitle: string;
    howToIntro: string;
    howTo: string[];
  };
  tool: {
    diameter: string;
    width: string;
    height: string;
    shape: string;
    style: string;
    circle: string;
    oval: string;
    sphere: string;
    dome: string;
    arc: string;
    outline: string;
    chart: string;
    filled: string;
    block: string;
    blockColors: string;
    sizeUse: string;
    angleStart: string;
    angleSpan: string;
    preview: string;
    blueprint: string;
    buildOrder: string;
    speed: string;
    layer: string;
    blocksCount: string;
    copyBlocks: string;
    copyLink: string;
    permLink: string;
    exportPng: string;
    exportSchem: string;
    exportLitematic: string;
    shareUrl: string;
    sizeGuide: string;
    generate: string;
    copied: string;
    invalidSize: string;
    torus: string;
    ellipsoid: string;
    thickness: string;
    inner: string;
    tube: string;
    worldCoords: string;
    centerX: string;
    centerY: string;
    centerZ: string;
    builder: string;
    next: string;
    prev: string;
    showCoords: string;
    rowCounts: string;
    zoom: string;
    fullscreen: string;
    setblock: string;
    allLayers: string;
    presets: string;
    depth: string;
    downloaded: string;
    chartNote: string;
    arcLegend: string;
    example: string;
    equator: string;
    innerNote: string;
  };
  sizeGuide: {
    title: string;
    intro: string;
    entries: { size: string; use: string }[];
  };
  perSize: {
    title: string;
    desc: string;
    blocks: string;
    layer: string;
    openTool: string;
    related: string;
    otherShapes: string;
    keyFacts: string;
    factDiameter: string;
    factBlocks: string;
    factLayers: string;
    factHeight: string;
    rowsTitle: string;
    row: string;
    span: string;
    compareTitle: string;
    difference: string;
    definition: string;
    howToTitle: string;
    howToIntro: string;
    stepsByShape: {
      circle: string[];
      sphere: string[];
      dome: string[];
      oval: string[];
      torus: string[];
      ellipsoid: string[];
    };
    materials: {
      title: string;
      intro: string;
      summary: string;
      blocks: string;
      stacks: string;
      time: string;
      note: {
        circle: string;
        sphere: string;
        dome: string;
        oval: string;
        torus: string;
        ellipsoid: string;
      };
    };
    usageTitle: string;
    usageIntro: string;
    faqQ1: string;
    faqA1: string;
    faqQ2: string;
    faqA2: string;
    faqQ3: string;
    faqA3: string;
    setblockTitle: string;
    setblockBody: string;
    thicknessTip: string;
    innerTip: string;
    builderTip: string;
    relatedGuides: string;
  };
  faq: {
    title: string;
    intro: string;
    items: { q: string; a: string }[];
  };
  footer: {
    tagline: string;
    lastUpdated: string;
    feedback: string;
    about: string;
    contact: string;
    privacy: string;
    terms: string;
    blog: string;
    disclaimer: string;
  };
  consent: {
    title: string;
    description: string;
    accept: string;
    reject: string;
    settings: string;
    privacy: string;
    close: string;
  };
  a11y: {
    language: string;
    breadcrumb: string;
    isoPreview: string;
  };
  meta: {
    title: string;
    description: string;
  };
  comparison: {
    heading: string;
    intro: string;
    tool: string;
    shapes: string;
    languages: string;
    perSizePages: string;
    exports: string;
    preview3d: string;
    yes: string;
    no: string;
    strongerTitle: string;
    strongerIntro: string;
    stronger1: string;
    stronger2: string;
    stronger3: string;
    stronger4: string;
    noteTitle: string;
    noteBody: string;
    matrixTitle: string;
    layerSlicing: string;
    buildAnimation: string;
    worldCoords: string;
    blockCount: string;
    print: string;
    presets: string;
    matrixNote: string;
  };
  blocks: Record<string, string>;
}

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en.json").then((m) => m.default),
  de: () => import("./dictionaries/de.json").then((m) => m.default),
  es: () => import("./dictionaries/es.json").then((m) => m.default),
  fr: () => import("./dictionaries/fr.json").then((m) => m.default),
  pt: () => import("./dictionaries/pt.json").then((m) => m.default),
  tr: () => import("./dictionaries/tr.json").then((m) => m.default),
  it: () => import("./dictionaries/it.json").then((m) => m.default),
  ru: () => import("./dictionaries/ru.json").then((m) => m.default),
  pl: () => import("./dictionaries/pl.json").then((m) => m.default),
  id: () => import("./dictionaries/id.json").then((m) => m.default),
  zh: () => import("./dictionaries/zh.json").then((m) => m.default),
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}
