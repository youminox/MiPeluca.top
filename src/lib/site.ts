export const SITE_DOMAIN = "MiPeluca.top";
export const SITE_NAME = "Mi Peluca";
export const SITE_URL = "https://mipeluca.top";
export const SITE_TAGLINE =
  "Recomendador de Pelucas, Extensiones, Prótesis Capilares y Guías en Español";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-28";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  shortName: "Charlie Lingan",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  officialUrl: "https://charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  accent: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "pelucas-cabello-natural",
    name: "Pelucas de Cabello Natural Remy, Glueless y HD Lace",
    shortName: "Pelucas Naturales",
    icon: "✨",
    badge: "UNice · Luvme · Nadula · ISEE Hair · Alipearl · Beauty Forever",
    accent: "#c8101a",
    description:
      "Rankings, análisis de modelos reales y guías técnicas de pelucas 100% cabello humano Remy y virgen: bases glueless sin pegamento, encaje HD 13x4 y 13x6, cortes bob, pixie, tallas y visagismo.",
    seoTitle: "Pelucas de Cabello Natural Humano Remy, Glueless y HD Lace en Amazon",
    seoDescription:
      "Compara pelucas de pelo humano UNice Bye-Bye Knots, Luvme PartingMax, Nadula, ISEE Wear & Go y Alipearl en Amazon ES y US. Guía de medidas, densidades y encaje HD.",
  },
  {
    id: "pelucas-sinteticas-moda",
    name: "Pelucas Sintéticas Termorresistentes, Uso Diario y Canas",
    shortName: "Pelucas Sintéticas",
    icon: "🎭",
    badge: "Outre · Sensationnel · Haircube · AISI QUEENS · K'ryssma · MapofBeauty",
    accent: "#0a2a9c",
    description:
      "Comparativas de pelucas sintéticas realistas sin brillo plástico, fibras resistentes al calor, modelos Lace Front de uso diario, cortes canosos elegantes, cosplay y trucos de mantenimiento con vapor.",
    seoTitle: "Pelucas Sintéticas Realistas y Resistentes al Calor (Outre, Sensationnel, Haircube)",
    seoDescription:
      "Analizamos Outre Melted Hairline, Sensationnel What Lace y Butta Lace, Haircube 13x6 HD, AISI QUEENS y K'ryssma, además de guías para quitar brillo artificial y revivir fibras.",
  },
  {
    id: "extensiones-cabello",
    name: "Extensiones de Clip, Adhesivas Tape-In, Halo y Cortina",
    shortName: "Extensiones",
    icon: "💇‍♀️",
    badge: "GOO GOO · Sunny Hair · Full Shine · DOORES · SEGO · WENNALIFE",
    accent: "#7a4a00",
    description:
      "Análisis de extensiones 100% cabello natural Remy en todos los sistemas: clip seamless PU, adhesivas tape-in invisibles, hilo halo sin daño, cortinas Genius Weft, queratina, micro-ring y tablas de gramaje.",
    seoTitle: "Extensiones de Cabello Natural Remy: Clip, Adhesivas Tape-In, Halo y Cortina",
    seoDescription:
      "Compara GOO GOO Seamless Clip-In, Sunny Hair Tape-In, Full Shine Genius Weft, DOORES y SEGO en Amazon, con guías exactas de gramaje, colocación y cuidado sin tracción.",
  },
  {
    id: "toppers-postizos-mujer",
    name: "Toppers Capilares Femeninos, Flequillos y Coletas Postizas",
    shortName: "Toppers y Postizos",
    icon: "👑",
    badge: "UniWigs · EASIHAIR · GOO GOO Toppers · S-noilite · Remeehi",
    accent: "#9e3315",
    description:
      "Soluciones parciales para pérdida de densidad femenina y alopecia en coronilla o raya: toppers con base de seda (Silk Base) y monofilamento, flequillos postizos 3D, coletas wrap-around y moños voluminizadores.",
    seoTitle: "Toppers Capilares para Mujer, Flequillos Postizos y Coletas de Pelo Natural",
    seoDescription:
      "Analizamos UniWigs Courtney y Claire Silk Base, EASIHAIR, GOO GOO y S-noilite en Amazon. Aprende a medir la base del topper y evitar la tracción en cabello fino.",
  },
  {
    id: "protesis-capilares-hombre",
    name: "Prótesis Capilares Indetectables para Hombre (Skin PU y Lace)",
    shortName: "Prótesis Hombre",
    icon: "🧔",
    badge: "Eversilky · Lordhair Stock · Ultra-Thin Skin 0.03mm · French Lace · Parches V",
    accent: "#100d0c",
    description:
      "Sistemas capilares masculinos de cabello humano con bases ultrafinas Skin PU (0.03–0.08 mm), malla francesa transpirable, híbridas y parches frontales para entradas, más guías de molde craneal y deporte.",
    seoTitle: "Prótesis Capilares Indetectables para Hombre: Base Skin PU, Lace y Parches",
    seoDescription:
      "Compara Eversilky 0.03mm V-Loop, bases French Lace + PU, sistemas con canas Salt & Pepper y parches de entradas en Amazon, con guías de molde craneal y mantenimiento en casa.",
  },
  {
    id: "pelucas-oncologicas-alopecia",
    name: "Pelucas Médicas Oncológicas, Gorros de Bambú y Turbantes",
    shortName: "Oncología y Alopecia",
    icon: "🤍",
    badge: "Christine Headwear · Masumi · Carebell · Milano Bamboo · Monofilamento",
    accent: "#0a2a9c",
    description:
      "Guías respetuosas y prácticas para procesos de quimioterapia y alopecia areata o universal: pelucas sin costuras de monofilamento, turbantes de viscosa de bambú certificados, sotogorros y cejas postizas.",
    seoTitle: "Pelucas Oncológicas Cómodas, Turbantes de Bambú y Soluciones para Alopecia",
    seoDescription:
      "Analizamos Christine Headwear Lotus, Masumi Headwear, Carebell, sotogorros Milano Bamboo y pelucas de monofilamento para cuero cabelludo sensible y quimioterapia.",
  },
  {
    id: "adhesivos-fijacion-capilar",
    name: "Pegamentos Capilares, Cintas Doble Cara, Sprays y Disolventes",
    shortName: "Adhesivos y Fijación",
    icon: "🧴",
    badge: "Ghost Bond · Walker Tape · Bold Hold · Ebin New York · Got2b · Milano Grip",
    accent: "#c8101a",
    description:
      "Química de sujeción segura para pelucas Lace Front y prótesis capilares: pegamentos base agua y silicona, cintas mate No-Shine y Ultra Hold, melting sprays diarios, disolventes C-22, scalp protectors y wig grips.",
    seoTitle: "Pegamentos para Pelucas, Cintas Walker Tape, Ghost Bond, Bold Hold y Disolventes",
    seoDescription:
      "Compara Ghost Bond Platinum y XL, Walker Tape Ultra Hold, No-Shine y C-22, Bold Hold Extreme Creme, Ebin Wonder Lace Bond, Got2b Glued y Milano Velvet Wig Grip.",
  },
  {
    id: "mantenimiento-soportes-accesorios",
    name: "Champús Capilares, Cabezas de Lona, Trípodes y Herramientas",
    shortName: "Cuidado y Soportes",
    icon: "🪮",
    badge: "Jon Renau Care · Awesome · Silicon Mix · GEX Canvas Block · Hot Comb · Loop Brush",
    accent: "#7a4a00",
    description:
      "Cosmética formulada para prolongar la vida útil de fibras sintéticas y pelo humano, cabezas de lona profesionales por talla, trípodes, cepillos de bucle, peines eléctricos Hot Comb, wax sticks y kits de costura.",
    seoTitle: "Champús para Pelucas, Soportes, Cabezas de Lona GEX y Accesorios Capilares",
    seoDescription:
      "Analizamos Jon Renau Fiber Love y Argan Smooth, Awesome Leave-In, Silicon Mix Bambú, cabezas GEX Canvas Block, trípodes, peines Hot Comb y cepillos Loop Brush en Amazon.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
