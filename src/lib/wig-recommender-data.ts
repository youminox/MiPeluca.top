export type UserProfile = "aesthetic" | "thinning" | "oncology" | "men" | "extensions";
export type FaceShape = "oval" | "round" | "square" | "long" | "heart";
export type HairColorTone = "natural-dark" | "balayage" | "blonde-613" | "silver-grey" | "copper-fantasy";
export type HairLengthPref = "short-pixie" | "bob-midi" | "long-glam";
export type MaterialPref = "human-remy" | "synthetic-hd" | "mono-sensitive";
export type BudgetTier = "budget" | "balanced" | "midhigh" | "premium";

export interface RecommenderInput {
  profile: UserProfile;
  circumferenceCm: number;
  faceShape: FaceShape;
  colorTone: HairColorTone;
  lengthPref: HairLengthPref;
  material: MaterialPref;
  budget: BudgetTier;
}

export interface RecommendedAmazonKitItem {
  role: string;
  name: string;
  why: string;
  priceRange: string;
  queryES: string;
  queryUS: string;
}

export interface RecommenderResult {
  capSizeLabel: string;
  capSizeInches: string;
  capFitTip: string;
  faceShapeTip: string;
  recommendedConstruction: string;
  recommendedDensity: string;
  safetyAlert: string;
  estimatedRange: string;
  kit: RecommendedAmazonKitItem[];
  guideSlugs: { slug: string; label: string }[];
}

export function getCapSizeFromCm(cm: number): {
  label: string;
  inches: string;
  tip: string;
} {
  if (cm <= 53.5) {
    return {
      label: "Talla Petite (Pequeña)",
      inches: `${(cm / 2.54).toFixed(1)}" (20"–21")`,
      tip: "Elige gorros Petite o modelos Glueless con correa elástica regulable (piano strap) para evitar bolsas en la nuca.",
    };
  }
  if (cm <= 57) {
    return {
      label: "Talla Average / Estándar",
      inches: `${(cm / 2.54).toFixed(1)}" (21.5"–22.5")`,
      tip: "Tu medida coincide con el 90% del catálogo estándar de Amazon; ajusta los ganchos traseros al punto medio y usa Wig Grip si no usas adhesivo.",
    };
  }
  return {
    label: "Talla Large (Grande)",
    inches: `${(cm / 2.54).toFixed(1)}" (22.7"–24"+)`,
    tip: "Prioriza pelucas de malla elástica con opción Large Cap o cierre 7x5 / 13x4 con banda flexible para que no apriete detrás de las orejas.",
  };
}

const FACE_SHAPE_ADVICE: Record<FaceShape, string> = {
  oval: "Rostro equilibrado: te favorecen casi todos los cortes, desde un Pixie texturizado hasta un Blunt Bob recto o melena larga con raya al medio.",
  round:
    "Busca alargar visualmente: elige cortes por debajo de la barbilla, capas largas que enmarquen el contorno, volumen suave en coronilla y raya lateral o flequillo cortina largo.",
  square:
    "Suaviza la línea mandibular: apuesta por ondas suaves (Body Wave / Loose Wave), capas desfiladas alrededor del pómulo y flequillo abierto ligeramente ladeado.",
  long: "Equilibra la verticalidad: brillan especialmente los cortes Bob/Lob (10\"–14\"), ondas con volumen lateral y flequillos rectos o cortina densos que acorten la frente.",
  heart:
    "Compensa frente amplia y mentón fino: funcionan de maravilla los cortes Lob con volumen en puntas hacia afuera, capas desde la barbilla y flequillo ligero desfilado.",
};

export function computeWigRecommendation(input: RecommenderInput): RecommenderResult {
  const cap = getCapSizeFromCm(input.circumferenceCm);
  const faceShapeTip = FACE_SHAPE_ADVICE[input.faceShape];

  if (input.profile === "men") {
    const isThinBudget = input.budget === "budget" || input.budget === "balanced";
    return {
      capSizeLabel: `Base moldeable (${cap.label})`,
      capSizeInches: cap.inches,
      capFitTip:
        "Las prótesis masculinas estándar vienen en base de 8×10 pulgadas (20×25 cm) recortable con bisturí al molde exacto de tu zona de alopecia.",
      faceShapeTip:
        "Para máxima naturalidad en hombre, coloca la línea frontal a 4 dedos sobre las cejas y respeta una densidad creíble (90%–100%) con fade lateral.",
      recommendedConstruction: isThinBudget
        ? "Base Ultra-Thin Skin PU (0.03–0.06 mm) con injerto V-Loop sin nudos"
        : "Base Híbrida (Malla Francesa transpirable + perímetro PU) o Full Swiss Lace",
      recommendedDensity: "90% a 100% (natural según edad, con opción de canas Salt & Pepper)",
      safetyAlert:
        "Espera siempre 24 horas tras pegar con Ghost Bond o Walker Tape antes de sudar intensamente o ducharte para completar el curado del adhesivo.",
      estimatedRange: isThinBudget ? "110 – 190 €/USD" : "180 – 310 €/USD",
      kit: [
        {
          role: "Sistema capilar masculino",
          name: isThinBudget
            ? "Eversilky Prótesis Capilar Hombre 0.03mm Ultra-Thin Skin V-Loop"
            : "Eversilky Prótesis Masculina French Lace + Perímetro PU",
          why: "Cabello humano natural recortable al molde con nacimiento frontal indetectable.",
          priceRange: isThinBudget ? "115 – 160 €/$" : "145 – 210 €/$",
          queryES: isThinBudget
            ? "Eversilky protesis capilar hombre thin skin 0.03mm"
            : "protesis capilar hombre french lace perimetro pu pelo humano",
          queryUS: isThinBudget
            ? "Eversilky men toupee 0.03mm ultra thin skin V loop human hair"
            : "Eversilky men hair system french lace PU perimeter human hair",
        },
        {
          role: "Fijación resistente al sudor",
          name: "Ghost Bond Platinum / Walker Tape Ultra Hold",
          why: "Adhesivo de alta resistencia térmica para uso continuo de 2 a 4 semanas.",
          priceRange: "18 – 28 €/$",
          queryES: "Ghost Bond Platinum pegamento protesis capilar",
          queryUS: "Ghost Bond Platinum wig glue hair system adhesive",
        },
        {
          role: "Retirada y limpieza segura",
          name: "Walker Tape C-22 Citrus Solvent + Max Hold Sport",
          why: "Disuelve residuos sin dañar la base PU/Lace y protege la piel grasa.",
          priceRange: "14 – 24 €/$",
          queryES: "Walker Tape C-22 solvente protesis capilar",
          queryUS: "Walker Tape C-22 citrus solvent adhesive remover",
        },
      ],
      guideSlugs: [
        {
          slug: "mejores-protesis-capilares-hombre-indetectables",
          label: "Mejores prótesis capilares para hombre en Amazon",
        },
        {
          slug: "eversilky-protesis-capilar-003mm-ultra-thin-skin-analisis",
          label: "Análisis Eversilky 0.03mm Ultra-Thin Skin",
        },
        {
          slug: "mejores-pegamentos-pelucas-lace-front-protesis",
          label: "Mejores pegamentos y cintas capilares",
        },
      ],
    };
  }

  if (input.profile === "oncology") {
    return {
      capSizeLabel: cap.label,
      capSizeInches: cap.inches,
      capFitTip:
        "Durante tratamientos oncológicos el cráneo pierde 1–1,5 cm de volumen al caer el cabello: evita gorros rígidos y prioriza costuras planas aterciopeladas.",
      faceShapeTip,
      recommendedConstruction:
        "Peluca ligera (<85 g) con monofilamento transpirable + sotogorro de viscosa de bambú sin costuras",
      recommendedDensity: "110% a 130% (peso pluma natural sin exceso de calor ni presión)",
      safetyAlert:
        "Evita pegamentos líquidos fuertes sobre cuero cabelludo irritado o sensible; utiliza banda de silicona médica, sotogorro de bambú o turbante transpirable certificado.",
      estimatedRange: input.budget === "budget" ? "45 – 95 €/USD" : "120 – 280 €/USD",
      kit: [
        {
          role: "Turbante / Gorro médico diario",
          name: "Christine Headwear Lotus Turbante de Viscosa de Bambú",
          why: "Tejido termorregulador, ultrasuave, sin costuras internas irritantes y apto para todo el día.",
          priceRange: "35 – 55 €/$",
          queryES: "Christine Headwear turbante oncologico bambu Lotus",
          queryUS: "Christine Headwear bamboo chemo turban Lotus",
        },
        {
          role: "Sotogorro protector sensible",
          name: "Milano Collection Bamboo Wig Cap Liner",
          why: "Actúa como barrera hipoalergénica transpirable entre tu piel sensible y la base de la peluca.",
          priceRange: "16 – 25 €/$",
          queryES: "gorro interior bambu peluca cuero cabelludo sensible",
          queryUS: "Milano Collection bamboo wig cap liner sensitive scalp",
        },
        {
          role: "Peluca ligera / Cuidado suave",
          name: "Peluca Monofilamento / Glueless Confort + Jon Renau Fiber Love",
          why: "Ajuste suave sin pegamento y limpieza libre de sulfatos agresivos.",
          priceRange: "65 – 220 €/$",
          queryES: "peluca oncologica ligera monofilamento cabello natural",
          queryUS: "lightweight monofilament glueless wig sensitive scalp",
        },
      ],
      guideSlugs: [
        {
          slug: "mejores-pelucas-oncologicas-comodas-indetectables",
          label: "Mejores pelucas oncológicas cómodas",
        },
        {
          slug: "christine-headwear-lotus-turbante-bambu-analisis",
          label: "Análisis Christine Headwear Lotus de bambú",
        },
        {
          slug: "como-medir-la-cabeza-para-una-peluca-paso-a-paso",
          label: "Cómo medir la cabeza paso a paso",
        },
      ],
    };
  }

  if (input.profile === "thinning") {
    return {
      capSizeLabel: "Topper parcial (Base 5×5\" a 7×7\")",
      capSizeInches: "Mide el área de clareo y añade +2,5 cm por lado",
      capFitTip:
        "Los clips del topper deben anclarse SIEMPRE sobre cabello biológico sano y resistente alrededor de la zona con clareo, nunca sobre pelo frágil.",
      faceShapeTip,
      recommendedConstruction:
        input.budget === "budget"
          ? "Topper ligero con flequillo de integración frontal (fibra HD o mezcla)"
          : "Topper 100% Cabello Natural Remy con Base de Seda (Silk Base) o Monofilamento",
      recommendedDensity: "120% a 130% (se funde sin crear escalón artificial sobre tu melena)",
      safetyAlert:
        "Alterna ligeramente el punto de anclaje de los clips cada semana o utiliza clips con funda de silicona para prevenir alopecia por tracción.",
      estimatedRange: input.budget === "budget" ? "35 – 75 €/USD" : "95 – 240 €/USD",
      kit: [
        {
          role: "Topper capilar principal",
          name:
            input.budget === "budget"
              ? "EASIHAIR Topper Capilar con Flequillo y Raya Natural"
              : "UniWigs Upgrade Courtney / Claire Silk Base Remy Topper",
          why: "Imita el nacimiento real del cuero cabelludo en la coronilla y raya superior.",
          priceRange: input.budget === "budget" ? "35 – 68 €/$" : "120 – 230 €/$",
          queryES:
            input.budget === "budget"
              ? "EASIHAIR topper capilar mujer pelo natural flequillo"
              : "UniWigs topper cabello humano base seda monofilamento",
          queryUS:
            input.budget === "budget"
              ? "EASIHAIR human hair topper with bangs thinning hair"
              : "UniWigs Upgrade Courtney mono human hair topper",
        },
        {
          role: "Alternativa rápida calidad-precio",
          name: "GOO GOO Silk Base Human Hair Crown Topper",
          why: "Excelente integración en tonos castaños y balayage con envío rápido en Amazon.",
          priceRange: "65 – 115 €/$",
          queryES: "GOO GOO topper cabello humano coronilla",
          queryUS: "GOO GOO silk base human hair topper thinning crown",
        },
        {
          role: "Peinado sin tracción",
          name: "Cepillo de Bucle (Loop Brush) + Peine de Púas Anchas",
          why: "Desenreda sin enganchar los nudos del monofilamento ni la base de seda.",
          priceRange: "10 – 16 €/$",
          queryES: "cepillo bucle loop brush pelucas extensiones",
          queryUS: "loop brush for wigs hair toppers extensions",
        },
      ],
      guideSlugs: [
        {
          slug: "mejores-toppers-capilares-mujer-alopecia",
          label: "Mejores toppers capilares para mujer",
        },
        {
          slug: "uniwigs-upgrade-courtney-mono-topper-analisis",
          label: "Análisis UniWigs Upgrade Courtney Topper",
        },
        {
          slug: "mejores-soportes-cabezas-maniqui-pelucas",
          label: "Mejores soportes y cabezas de maniquí",
        },
      ],
    };
  }

  if (input.profile === "extensions") {
    const isTape = input.budget === "midhigh" || input.budget === "premium";
    return {
      capSizeLabel: "Sistema por gramaje (100g – 160g)",
      capSizeInches: input.lengthPref === "long-glam" ? "18\"–22\" (45–55 cm)" : "14\"–16\" (35–40 cm)",
      capFitTip:
        "Para pelo fino elige Seamless PU Clip-In o Tape-In (bandas ultraplanas); si tu pelo es corto y recto, necesitarás 120–160g (2 packs) para borrar el escalón.",
      faceShapeTip,
      recommendedConstruction: isTape
        ? "Extensiones Adhesivas Injection Tape-In o Genius Weft 100% Cabello Remy"
        : "Extensiones de Clip Seamless PU (7 piezas, 100% Cabello Remy sin volumen en raíz)",
      recommendedDensity: "100g–120g (volumen natural) o 150g–180g (melenas cortas/densas)",
      safetyAlert:
        "En verano usa protectores solares minerales (sin avobenzona) cerca de extensiones rubias o balayage para evitar que viren a tono naranja o salmón.",
      estimatedRange: isTape ? "90 – 195 €/USD" : "55 – 120 €/USD",
      kit: [
        {
          role: "Extensiones Remy principales",
          name: isTape
            ? "Full Shine Injection Tape-In / Genius Weft 100% Remy"
            : "GOO GOO Seamless PU Clip-In 7 Piezas 100% Remy",
          why: "Banda ultrafina de silicona plana que no abulta ni se delata al tacto en melenas finas.",
          priceRange: isTape ? "75 – 140 €/$" : "58 – 105 €/$",
          queryES: isTape
            ? "Full Shine extensiones adhesivas tape in pelo natural remy"
            : "GOO GOO extensiones clip seamless pelo natural remy",
          queryUS: isTape
            ? "Full Shine injection tape in human hair extensions remy"
            : "GOO GOO seamless clip in human hair extensions 7pcs",
        },
        {
          role: "Alternativa balayage / halo",
          name: "Sunny Hair Tape-In / Halo Invisible Wire Remy",
          why: "Tonalidades balayage con transición progresiva sin necesidad de decolorar tu cabello.",
          priceRange: "55 – 110 €/$",
          queryES: "Sunny Hair extensiones pelo natural remy balayage",
          queryUS: "Sunny Hair remy human hair extensions balayage",
        },
        {
          role: "Cuidado y cepillado anti-tirones",
          name: "Cepillo Loop Brush + Silicon Mix Bambú (solo medios a puntas)",
          why: "Mantiene las cutículas alineadas sin resbalar las bandas adhesivas ni enredar las puntas.",
          priceRange: "15 – 26 €/$",
          queryES: "Silicon Mix Bambu mascarilla cepillo loop brush",
          queryUS: "Silicon Mix Bamboo treatment loop brush extensions",
        },
      ],
      guideSlugs: [
        {
          slug: "mejores-extensiones-cabello-natural-remy",
          label: "Mejores extensiones de cabello natural Remy",
        },
        {
          slug: "goo-goo-extensiones-clip-seamless-pu-analisis",
          label: "Análisis GOO GOO Seamless Clip-In PU",
        },
        {
          slug: "full-shine-genius-weft-injection-tape-analisis",
          label: "Análisis Full Shine Injection Tape-In",
        },
      ],
    };
  }

  // Default: Aesthetic / Daily Wig (Women)
  const isHuman =
    input.material === "human-remy" || input.budget === "midhigh" || input.budget === "premium";

  return {
    capSizeLabel: cap.label,
    capSizeInches: cap.inches,
    capFitTip: cap.tip,
    faceShapeTip,
    recommendedConstruction: isHuman
      ? "Peluca Glueless Wear & Go (7x5 o 13x4 HD Lace) 100% Cabello Natural Remy con nudos pre-decolorados"
      : "Peluca Sintética Termorresistente HD Lace Front (13x6 o Melted Hairline) con acabado mate realista",
    recommendedDensity:
      input.lengthPref === "long-glam" ? "180% (caída llena en largos 20\"–24\")" : "150% (aspecto natural diario)",
    safetyAlert: isHuman
      ? "Lava solo cada 10–15 usos con champú sin sulfatos y jamás apliques acondicionador sobre los nudos del encaje para evitar caída prematura."
      : "No superes 130°C–150°C en fibra sintética termorresistente y elimina el brillo inicial con un toque de champú en seco mate.",
    estimatedRange: isHuman ? "135 – 290 €/USD" : "35 – 75 €/USD",
    kit: isHuman
      ? [
          {
            role: "Peluca natural estrella (Sin pegamento)",
            name: "UNice Bye-Bye Knots 7x5 Glueless HD Lace Remy",
            why: "Encaje precortado, nudos invisibles y banda elástica interna lista para poner en 30 segundos.",
            priceRange: "145 – 230 €/$",
            queryES: "UNice Bye Bye Knots peluca glueless cabello humano HD lace",
            queryUS: "UNice Bye Bye Knots 7x5 glueless HD lace human hair wig",
          },
          {
            role: "Alternativa versátil 13x4",
            name: "Luvme PartingMax / Nadula 13x4 HD Lace Human Hair",
            why: "Permite cambiar la raya libremente y peinar en semirecogidos con textura Body Wave o Bob.",
            priceRange: "130 – 250 €/$",
            queryES: "Nadula peluca cabello humano 13x4 HD lace glueless",
            queryUS: "Luvme Hair glueless HD lace human hair wig",
          },
          {
            role: "Sujeción cómoda y cuidado",
            name: "Milano Collection Velvet Wig Grip + GEX Canvas Block Head",
            why: "Sujeta sin pegamento ni dolor de cabeza y mantiene la forma exacta del gorro al secar.",
            priceRange: "32 – 48 €/$",
            queryES: "banda terciopelo peluca wig grip soporte cabeza lona",
            queryUS: "Milano Collection velvet wig grip GEX canvas block head",
          },
        ]
      : [
          {
            role: "Peluca sintética realista #1",
            name: "Outre Melted Hairline HD Lace Front",
            why: "Línea frontal pre-entresacada y fibra con brillo natural mate difícil de distinguir del pelo humano.",
            priceRange: "42 – 65 €/$",
            queryES: "Outre Melted Hairline peluca sintetica HD lace",
            queryUS: "Outre Melted Hairline HD lace front synthetic wig",
          },
          {
            role: "Mejor calidad-precio con raya 13x6",
            name: "Haircube 13x6 HD Lace Termorresistente (Ombre / Bob)",
            why: "Gran profundidad de encaje frontal y fibra moldeable hasta 150°C en tonos balayage modernos.",
            priceRange: "38 – 59 €/$",
            queryES: "Haircube peluca 13x6 HD lace resistente al calor",
            queryUS: "Haircube 13x6 HD lace front glueless synthetic wig",
          },
          {
            role: "Champú y desenredante específico",
            name: "Jon Renau Fiber Love Shampoo + Soporte Plegable",
            why: "Prolonga la suavidad de la fibra sintética y evita el encrespamiento en la nuca.",
            priceRange: "22 – 34 €/$",
            queryES: "Jon Renau Fiber Love champu peluca sintetica",
            queryUS: "Jon Renau Fiber Love synthetic wig shampoo detangler",
          },
        ],
    guideSlugs: isHuman
      ? [
          {
            slug: "mejores-pelucas-cabello-natural-amazon",
            label: "Mejores pelucas de cabello natural en Amazon",
          },
          {
            slug: "mejores-pelucas-glueless-sin-pegamento",
            label: "Mejores pelucas glueless sin pegamento",
          },
          {
            slug: "unice-bye-bye-knots-7x5-hd-lace-analisis",
            label: "Análisis UNice Bye-Bye Knots 7x5 HD Lace",
          },
        ]
      : [
          {
            slug: "mejores-pelucas-sinteticas-realistas",
            label: "Mejores pelucas sintéticas realistas",
          },
          {
            slug: "outre-melted-hairline-hd-lace-analisis",
            label: "Análisis Outre Melted Hairline HD",
          },
          {
            slug: "haircube-peluca-13x6-hd-lace-ombre-analisis",
            label: "Análisis Haircube 13x6 HD Lace",
          },
        ],
  };
}
