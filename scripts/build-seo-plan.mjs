#!/usr/bin/env node
/**
 * Builds data/seo-plan.json for MiPeluca.top:
 * - 300 unique SEO entries (0% cannibalization, 8 thematic clusters)
 * - 180 transactional (16 top-ranking, 61 single-product, 47 product-type, 28 brand, 28 vs-comparison)
 * - 120 informational (Google Trends & high-intent guides in Spanish, 0 images)
 * - Exactly 20 Day-1 transactional items with requiresImage: true
 * - 60 Day-1 active indexed articles (20% initial wave, 6-9 per cluster)
 * - 240 vault articles (80%) scheduled at 2/day over 120 days (2026-12-29 .. 2027-04-27) in strict anti-cannibalization round-robin (never 2 items of the same cluster on the same date)
 */
import fs from "node:fs";
import path from "node:path";

const LAUNCH_DATE = "2026-12-28";

const VISUAL_BRIEFS = {
  "mejores-pelucas-cabello-natural-amazon":
    "Editorial studio flat-lay of three luxury 100% Remy human hair wigs (silky straight espresso, soft body wave chestnut, honey balayage lob) resting on pale linen canvas stands on a warm travertine table",
  "mejores-pelucas-glueless-sin-pegamento":
    "Close-up editorial photograph of a beginner-friendly glueless 7x5 HD lace human hair wig showing delicate pre-cut transparent Swiss lace edge and neat interior elastic comfort strap on oak vanity",
  "unice-bye-bye-knots-7x5-hd-lace-analisis":
    "Macro beauty studio view of a silky dark brunette human hair wig parting line with ultra-realistic invisible knots on translucent HD Swiss lace bathed in soft morning window light",
  "mejores-pelucas-sinteticas-realistas":
    "Refined sunlit dressing room display of two modern matte-finish heat-friendly synthetic lace front wigs in dimensional ash blonde and warm caramel waves on minimalist wooden stands",
  "outre-melted-hairline-hd-lace-analisis":
    "Three-quarter editorial portrait of a layered blowout synthetic lace front wig in glossy chocolate brown displayed on a neutral canvas mannequin head against warm limestone plaster",
  "haircube-peluca-13x6-hd-lace-ombre-analisis":
    "Soft studio side-profile photograph of a long layered ombre ash-blonde wavy 13x6 HD lace wig with darkened roots resting gracefully on a brushed brass wig display stand",
  "mejores-extensiones-cabello-natural-remy":
    "Overhead editorial flat-lay of silky 100% Remy human hair extension bundles in dark chestnut, honey blonde, and balayage arranged neatly beside a wooden wide-tooth comb on cream terrazzo",
  "goo-goo-extensiones-clip-seamless-pu-analisis":
    "Close-up macro photograph highlighting ultra-thin flat seamless PU silicone clip-in human hair extension wefts laid out neatly on pale beige linen with soft morning daylight",
  "full-shine-genius-weft-injection-tape-analisis":
    "Precision salon workbench flat-lay of ultra-flat injection tape-in human hair extension tabs and a feather-thin genius weft strip next to stainless styling section clips",
  "mejores-toppers-capilares-mujer-alopecia":
    "Refined boutique salon photograph of a realistic silk-base Remy human hair crown topper showing natural scalp-illusion parting next to small silicone-lined pressure clips on warm marble",
  "uniwigs-upgrade-courtney-mono-topper-analisis":
    "Macro editorial view of a finely hand-tied monofilament crown hair topper in natural warm brunette resting on a curved cork styling block in diffused skylight",
  "mejores-protesis-capilares-hombre-indetectables":
    "Modern men's grooming barbershop workbench showing an ultra-thin translucent poly skin hair system and a breathable French lace hair unit in dark brown resting on dark slate",
  "eversilky-protesis-capilar-003mm-ultra-thin-skin-analisis":
    "Macro studio photograph highlighting a translucent 0.03mm ultra-thin skin V-loop men's human hair system edge resting on warm matte sandstone with crisp directional light",
  "mejores-pelucas-oncologicas-comodas-indetectables":
    "Calm sunlit private wellness studio showcasing a featherlight hand-tied monofilament comfort wig beside a folded ultra-soft bamboo inner cap liner on pale birch wood",
  "christine-headwear-lotus-turbante-bambu-analisis":
    "Editorial lifestyle composition of a soft pleated bamboo viscose oncology turban in warm sandstone terracotta and sage tones folded beside dried botanicals in gentle morning light",
  "mejores-pegamentos-pelucas-lace-front-protesis":
    "Clean minimalist studio flat-lay of unbranded matte white lace adhesive bottles, precision silicone applicator brush, double-sided contour tape strips, and citrus remover bottle on travertine",
  "ghost-bond-platinum-pegamento-capilar-analisis":
    "Editorial beauty workbench close-up of a sleek unbranded water-based lace adhesive bottle paired with an elastic lace melting band and fine-tooth rat-tail comb on warm oak",
  "walker-tape-ultra-hold-cinta-liquido-analisis":
    "Overhead studio flat-lay of precision double-sided matte contour hair system tape strips, roll dispenser, and scalp protector spray bottle arranged cleanly on matte charcoal slate",
  "mejores-soportes-cabezas-maniqui-pelucas":
    "Bright wig-making atelier corner featuring a heavy-duty cork-filled canvas block mannequin head mounted on a sturdy adjustable black metal tripod stand with T-pins",
  "jon-renau-fiber-love-champu-pelucas-sinteticas-analisis":
    "Minimalist spa bathroom counter flat-lay of sulfate-free wig shampoo and conditioning detangler bottles beside a soft loop-bristle brush and microfiber towel on warm stone",
};

// Helper to create entries cleanly
// Format: [slug, subtype, title, primaryKeyword, brandsModels, metaDescription]
const TX_DATA = {
  "pelucas-cabello-natural": [
    // 2 top-ranking
    [
      "mejores-pelucas-cabello-natural-amazon",
      "top-ranking",
      "Mejores Pelucas de Cabello Natural en Amazon: Comparativa Real",
      "mejores pelucas de cabello natural",
      ["UNice Bye-Bye Knots 7x5", "Luvme PartingMax 7x6", "Nadula 13x4 HD Lace", "ISEE Wear & Go M-Cap", "Alipearl 13x4 Straight"],
      "Comparamos las mejores pelucas de cabello humano 100% Remy en Amazon ES y US: encaje HD, densidad real, pros, contras y cuál elegir según tu presupuesto.",
    ],
    [
      "mejores-pelucas-glueless-sin-pegamento",
      "top-ranking",
      "Mejores Pelucas Glueless sin Pegamento (Wear & Go) de Pelo Humano",
      "mejores pelucas glueless sin pegamento",
      ["UNice Bye-Bye Knots 7x5", "Luvme All-Day Comfort 7x6", "Nadula 7x5 Put-On-and-Go", "ISEE M-Cap 9x6", "Beauty Forever 5x5 Closure"],
      "Ranking definitivo de pelucas glueless listas para poner en 30 segundos sin adhesivos: encaje precortado, nudos invisibles y banda elástica firme.",
    ],
    // 10 single-product
    [
      "unice-bye-bye-knots-7x5-hd-lace-analisis",
      "single-product",
      "UNice Bye-Bye Knots 7x5 HD Lace: Análisis, Opiniones y Pruebas",
      "unice bye bye knots 7x5 analisis",
      ["UNice Bye-Bye Knots 7x5 HD Lace", "Luvme PartingMax 7x6", "Nadula 7x5 Pre-Cut"],
      "Análisis técnico completo de la peluca glueless UNice Bye-Bye Knots 7x5 HD Lace: nudos invisibles reales, calidad del pelo Remy, talla y rivales en Amazon.",
    ],
    [
      "unice-air-wig-breathable-cap-analisis",
      "single-product",
      "UNice Air Wig Gorro Transpirable: Análisis y Opiniones Reales",
      "unice air wig analisis",
      ["UNice Air Wig Breathable Cap", "UNice Bye-Bye Knots", "Luvme All-Day Comfort"],
      "Probamos a fondo la UNice Air Wig de gorro ultrafresco para verano y cuero cabelludo sensible: ventilación, ajuste sin pegamento y durabilidad.",
    ],
    [
      "unice-pre-everything-13x4-body-wave-analisis",
      "single-product",
      "UNice Pre-Everything 13x4 Body Wave: Análisis y Comparativa",
      "unice pre everything 13x4 body wave",
      ["UNice Pre-Everything 13x4 Body Wave", "Nadula 13x4 Body Wave", "Alipearl 13x4 HD"],
      "Revisión honesta de la UNice Pre-Everything 13x4 Body Wave de cabello humano: encaje precortado oreja a oreja, caída de ondas y mantenimiento.",
    ],
    [
      "luvme-partingmax-7x6-glueless-analisis",
      "single-product",
      "Luvme Hair PartingMax 7x6 Glueless: Análisis y Opiniones",
      "luvme hair partingmax 7x6 analisis",
      ["Luvme PartingMax 7x6 HD Closure", "UNice Bye-Bye Knots 7x5", "ISEE M-Cap 9x6"],
      "Evaluamos la Luvme PartingMax 7x6 Glueless de pelo humano Remy: amplitud real de raya, ajuste sin adhesivo, densidad 180% y comparativa directa.",
    ],
    [
      "luvme-throw-on-and-go-pixie-cut-analisis",
      "single-product",
      "Luvme Hair Pixie Cut Throw-On-and-Go: Análisis Pelo Humano",
      "luvme pixie cut peluca pelo humano",
      ["Luvme Throw-On-and-Go Pixie Cut", "Dsoar Short Pixie 13x1", "UNice Short Bob Glueless"],
      "Análisis de la peluca corta Luvme Pixie Cut de cabello natural: ligereza diaria, forma de rostro ideal, facilidad de peinado y duración en Amazon.",
    ],
    [
      "nadula-7x5-put-on-and-go-pre-cut-analisis",
      "single-product",
      "Nadula 7x5 Put-On-and-Go Pre-Cut: Análisis, Pros y Contras",
      "nadula 7x5 put on and go analisis",
      ["Nadula 7x5 Put-On-and-Go", "UNice Bye-Bye Knots 7x5", "Beauty Forever 5x5"],
      "Todo sobre la Nadula 7x5 Put-On-and-Go de cabello virgen: calidad de cutículas, retención de rizos, encaje precortado y opiniones de uso real.",
    ],
    [
      "nadula-v-part-glueless-kinky-curly-analisis",
      "single-product",
      "Nadula V-Part Glueless Rizada: Análisis Sin Encaje ni Pegamento",
      "nadula v part glueless analisis",
      ["Nadula V-Part Kinky Curly", "UNice V-Part Human Hair", "Luvme Headband Wig"],
      "Revisamos la peluca Nadula V-Part de pelo natural sin encaje: cómo integra tu raya biológica, ventilación diaria y frente a una glueless tradicional.",
    ],
    [
      "isee-wear-and-go-m-cap-9x6-analisis",
      "single-product",
      "ISEE Hair Wear & Go M-Cap 9x6 HD Lace: Análisis Completo",
      "isee hair m cap 9x6 analisis",
      ["ISEE Wear & Go M-Cap 9x6", "Luvme PartingMax 7x6", "UNice Bye-Bye Knots 7x5"],
      "Analizamos la ISEE Hair M-Cap 9x6 con diseño ergonómico en C alrededor de las orejas: comodidad con gafas, encaje HD amplio y calidad del cabello.",
    ],
    [
      "beauty-forever-5x5-hd-closure-glueless-analisis",
      "single-product",
      "Beauty Forever 5x5 HD Closure Glueless: Análisis Calidad-Precio",
      "beauty forever 5x5 hd closure analisis",
      ["Beauty Forever 5x5 HD Closure", "Nadula 7x5 Put-On-and-Go", "Alipearl 5x5 Closure"],
      "Ponemos a prueba la peluca Beauty Forever 5x5 HD Closure de cabello natural: sujeción diaria sin pegamento, densidad real y si compensa su precio.",
    ],
    [
      "alipearl-13x4-hd-straight-virgin-wig-analisis",
      "single-product",
      "Alipearl 13x4 HD Lace Lisa Virgen: Análisis y Opiniones",
      "alipearl 13x4 hd straight analisis",
      ["Alipearl 13x4 HD Straight Virgin", "UNice 13x4 Straight", "Nadula 13x4 Straight"],
      "Evaluación en profundidad de la peluca lisa Alipearl 13x4 HD Lace de pelo virgen: comportamiento al planchar, caída sin enredos y ajuste del tul.",
    ],
    // 7 product-type
    [
      "pelucas-lace-front-13x4-y-13x6-pelo-natural",
      "product-type",
      "Mejores Pelucas Lace Front 13x4 y 13x6 de Cabello Natural",
      "pelucas lace front 13x4 y 13x6 pelo natural",
      ["UNice 13x4 Pre-Everything", "West Kiss 13x6 HD Frontal", "Nadula 13x4 Body Wave", "Alipearl 13x4 Straight"],
      "Guía de compra de pelucas frontales 13x4 y 13x6 de pelo humano en Amazon: máxima libertad de raya, semirecogidos y modelos con mejor encaje HD.",
    ],
    [
      "pelucas-bob-cabello-natural-humano",
      "product-type",
      "Mejores Pelucas Corte Bob de Cabello Natural (10 a 14 Pulgadas)",
      "pelucas bob cabello natural",
      ["UNice Glueless Blunt Cut Bob", "Luvme Layered Blunt Bob", "ISEE Pre-Bleached Bob", "Nadula 13x4 Straight Bob"],
      "Selección de pelucas Bob de pelo humano Remy en Amazon: corte recto Blunt Bob, capas con movimiento, densidad justa para evitar efecto volumen excesivo.",
    ],
    [
      "pelucas-pixie-cortas-pelo-natural",
      "product-type",
      "Mejores Pelucas Cortas Estilo Pixie de Cabello Natural Humano",
      "pelucas pixie pelo natural",
      ["Luvme Throw-On-and-Go Pixie", "Dsoar Short Pixie 13x1 T-Part", "UNice Curly Pixie Wig", "Nadula Layered Pixie"],
      "Comparamos las mejores pelucas cortas Pixie de pelo natural en Amazon: frescas, ligeras, fáciles de mantener y favorecedoras según forma del rostro.",
    ],
    [
      "pelucas-v-part-y-u-part-sin-encaje",
      "product-type",
      "Mejores Pelucas V-Part y U-Part de Cabello Humano sin Encaje",
      "pelucas v part y u part pelo humano",
      ["Nadula V-Part Glueless", "UNice V-Part Remy", "Luvme U-Part Human Hair", "ISEE V-Part Thin-Part"],
      "Pelucas V-Part y U-Part para lucir tu propia raya natural sin tul ni pegamento: mejores modelos en Amazon, cómo elegir textura y evitar tensión.",
    ],
    [
      "pelucas-con-diadema-headband-cabello-humano",
      "product-type",
      "Mejores Pelucas con Diadema (Headband Wigs) de Pelo Natural",
      "pelucas con diadema cabello humano",
      ["Luvme Ready-to-Go Headband Wig", "UNice Headband Body Wave", "Nadula Curly Headband Wig"],
      "Las pelucas con diadema más rápidas y cómodas de cabello humano en Amazon: ideales para gimnasio, recados diarios y proteger tu línea frontal.",
    ],
    [
      "pelucas-rubias-613-pelo-virgen-para-tenir",
      "product-type",
      "Mejores Pelucas Rubias 613 de Pelo Humano para Teñir y Matizar",
      "pelucas rubias 613 pelo humano",
      ["Alipearl 613 Blonde 13x4", "UNice 613 Honey Blonde", "Nadula 613 HD Lace", "Beauty Forever 613 Bob"],
      "Análisis de las mejores pelucas rubio platino 613 en Amazon: calidad de la cutícula tras decoloración, densidad real y resistencia a tintes fantasía.",
    ],
    [
      "pelucas-rizadas-water-wave-deep-wave-pelo-natural",
      "product-type",
      "Mejores Pelucas Rizadas (Water Wave y Deep Wave) de Pelo Humano",
      "pelucas rizadas pelo natural",
      ["UNice Water Wave 13x4", "Luvme 13x4 Deep Wave", "ISEE Burmese Curly HD", "Nadula Wet and Wavy"],
      "Comparamos pelucas rizadas de cabello humano que no se apelmazan ni pierden definición: Water Wave, Deep Wave y Burmese Curly en Amazon.",
    ],
    // 5 brand
    [
      "pelucas-unice-hair-mejores-modelos",
      "brand",
      "Pelucas UNice Hair: Mejores Modelos, Gamas y Cuál Comprar",
      "pelucas unice hair",
      ["UNice Bye-Bye Knots 7x5", "UNice Air Wig", "UNice Pre-Everything 13x4", "UNice Blunt Bob"],
      "Guía completa del catálogo real de UNice Hair en Amazon: diferencias entre Bye-Bye Knots, Air Wig y Pre-Everything para acertar a la primera.",
    ],
    [
      "pelucas-luvme-hair-mejores-modelos",
      "brand",
      "Pelucas Luvme Hair: Comparativa de Gamas Glueless y Opiniones",
      "pelucas luvme hair",
      ["Luvme PartingMax 7x6", "Luvme All-Day Comfort", "Luvme Pixie Cut", "Luvme Headband Wig"],
      "Analizamos las líneas de Luvme Hair más vendidas: comodidad del gorro All-Day, amplitud PartingMax y relación calidad-precio frente a rivales.",
    ],
    [
      "pelucas-nadula-hair-mejores-modelos",
      "brand",
      "Pelucas Nadula Hair: Catálogo, Calidad del Pelo y Mejores Unidades",
      "pelucas nadula hair",
      ["Nadula 7x5 Put-On-and-Go", "Nadula 13x4 Body Wave", "Nadula V-Part Curly", "Nadula Kinky Straight"],
      "Todo sobre Nadula Hair en Amazon: calidad de su cabello virgen, durabilidad tras lavados, modelos Put-On-and-Go y para quién merece la pena.",
    ],
    [
      "pelucas-isee-hair-mejores-modelos",
      "brand",
      "Pelucas ISEE Hair: Análisis de la Serie M-Cap y Modelos HD Lace",
      "pelucas isee hair",
      ["ISEE Wear & Go M-Cap 9x6", "ISEE 13x4 Burmese Curly", "ISEE Pre-Bleached Bob"],
      "Revisión honesta de la marca ISEE Hair en Amazon: tecnología M-Cap 9x6, rizos Burmese Curly y si justifica su precio frente a UNice o Nadula.",
    ],
    [
      "pelucas-alipearl-hair-mejores-modelos",
      "brand",
      "Pelucas Alipearl Hair: Análisis de Modelos Lisos, Ondulados y 613",
      "pelucas alipearl hair",
      ["Alipearl 13x4 Straight Virgin", "Alipearl 613 Blonde", "Alipearl 5x5 Closure Body Wave"],
      "Evaluamos la tienda de Alipearl Hair en Amazon: densidad real, encaje transparente y qué modelos destacan por relación calidad-precio.",
    ],
    // 4 vs-comparison
    [
      "unice-hair-vs-luvme-hair-comparativa",
      "vs-comparison",
      "UNice Hair vs Luvme Hair: Comparativa de Pelucas Glueless",
      "unice vs luvme hair",
      ["UNice Bye-Bye Knots 7x5", "Luvme PartingMax 7x6", "UNice Pre-Everything"],
      "Enfrentamos UNice Hair frente a Luvme Hair punto por punto: nudos invisibles, ajuste del gorro, duración del pelo Remy y precio real en Amazon.",
    ],
    [
      "nadula-hair-vs-isee-hair-comparativa",
      "vs-comparison",
      "Nadula Hair vs ISEE Hair: ¿Cuál Tiene Mejor Pelo Humano?",
      "nadula vs isee hair",
      ["Nadula 7x5 Put-On-and-Go", "ISEE M-Cap 9x6", "Nadula 13x4 Deep Wave"],
      "Comparativa directa entre Nadula e ISEE Hair: suavidad tras varios lavados, diseño M-Cap 9x6 vs 7x5, retención de ondas y cuál elegir.",
    ],
    [
      "peluca-lace-front-13x4-vs-closure-5x5-7x5",
      "vs-comparison",
      "Peluca Lace Front 13x4 vs Closure 5x5 y 7x5: Cuál Comprar",
      "peluca 13x4 vs 5x5 y 7x5",
      ["UNice 13x4 Pre-Everything", "UNice Bye-Bye Knots 7x5", "Beauty Forever 5x5 Closure"],
      "Duelo práctico entre frontal 13x4 y cierre 5x5/7x5 en cabello natural: facilidad de colocación diaria, mantenimiento, peinados posibles y presupuesto.",
    ],
    [
      "peluca-v-part-vs-glueless-hd-lace",
      "vs-comparison",
      "Peluca V-Part vs Peluca Glueless HD Lace: Diferencias y Elección",
      "peluca v part vs glueless hd lace",
      ["Nadula V-Part Glueless", "UNice Bye-Bye Knots 7x5", "Luvme PartingMax 7x6"],
      "¿Es mejor dejar tu raya al aire con una V-Part o cubrir todo con una Glueless HD Lace? Comparamos naturalidad, protección capilar y tiempo diario.",
    ],
  ],

  "pelucas-sinteticas-moda": [
    // 2 top-ranking
    [
      "mejores-pelucas-sinteticas-realistas",
      "top-ranking",
      "Mejores Pelucas Sintéticas Realistas que Parecen Naturales",
      "mejores pelucas sinteticas realistas",
      ["Outre Melted Hairline HD", "Sensationnel What Lace 13x6", "Haircube 13x6 HD Ombre", "K'ryssma 13x4 Straight", "AISI QUEENS Balayage"],
      "Ranking de las pelucas sintéticas más realistas de Amazon: acabado mate sin brillo plástico, encaje HD fino y movimiento creíble por menos de 65 €/$.",
    ],
    [
      "mejores-pelucas-sinteticas-resistentes-al-calor",
      "top-ranking",
      "Mejores Pelucas Sintéticas Resistentes al Calor Calidad-Precio",
      "mejores pelucas sinteticas resistentes al calor",
      ["Haircube 13x6 HD Lace", "Outre Perfect Hairline", "Sensationnel Butta Lace", "K'ryssma Wavy Lace Front", "MapofBeauty Cosplay HD"],
      "Comparamos las mejores fibras termorresistentes (130°C–180°C) en Amazon que admiten plancha y tenacilla suave sin derretirse ni encresparse.",
    ],
    // 8 single-product
    [
      "outre-melted-hairline-hd-lace-analisis",
      "single-product",
      "Outre Melted Hairline HD Lace: Análisis y Opiniones Reales",
      "outre melted hairline analisis",
      ["Outre Melted Hairline HD Lace", "Sensationnel What Lace 13x6", "Haircube 13x6 HD"],
      "Análisis profundo de la serie Outre Melted Hairline: línea frontal pre-entresacada, fibra mate realista, durabilidad diaria y mejores tonos.",
    ],
    [
      "outre-neesha-soft-blowout-203-analisis",
      "single-product",
      "Outre Neesha 203 Soft Blowout: Análisis de la Peluca Viral",
      "outre neesha 203 analisis",
      ["Outre Neesha 203 Soft Blowout", "Outre Melted Hairline", "Sensationnel Shear Muse"],
      "Probamos la famosa Outre Neesha 203 de textura blowout con capas: por qué arrasa en redes, cómo controlar el volumen y cuánto dura con uso real.",
    ],
    [
      "sensationnel-what-lace-13x6-hd-analisis",
      "single-product",
      "Sensationnel What Lace 13x6 HD: Análisis Técnico y Opiniones",
      "sensationnel what lace 13x6 analisis",
      ["Sensationnel What Lace 13x6", "Outre Melted Hairline", "Sensationnel Butta Lace"],
      "Evaluación completa de Sensationnel What Lace 13x6: amplitud de encaje oreja a oreja, textura tipo cabello humano, pros y contras honestos.",
    ],
    [
      "sensationnel-butta-lace-glueless-analisis",
      "single-product",
      "Sensationnel Butta Lace Glueless: Análisis del Encaje Invisible",
      "sensationnel butta lace analisis",
      ["Sensationnel Butta Lace", "Sensationnel What Lace", "Outre Airtied Glueless"],
      "Analizamos la línea Sensationnel Butta Lace en Amazon: cómo se funde su encaje ultrafino sin pegamento y cuáles son sus mejores cortes diarios.",
    ],
    [
      "haircube-peluca-13x6-hd-lace-ombre-analisis",
      "single-product",
      "Haircube 13x6 HD Lace Ombre Ceniza: Análisis y Opiniones",
      "haircube 13x6 hd lace analisis",
      ["Haircube 13x6 HD Ombre Ash Blonde", "K'ryssma 13x4 Ombre", "AISI QUEENS Long Wavy"],
      "Revisión completa de la peluca Haircube 13x6 HD Lace en tonos rubio ceniza y balayage: raíz difuminada, resistencia al calor y ajuste del gorro.",
    ],
    [
      "haircube-bob-corto-flequillo-natural-analisis",
      "single-product",
      "Haircube Peluca Bob Corto con Flequillo: Análisis Uso Diario",
      "haircube peluca bob corto flequillo",
      ["Haircube Bob Corto con Flequillo", "AISI HAIR Bob Air Bangs", "Sensationnel Shear Muse Bob"],
      "Ponemos a prueba el corte Bob económico de Haircube en Amazon: si brilla o no bajo luz natural, talla del gorro y trucos para estilizar el flequillo.",
    ],
    [
      "aisi-queens-melena-larga-ondulada-balayage-analisis",
      "single-product",
      "AISI QUEENS Melena Larga Ondulada Balayage: Análisis Real",
      "aisi queens peluca larga ondulada",
      ["AISI QUEENS Long Wavy Balayage", "Haircube Layered Waves", "K'ryssma Dark Root Wavy"],
      "Análisis honesto de la superventas económica AISI QUEENS en Amazon: calidad de ondas por menos de 35 €/$, cómo evitar enredos en nuca y alternativas.",
    ],
    [
      "kryssma-13x4-silky-straight-lace-front-analisis",
      "single-product",
      "K'ryssma 13x4 Silky Straight Lace Front: Análisis Completo",
      "kryssma 13x4 lace front analisis",
      ["K'ryssma 13x4 Silky Straight", "Haircube 13x6 HD", "Outre Perfect Hairline"],
      "Revisamos la peluca sintética K'ryssma 13x4 Lace Front: suavidad de la fibra lisa, calidad del encaje frontal y comparativa frente a Haircube.",
    ],
    // 6 product-type
    [
      "pelucas-sinteticas-corte-bob-con-y-sin-flequillo",
      "product-type",
      "Mejores Pelucas Sintéticas Corte Bob (Con y Sin Flequillo)",
      "pelucas sinteticas corte bob",
      ["Haircube Short Bob", "AISI HAIR Bob Air Bangs", "Sensationnel Shear Muse Bob", "Outre Melted Bob"],
      "Guía de pelucas Bob sintéticas en Amazon: por qué el corte a la mandíbula reduce enredos en la nuca y dura el doble que las melenas largas.",
    ],
    [
      "pelucas-canosas-gris-plata-naturales-mujer",
      "product-type",
      "Mejores Pelucas Canosas y Gris Plata Naturales para Mujer Madura",
      "pelucas canosas naturales mujer",
      ["Haircube Silver Grey Pixie", "Gabor Soft & Subtle Silver", "Paula Young WhisperLite Grey", "AISI QUEENS Salt & Pepper"],
      "Selección elegante de pelucas con canas, tonos sal y pimienta y gris plata natural en Amazon: cortes pixie y bob ligeros que rejuvenecen sin brillar.",
    ],
    [
      "pelucas-sinteticas-lace-front-uso-diario",
      "product-type",
      "Mejores Pelucas Sintéticas Lace Front para Uso Diario",
      "pelucas sinteticas lace front uso diario",
      ["Outre Melted Hairline", "Sensationnel What Lace", "Haircube 13x6 HD", "K'ryssma 13x4"],
      "Cómo elegir una peluca sintética Lace Front que aguante jornadas de 10 horas: encaje suave que no pica, densidades realistas y mantenimiento rápido.",
    ],
    [
      "pelucas-sinteticas-baratas-realistas-menos-40",
      "product-type",
      "Mejores Pelucas Sintéticas Realistas por Menos de 40 €/$",
      "pelucas sinteticas baratas realistas",
      ["AISI QUEENS Long Wavy", "Haircube Daily Bob", "AISI HAIR Layered Bangs", "MapofBeauty Natural Wave"],
      "Filtramos las pelucas económicas de Amazon que realmente parecen pelo natural y descartamos las de brillo de disfraz: modelos top por menos de 40 €/$.",
    ],
    [
      "pelucas-cosplay-caracterizacion-termorresistentes",
      "product-type",
      "Mejores Pelucas para Cosplay y Caracterización Termorresistentes",
      "pelucas para cosplay termorresistentes",
      ["MapofBeauty 70cm/100cm Cosplay", "AISI QUEENS Fantasy Pastel", "Netgo Thick Cosplay Fiber"],
      "Guía de pelucas densas y moldeables con calor y vapor para cosplay en Amazon: buena fibra para cardar, teñir o crear picos sin calvas internas.",
    ],
    [
      "pelucas-afro-rizadas-sinteticas-alta-densidad",
      "product-type",
      "Mejores Pelucas Afro y Rizadas Sintéticas de Aspecto Natural",
      "pelucas afro rizadas sinteticas",
      ["Outre Big Beautiful Hair", "Sensationnel Instant Weave Curly", "Haircube Kinky Curly Afro"],
      "Selección de pelucas sintéticas afro, rizo 3C/4A y melenas con volumen natural en Amazon: fibras suaves que conservan el rizo sin encresparse.",
    ],
    // 5 brand
    [
      "pelucas-outre-mejores-modelos-amazon",
      "brand",
      "Pelucas Outre: Mejores Series (Melted Hairline, Neesha y Airtied)",
      "pelucas outre",
      ["Outre Melted Hairline", "Outre Perfect Hairline 13x6", "Outre Neesha 203", "Outre Airtied Glueless"],
      "Radiografía del catálogo de Outre en Amazon: diferencias entre sus series más famosas y por qué lidera el mercado de fibra sintética realista.",
    ],
    [
      "pelucas-sensationnel-mejores-modelos-amazon",
      "brand",
      "Pelucas Sensationnel: Comparativa What Lace, Butta Lace y Cloud 9",
      "pelucas sensationnel",
      ["Sensationnel What Lace 13x6", "Sensationnel Butta Lace", "Sensationnel Bare Lace", "Sensationnel Cloud 9"],
      "Analizamos las colecciones estrella de Sensationnel: tipos de encaje HD, durabilidad del rizo y qué línea conviene según tu presupuesto.",
    ],
    [
      "pelucas-haircube-opiniones-mejores-modelos",
      "brand",
      "Pelucas Haircube: Opiniones Reales y Mejores Modelos en Amazon",
      "pelucas haircube opiniones",
      ["Haircube 13x6 HD Ombre", "Haircube Short Bob Bangs", "Haircube Silver Pixie", "Haircube Layered Chestnut"],
      "¿Merecen la pena las pelucas Haircube de Amazon? Analizamos sus modelos 13x6 HD, cortes bob y tonos canosos frente a otras marcas económicas.",
    ],
    [
      "pelucas-aisi-queens-hair-mejores-modelos",
      "brand",
      "Pelucas AISI QUEENS y AISI HAIR: Mejores Modelos Económicos",
      "pelucas aisi queens opiniones",
      ["AISI QUEENS Long Wavy", "AISI HAIR Bob Air Bangs", "AISI QUEENS Copper Ginger"],
      "Guía de compra de AISI QUEENS en Amazon: qué modelos ofrecen mejor acabado mate por debajo de 35 €/$ y cómo reducir su brillo inicial.",
    ],
    [
      "pelucas-kryssma-mejores-modelos-opiniones",
      "brand",
      "Pelucas K'ryssma: Análisis de Gamas Lace Front y Resistencia Térmica",
      "pelucas kryssma opiniones",
      ["K'ryssma 13x4 Silky Straight", "K'ryssma Dark Root Ombre", "K'ryssma Short Wavy Bob"],
      "Revisamos la marca K'ryssma en Amazon: calidad de su fibra resistente al calor, encaje suizo y en qué modelos compensa invertir.",
    ],
    // 3 vs-comparison
    [
      "outre-melted-hairline-vs-sensationnel-what-lace",
      "vs-comparison",
      "Outre Melted Hairline vs Sensationnel What Lace: Comparativa HD",
      "outre melted hairline vs sensationnel what lace",
      ["Outre Melted Hairline HD", "Sensationnel What Lace 13x6", "Sensationnel Butta Lace"],
      "El duelo definitivo de las pelucas sintéticas de gama alta: calidad del tul, durabilidad de puntas, variedad de colores y precio en Amazon.",
    ],
    [
      "haircube-vs-kryssma-pelucas-sinteticas",
      "vs-comparison",
      "Haircube vs K'ryssma: ¿Qué Marca Sintética Dura Más en Amazon?",
      "haircube vs kryssma",
      ["Haircube 13x6 HD Lace", "K'ryssma 13x4 Lace Front", "AISI QUEENS Balayage"],
      "Comparamos Haircube frente a K'ryssma en fibra termorresistente, profundidad de encaje, densidad de raíz y facilidad de desenredado.",
    ],
    [
      "peluca-sintetica-kanekalon-vs-mezcla-human-hair-blend",
      "vs-comparison",
      "Peluca Sintética Kanekalon vs Mezcla Human Hair Blend: Cuál Elegir",
      "peluca sintetica kanekalon vs human hair blend",
      ["Outre Melted Hairline Kanekalon", "Sensationnel Human Hair Blend", "Haircube Heat Friendly"],
      "Analizamos si las pelucas mezcla de pelo humano y fibra (blend) realmente duran más o si conviene una buena fibra Kanekalon o 100% Remy.",
    ],
  ],

  "extensiones-cabello": [
    // 2 top-ranking
    [
      "mejores-extensiones-cabello-natural-remy",
      "top-ranking",
      "Mejores Extensiones de Cabello Natural 100% Remy en Amazon",
      "mejores extensiones de cabello natural",
      ["GOO GOO Seamless Clip-In", "Sunny Hair Tape-In Remy", "Full Shine Genius Weft", "DOORES Tape-In 20pcs", "SEGO 1-Piece 5-Clip"],
      "Ranking completo de las mejores extensiones de pelo humano 100% Remy en Amazon: clip, adhesivas, halo y cortina con gramajes reales.",
    ],
    [
      "mejores-extensiones-pelo-fino-y-corto-sin-dano",
      "top-ranking",
      "Mejores Extensiones para Pelo Fino y Corto sin Dañar la Raíz",
      "mejores extensiones para pelo fino y corto",
      ["GOO GOO Seamless PU Clip-In", "Full Shine Injection Tape-In", "Sunny Hair Halo Invisible", "DOORES Invisible Wire"],
      "Qué sistemas de extensiones no se ven ni tiran en melenas finas o cortas: bandas PU ultraplanas, injection tape-in e hilo invisible halo.",
    ],
    // 9 single-product
    [
      "goo-goo-extensiones-clip-seamless-pu-analisis",
      "single-product",
      "GOO GOO Extensiones de Clip Seamless PU (7 Piezas): Análisis",
      "goo goo extensiones clip seamless analisis",
      ["GOO GOO Seamless PU Clip-In 7pcs", "GOO GOO Classic Double Weft", "Sunny Hair Seamless Clip-In"],
      "Análisis técnico de las GOO GOO Seamless PU de cabello Remy: grosor real de la banda de silicona, gramaje por largo y cómo se camuflan en pelo fino.",
    ],
    [
      "goo-goo-extensiones-clip-classic-double-weft-analisis",
      "single-product",
      "GOO GOO Classic Double Weft Clip-In: Análisis para Más Volumen",
      "goo goo classic clip in analisis",
      ["GOO GOO Classic Double Weft Clip-In", "GOO GOO Seamless PU", "SEGO Multi-Piece Clip-In"],
      "Evaluamos las clásicas GOO GOO cosidas de doble trama: por qué aportan más densidad en puntas para melenas medias o gruesas.",
    ],
    [
      "goo-goo-extensiones-adhesivas-injection-tape-in-analisis",
      "single-product",
      "GOO GOO Injection Tape-In Invisibles: Análisis y Duración Real",
      "goo goo injection tape in analisis",
      ["GOO GOO Injection Tape-In", "Full Shine Injection Tape-In", "DOORES Tape-In 20pcs"],
      "Probamos las extensiones adhesivas con pelo inyectado de GOO GOO: efecto raíz invisible, duración del adhesivo y reutilización con cintas.",
    ],
    [
      "sunny-hair-tape-in-remy-balayage-analisis",
      "single-product",
      "Sunny Hair Extensiones Adhesivas Tape-In Balayage: Análisis",
      "sunny hair tape in balayage analisis",
      ["Sunny Hair Tape-In Remy Balayage", "GOO GOO Tape-In", "DOORES Tape-In Remy"],
      "Análisis de las extensiones adhesivas Sunny Hair con mechas balayage en Amazon: fidelidad de tonos rubios/castaños y cuidado sin sulfatos.",
    ],
    [
      "sunny-hair-halo-invisible-wire-analisis",
      "single-product",
      "Sunny Hair Extensiones Halo de Hilo Invisible: Análisis Completo",
      "sunny hair halo invisible analisis",
      ["Sunny Hair Halo Invisible Wire", "GOO GOO Halo Wire", "DOORES Halo Invisible"],
      "Revisamos las extensiones de hilo invisible Sunny Hair: colocación en 60 segundos sin clips ni pegamento, ajuste del hilo y gramaje real.",
    ],
    [
      "full-shine-genius-weft-injection-tape-analisis",
      "single-product",
      "Full Shine Genius Weft e Injection Tape-In: Análisis Profesional",
      "full shine genius weft analisis",
      ["Full Shine Genius Weft Remy", "Full Shine Injection Tape-In", "GOO GOO Sew-In Weft"],
      "Análisis de la gama profesional de Full Shine en Amazon: cortina Genius Weft cortable sin deshilachar e Injection Tape-In ultraplana.",
    ],
    [
      "full-shine-nanoskin-micro-ring-remy-analisis",
      "single-product",
      "Full Shine Extensiones Micro-Ring / Nano Ring Remy: Análisis",
      "full shine micro ring nano ring analisis",
      ["Full Shine Nano Ring Remy", "Sunny Hair I-Tip Micro Loop", "Full Shine Tape-In"],
      "Evaluación de las extensiones en frío por anillas de Full Shine: colocación mechón a mechón sin calor ni adhesivo y cada cuánto subirlas.",
    ],
    [
      "doores-extensiones-adhesivas-tape-in-20-piezas-analisis",
      "single-product",
      "DOORES Extensiones Adhesivas Tape-In (20 Piezas): Opiniones",
      "doores extensiones adhesivas analisis",
      ["DOORES Tape-In Remy 20pcs", "WENNALIFE Tape-In 20pcs", "Sunny Hair Tape-In"],
      "Analizamos las superventas DOORES de 20 piezas (50g) en Amazon España y USA: cuántos packs hacen falta, suavidad del pelo y resistencia del tape.",
    ],
    [
      "sego-extension-una-pieza-5-clips-analisis",
      "single-product",
      "SEGO Extensión de 1 Pieza con 5 Clips: Análisis Calidad-Precio",
      "sego extension 1 pieza 5 clips",
      ["SEGO 1-Piece 5-Clip Wide Weft", "GOO GOO Seamless 7pcs", "S-noilite 1-Piece Clip-In"],
      "Ponemos a prueba la cortina ancha de una sola pieza de SEGO: rapidez al poner, cuándo basta una pieza para volumen y sus límites en pelo corto.",
    ],
    // 7 product-type
    [
      "extensiones-de-clip-pelo-natural-remy",
      "product-type",
      "Mejores Extensiones de Clip de Pelo Natural 100% Remy",
      "extensiones de clip pelo natural",
      ["GOO GOO Seamless Clip-In", "GOO GOO Classic Clip-In", "Sunny Hair Clip-In", "SEGO 5-Clip Weft"],
      "Guía definitiva de extensiones de quita y pon con clips en Amazon: seamless vs cosidas, gramajes de 70g a 160g y cómo evitar que se deslicen.",
    ],
    [
      "extensiones-adhesivas-tape-in-invisibles",
      "product-type",
      "Mejores Extensiones Adhesivas (Tape-In) Invisibles de Pelo Natural",
      "extensiones adhesivas tape in",
      ["Full Shine Injection Tape-In", "GOO GOO Tape-In", "DOORES Tape-In 20pcs", "WENNALIFE Tape-In"],
      "Comparamos las mejores extensiones adhesivas en sándwich de Amazon: clásicas vs injection invisibles, duración de 6–8 semanas y recambios.",
    ],
    [
      "extensiones-hilo-invisible-halo-flip-in",
      "product-type",
      "Mejores Extensiones de Hilo Invisible (Halo / Flip-In) Pelo Natural",
      "extensiones de hilo invisible halo",
      ["Sunny Hair Halo Remy", "GOO GOO Halo Wire", "DOORES Halo Balayage"],
      "Extensiones Halo sin clips ni pegamento que no tiran de la raíz: mejores modelos Remy en Amazon, cómo ocultar el hilo y para qué cortes sirven.",
    ],
    [
      "extensiones-cortina-weft-genius-weft-para-coser",
      "product-type",
      "Mejores Extensiones de Cortina (Weft y Genius Weft) de Pelo Natural",
      "extensiones de cortina pelo natural",
      ["Full Shine Genius Weft", "GOO GOO Hand-Tied Weft", "SEGO Machine Weft Remy"],
      "Comparamos cortinas tradicionales, hand-tied y Genius Weft en Amazon para técnica cosida, micro-anillas o para fabricar tus propias clips.",
    ],
    [
      "extensiones-queratina-u-tip-cabello-natural",
      "product-type",
      "Mejores Extensiones de Queratina (U-Tip) de Cabello Natural",
      "extensiones de queratina pelo natural",
      ["Sunny Hair Keratin U-Tip Remy", "Full Shine Pre-Bonded U-Tip", "DOORES Keratin Fusion"],
      "Guía de compra de extensiones de queratina italiana U-Tip en Amazon: duración de 3–5 meses, temperatura segura de la pinza y retirada profesional.",
    ],
    [
      "extensiones-micro-ring-micro-loop-i-tip-sin-calor",
      "product-type",
      "Mejores Extensiones de Micro-Ring y Micro-Loop (I-Tip) sin Calor",
      "extensiones micro ring pelo natural",
      ["Sunny Hair I-Tip Micro Loop", "Full Shine Nano Ring", "SEGO Micro Ring Remy"],
      "Fijación en frío sin pegamento ni queratina: comparamos los mejores kits de micro-anillas con silicona interior en Amazon para cuidar tu cabello.",
    ],
    [
      "extensiones-mechas-balayage-rubias-sin-tenir",
      "product-type",
      "Mejores Extensiones con Mechas Balayage para Iluminar sin Teñir",
      "extensiones balayage pelo natural",
      ["GOO GOO Balayage Seamless", "Sunny Hair Ombre Tape-In", "DOORES Balayage Clip-In"],
      "Consigue efecto balayage, babylights o rubio miel sin decolorar tu melena: marcas con mejores mezclas de color multidimensional en Amazon.",
    ],
    // 5 brand
    [
      "extensiones-goo-goo-hair-mejores-modelos",
      "brand",
      "Extensiones GOO GOO Hair: Comparativa de Clip, Tape-In y Halo",
      "extensiones goo goo hair",
      ["GOO GOO Seamless Clip-In", "GOO GOO Classic Clip-In", "GOO GOO Tape-In", "GOO GOO Halo"],
      "Análisis completo de la marca #1 de extensiones en Amazon: calidad de su pelo Remy, cartas de color balayage y qué sistema elegir.",
    ],
    [
      "extensiones-sunny-hair-mejores-modelos",
      "brand",
      "Extensiones Sunny Hair: Opiniones y Mejores Líneas en Amazon",
      "extensiones sunny hair opiniones",
      ["Sunny Hair Tape-In Balayage", "Sunny Hair Seamless Clip-In", "Sunny Hair Halo", "Sunny Hair U-Tip"],
      "Evaluamos el catálogo de Sunny Hair en Amazon: suavidad, grosor de puntas y comparativa directa frente a GOO GOO y Full Shine.",
    ],
    [
      "extensiones-full-shine-mejores-modelos",
      "brand",
      "Extensiones Full Shine: Análisis de Genius Weft y Tape-In",
      "extensiones full shine opiniones",
      ["Full Shine Genius Weft", "Full Shine Injection Tape-In", "Full Shine Nano Ring"],
      "Por qué Full Shine destaca en extensiones semipermanentes de peluquería en Amazon: tramas ultrafinas, cabello Remy y durabilidad real.",
    ],
    [
      "extensiones-doores-mejores-modelos-opiniones",
      "brand",
      "Extensiones DOORES: Opiniones Reales en Tape-In, Clip y Halo",
      "extensiones doores opiniones",
      ["DOORES Tape-In 20pcs", "DOORES Seamless Clip-In", "DOORES Halo Wire"],
      "Revisamos la relación calidad-precio de DOORES en Amazon España y USA: gramaje real por paquete, duración del adhesivo y tonos recomendados.",
    ],
    [
      "extensiones-sego-mejores-modelos-opiniones",
      "brand",
      "Extensiones SEGO: Análisis de Cortinas, Clips y Cabello Rizado",
      "extensiones sego opiniones",
      ["SEGO 1-Piece 5-Clip", "SEGO Sew-In Weft", "SEGO Curly Clip-In"],
      "Evaluación práctica de SEGO en Amazon: sus extensiones económicas de 1 pieza, opciones para cabello ondulado/rizado y cortinas para coser.",
    ],
    // 4 vs-comparison
    [
      "goo-goo-hair-vs-sunny-hair-extensiones",
      "vs-comparison",
      "GOO GOO Hair vs Sunny Hair: ¿Qué Extensiones Comprar en Amazon?",
      "goo goo vs sunny hair",
      ["GOO GOO Seamless Clip-In", "Sunny Hair Seamless Clip-In", "Sunny Hair Tape-In"],
      "Comparamos las dos marcas más vendidas de extensiones Remy en Amazon: grosor de puntas, calidad de clips/adhesivos, variedad de tonos y precio.",
    ],
    [
      "full-shine-vs-doores-extensiones-adhesivas",
      "vs-comparison",
      "Full Shine vs DOORES en Extensiones Adhesivas Tape-In",
      "full shine vs doores tape in",
      ["Full Shine Injection Tape-In", "DOORES Tape-In 20pcs", "WENNALIFE Tape-In"],
      "Duelo directo en extensiones adhesivas de Amazon: invisibilidad de la raíz inyectada frente al ahorro económico de DOORES.",
    ],
    [
      "extensiones-seamless-pu-vs-classic-cosidas-clip",
      "vs-comparison",
      "Extensiones de Clip Seamless PU vs Classic Cosidas: Cuál Elegir",
      "extensiones seamless vs classic clip",
      ["GOO GOO Seamless PU Clip-In", "GOO GOO Classic Double Weft", "Sunny Hair Seamless"],
      "Diferencias clave entre bandas finas de silicona PU y tramas dobles cosidas: cuál desaparece en pelo fino y cuál da más cuerpo en pelo grueso.",
    ],
    [
      "extensiones-adhesivas-tape-in-vs-halo-hilo-invisible",
      "vs-comparison",
      "Extensiones Adhesivas Tape-In vs Halo de Hilo Invisible",
      "extensiones adhesivas vs halo",
      ["Full Shine Tape-In", "Sunny Hair Halo Wire", "DOORES Tape-In"],
      "¿Prefieres llevarlas fijas 6–8 semanas o poner y quitar en 1 minuto cada mañana? Comparamos comodidad, daño a la raíz, deporte y coste anual.",
    ],
  ],

  "toppers-postizos-mujer": [
    // 2 top-ranking
    [
      "mejores-toppers-capilares-mujer-alopecia",
      "top-ranking",
      "Mejores Toppers Capilares para Mujer y Alopecia en Amazon",
      "mejores toppers capilares mujer",
      ["UniWigs Upgrade Courtney", "UniWigs Claire Silk Base", "GOO GOO Silk Base Topper", "EASIHAIR Remy Topper", "S-noilite Mini Crown"],
      "Ranking de los mejores toppers capilares femeninos en Amazon para disimular clareo en raya y coronilla con base de seda o monofilamento realista.",
    ],
    [
      "mejores-coletas-monos-flequillos-postizos-amazon",
      "top-ranking",
      "Mejores Coletas, Moños y Flequillos Postizos Realistas en Amazon",
      "mejores coletas y flequillos postizos",
      ["EASIHAIR 3D French Bangs", "S-noilite Wrap-Around Ponytail", "S-noilite Messy Bun Scrunchie", "Remeehi 360 Bangs Topper"],
      "Selección de los mejores postizos rápidos de Amazon: flequillos cortina de pelo natural, coletas envolventes y coleteros moño sin brillo artificial.",
    ],
    // 6 single-product
    [
      "uniwigs-upgrade-courtney-mono-topper-analisis",
      "single-product",
      "UniWigs Upgrade Courtney Mono Topper: Análisis y Opiniones",
      "uniwigs upgrade courtney analisis",
      ["UniWigs Upgrade Courtney Mono Topper", "UniWigs Claire Silk Base", "GOO GOO Silk Topper"],
      "Evaluación completa del topper superventas UniWigs Upgrade Courtney (7x8\"): amplitud de cobertura, base monofilamento transpirable y durabilidad.",
    ],
    [
      "uniwigs-claire-silk-base-topper-analisis",
      "single-product",
      "UniWigs Claire 5.5x5.5 Silk Base Topper: Análisis Raya Invisible",
      "uniwigs claire silk base analisis",
      ["UniWigs Claire Silk Base Topper", "UniWigs Upgrade Courtney", "EASIHAIR Remy Topper"],
      "Análisis del topper de base de seda UniWigs Claire: por qué su imitación de cuero cabelludo sin nudos visibles es la más creíble de cerca.",
    ],
    [
      "easihair-clip-in-remy-topper-flequillo-analisis",
      "single-product",
      "EASIHAIR Topper Capilar Remy con Flequillo: Análisis Completo",
      "easihair topper capilar analisis",
      ["EASIHAIR Clip-In Remy Topper", "GOO GOO Silk Base Topper", "Remeehi 360 Bangs Topper"],
      "Revisamos el topper EASIHAIR con flequillo integrado en Amazon: facilidad para principiantes sin blending complicado, peso y calidad del cabello.",
    ],
    [
      "easihair-flequillo-postizo-3d-frances-analisis",
      "single-product",
      "EASIHAIR Flequillo Postizo 3D Francés de Pelo Natural: Análisis",
      "easihair flequillo postizo 3d analisis",
      ["EASIHAIR 3D French Wispy Bangs", "Remeehi 360 Bangs", "S-noilite Clip-In Bangs"],
      "Probamos el flequillo 3D con patillas laterales de EASIHAIR: cómo cubre pequeñas entradas y cambia tu look sin tocar unas tijeras.",
    ],
    [
      "goo-goo-silk-base-human-hair-topper-analisis",
      "single-product",
      "GOO GOO Silk Base Human Hair Topper: Análisis Calidad-Precio",
      "goo goo topper cabello humano analisis",
      ["GOO GOO Silk Base Crown Topper", "UniWigs Claire Silk Base", "S-noilite Crown Topper"],
      "Análisis del topper de base de seda GOO GOO en Amazon: alternativa asequible 100% pelo humano con tonos balayage y envío rápido.",
    ],
    [
      "s-noilite-coleta-postiza-wrap-around-analisis",
      "single-product",
      "S-noilite Coleta Postiza Wrap-Around y Pinza: Análisis Real",
      "s noilite coleta postiza analisis",
      ["S-noilite Wrap-Around Ponytail", "S-noilite Claw Clip Ponytail", "Hairdo Wrap Ponytail"],
      "Evaluamos las coletas postizas de S-noilite en Amazon: sujeción con velcro envolvente vs pinza grande, peso en pelo fino y acabados.",
    ],
    // 6 product-type
    [
      "toppers-cabello-natural-base-seda-silk-base",
      "product-type",
      "Mejores Toppers de Cabello Natural con Base de Seda (Silk Base)",
      "toppers base de seda silk base",
      ["UniWigs Claire Silk Base", "GOO GOO Silk Base Topper", "Remeehi Silk Base Crown"],
      "Por qué la triple capa Silk Base oculta el 100% de los nudos: mejores toppers de seda en Amazon para una raya imposible de detectar a centímetros.",
    ],
    [
      "toppers-capilares-con-flequillo-entradas-coronilla",
      "product-type",
      "Mejores Toppers Capilares con Flequillo para Entradas y Coronilla",
      "toppers capilares con flequillo",
      ["EASIHAIR Remy Topper Bangs", "Remeehi 360 Bangs Topper", "S-noilite Air Bangs Topper"],
      "Si te preocupa disimular el borde frontal del topper, el flequillo integrado es el atajo perfecto: mejores modelos de pelo humano y fibra en Amazon.",
    ],
    [
      "mini-toppers-ligeros-ensanchamiento-raya",
      "product-type",
      "Mejores Mini Toppers Ligeros para Ensanchamiento Inicial de Raya",
      "mini topper capilar raya",
      ["S-noilite Mini Scalp Fill-In", "UniWigs Hope Small Base", "GOO GOO Mini Bangs Topper"],
      "Soluciones ultraligeras (bases de 3x5\" o 4x4\") para las primeras fases de afinamiento femenino: máximo frescor y cero peso sobre tus clips.",
    ],
    [
      "flequillos-postizos-clip-pelo-natural-cortina-recto",
      "product-type",
      "Mejores Flequillos Postizos de Clip (Cortina, Coreano y Recto)",
      "flequillos postizos pelo natural",
      ["EASIHAIR 3D French Bangs", "Remeehi Wispy Air Bangs", "GOO GOO Clip-In Bangs"],
      "Comparamos los mejores flequillos de pelo humano Remy en Amazon: cortina, wispy coreano y recto con patillas largas para integración invisible.",
    ],
    [
      "coletas-postizas-pinza-claw-clip-y-wrap-around",
      "product-type",
      "Mejores Coletas Postizas de Pinza (Claw Clip) y Cinta Envolvente",
      "coletas postizas realistas",
      ["S-noilite Wrap-Around Ponytail", "S-noilite Claw Clip Ponytail", "GOO GOO Human Hair Ponytail"],
      "Pelo humano vs fibra HD en coletas postizas de Amazon: cómo elegir entre sujeción por pinza o cinta velcro envolvente para que no se caiga.",
    ],
    [
      "coleteros-mono-postizo-messy-bun-voluminizadores",
      "product-type",
      "Mejores Coleteros Moño Postizo (Messy Bun) para Pelo Fino",
      "mono postizo coletero messy bun",
      ["S-noilite Messy Bun Scrunchie", "Remeehi Real Hair Bun", "EASIHAIR Curly Bun Piece"],
      "Cómo lograr un recogido con volumen en 20 segundos aunque tengas poca cantidad de cabello: mejores moños postizos de pelo natural y sintético.",
    ],
    // 3 brand
    [
      "toppers-uniwigs-mejores-modelos-opiniones",
      "brand",
      "Toppers UniWigs: Mejores Modelos (Courtney, Claire y Airy Elegance)",
      "toppers uniwigs opiniones",
      ["UniWigs Upgrade Courtney", "UniWigs Claire Silk Base", "UniWigs Airy Elegance", "UniWigs Hope"],
      "Guía de la marca referente en toppers femeninos: tamaños de base, diferencia entre monofilamento, seda y lace, y cómo elegir tono.",
    ],
    [
      "toppers-y-postizos-easihair-mejores-modelos",
      "brand",
      "EASIHAIR: Análisis de Toppers, Flequillos y Postizos en Amazon",
      "easihair toppers y postizos",
      ["EASIHAIR Remy Topper Bangs", "EASIHAIR 3D French Bangs", "EASIHAIR Synthetic Part Topper"],
      "Todo sobre la gama EASIHAIR disponible en Amazon: modelos con excelente relación calidad-precio para ganar volumen superior al instante.",
    ],
    [
      "postizos-s-noilite-mejores-modelos-amazon",
      "brand",
      "Postizos S-noilite: Análisis de Coletas, Moños y Mini Toppers",
      "s noilite postizos opiniones",
      ["S-noilite Wrap Ponytail", "S-noilite Messy Bun", "S-noilite Mini Crown Topper"],
      "Revisamos el catálogo superventas económico de S-noilite en Amazon: qué piezas destacan por naturalidad y dónde conviene subir a pelo Remy.",
    ],
    // 3 vs-comparison
    [
      "topper-base-seda-silk-base-vs-monofilamento",
      "vs-comparison",
      "Topper Base de Seda (Silk Base) vs Monofilamento: Cuál Elegir",
      "topper silk base vs monofilamento",
      ["UniWigs Claire Silk Base", "UniWigs Upgrade Courtney Mono", "GOO GOO Silk Topper"],
      "Comparamos el grosor, frescor y realismo de la raya entre Silk Base y Monofilamento para elegir la base perfecta según tu clima y tipo de clareo.",
    ],
    [
      "uniwigs-vs-easihair-toppers-capilares",
      "vs-comparison",
      "UniWigs vs EASIHAIR: ¿Qué Marca de Toppers Capilares Conviene?",
      "uniwigs vs easihair toppers",
      ["UniWigs Upgrade Courtney", "EASIHAIR Remy Topper", "GOO GOO Silk Topper"],
      "Enfrentamos UniWigs frente a EASIHAIR en calidad del cabello Remy, tamaños de base, comodidad de clips y presupuesto total.",
    ],
    [
      "topper-capilar-vs-peluca-completa-alopecia",
      "vs-comparison",
      "Topper Capilar vs Peluca Completa: Cuándo Elegir Cada Uno",
      "topper capilar vs peluca completa",
      ["UniWigs Upgrade Courtney", "UNice Bye-Bye Knots 7x5", "Luvme PartingMax 7x6"],
      "Guía práctica de decisión según tu fase de pérdida capilar: calor, tiempo diario de peinado, integración de color y seguridad de los clips.",
    ],
  ],

  "protesis-capilares-hombre": [
    // 2 top-ranking
    [
      "mejores-protesis-capilares-hombre-indetectables",
      "top-ranking",
      "Mejores Prótesis Capilares Indetectables para Hombre en Amazon",
      "mejores protesis capilares hombre",
      ["Eversilky 0.03mm Ultra-Thin Skin", "Eversilky 0.08mm Poly Skin", "Eversilky French Lace + PU", "Mono Fine Mesh + NPU", "Eversilky Salt & Pepper"],
      "Ranking de las mejores prótesis capilares masculinas de pelo humano en Amazon: bases Skin 0.03 mm, malla francesa transpirable y sistemas duraderos.",
    ],
    [
      "mejores-tupes-parches-frontales-entradas-hombre",
      "top-ranking",
      "Mejores Parches Frontales y Tupés para Entradas de Hombre",
      "parches frontales entradas hombre",
      ["Parches Frontales en V Skin 0.06mm", "Eversilky Frontal Hairline Patch", "Crown Vertex Mini Toupee"],
      "Soluciones parciales para cubrir entradas pronunciadas o coronilla en hombres sin rapar toda la cabeza: parches recortables en Amazon.",
    ],
    // 6 single-product
    [
      "eversilky-protesis-capilar-003mm-ultra-thin-skin-analisis",
      "single-product",
      "Eversilky 0.03mm Ultra-Thin Skin V-Loop: Análisis Real Hombre",
      "eversilky 0.03mm ultra thin skin analisis",
      ["Eversilky 0.03mm Ultra-Thin Skin V-Loop", "Eversilky 0.08mm Poly Skin", "Eversilky French Lace"],
      "Análisis de la prótesis masculina más indetectable de Amazon: membrana ultrafina 0.03 mm sin nudos, limpieza sencilla y vida útil realista.",
    ],
    [
      "eversilky-protesis-008mm-poly-skin-duradera-analisis",
      "single-product",
      "Eversilky 0.08mm Poly Skin: Análisis del Sistema Más Duradero",
      "eversilky 0.08mm poly skin analisis",
      ["Eversilky 0.08mm Poly Skin", "Eversilky 0.03mm Ultra-Thin", "Mono Fine Mesh + NPU"],
      "Evaluamos la base poliuretano de 0.08 mm de Eversilky: el equilibrio perfecto para principiantes que buscan resistencia al mantenimiento y buena línea frontal.",
    ],
    [
      "eversilky-french-lace-perimetro-pu-hombre-analisis",
      "single-product",
      "Eversilky French Lace + Perímetro PU: Análisis Transpirable",
      "eversilky french lace pu analisis",
      ["Eversilky French Lace + PU Perimeter", "Full Swiss Lace Men's System", "Eversilky 0.08mm Skin"],
      "Analizamos el sistema híbrido más versátil para hombre en climas cálidos y deporte: centro de malla francesa fresca y borde PU fácil de pegar.",
    ],
    [
      "eversilky-salt-and-pepper-canas-hombre-analisis",
      "single-product",
      "Eversilky Prótesis Masculina con Canas (Salt & Pepper): Análisis",
      "protesis capilar hombre con canas analisis",
      ["Eversilky Salt & Pepper Grey Toupee", "Eversilky 0.06mm Skin", "French Lace Grey Blend"],
      "Por qué elegir el porcentaje correcto de canas (10% a 50%) hace invisible una prótesis masculina a partir de los 40 años: análisis de Eversilky.",
    ],
    [
      "parches-frontales-v-piel-fina-entradas-analisis",
      "single-product",
      "Parches Frontales en V de Piel Fina para Entradas: Análisis",
      "parches frontales piel fina entradas",
      ["Parches Frontales V-Shape Skin PU", "Eversilky Frontal Patch", "Walker Tape No-Shine"],
      "Ponemos a prueba los parches parciales frontales de cabello humano en Amazon: cómo se recortan, fijan con cinta mate e integran con tu flequillo.",
    ],
    [
      "protesis-capilar-mono-fine-mesh-npu-analisis",
      "single-product",
      "Prótesis Capilar Mono Fine Mesh + NPU: Análisis Alta Duración",
      "protesis capilar mono fine mesh analisis",
      ["Mono Fine Mesh + NPU Perimeter", "Eversilky French Lace + PU", "Eversilky 0.08mm Poly Skin"],
      "La base más longeva para hombres que buscan 6 a 9 meses de vida útil en una sola unidad: transpiración, resistencia y límite en peinados hacia atrás.",
    ],
    // 5 product-type
    [
      "protesis-capilares-hombre-ultra-thin-skin-003-006mm",
      "product-type",
      "Mejores Prótesis Capilares Ultra-Thin Skin (0.03 a 0.06 mm)",
      "protesis capilar ultra thin skin",
      ["Eversilky 0.03mm V-Loop", "Eversilky 0.06mm Thin Skin", "Stock Ultra-Thin PU Men's Toupee"],
      "Guía de compra de sistemas capilares de piel fina V-Loop en Amazon: el acabado más invisible al tacto y a la vista para peinados con frente despejada.",
    ],
    [
      "protesis-capilares-malla-francesa-suiza-full-lace",
      "product-type",
      "Mejores Prótesis Capilares Full Lace (Malla Francesa y Suiza)",
      "protesis capilar full lace hombre",
      ["Full French Lace Men's System", "Full Swiss Lace Breathable Toupee", "Eversilky Lace Unit"],
      "Máxima transpirabilidad para verano, gimnasios y pieles con sudoración alta: mejores unidades Full Lace de pelo humano disponibles en Amazon.",
    ],
    [
      "protesis-capilares-hibridas-malla-central-perimetro-pu",
      "product-type",
      "Mejores Prótesis Capilares Híbridas (Lace Central + Borde PU)",
      "protesis capilar hibrida lace pu",
      ["Eversilky French Lace + PU Perimeter", "Mono + NPU Hybrid System", "Swiss Lace Front + Poly Back"],
      "Combina la frescura del tul en la coronilla con la limpieza rápida del poliuretano en los bordes: mejores sistemas híbridos para hombre.",
    ],
    [
      "protesis-capilares-hombre-con-canas-salt-pepper",
      "product-type",
      "Mejores Prótesis Capilares con Canas Naturales para Hombre",
      "protesis capilar hombre canas",
      ["Eversilky Salt & Pepper 20%/40%", "French Lace Grey Hair System", "Thin Skin Natural Grey"],
      "Cómo acertar con el porcentaje de canas sintéticas vs pelo humano para que tus laterales coincidan al 100% con la prótesis.",
    ],
    [
      "protesis-capilares-masculinas-rizadas-y-afro",
      "product-type",
      "Mejores Prótesis Capilares Masculinas Rizadas y Afro (10mm–30mm)",
      "protesis capilar hombre rizada afro",
      ["Eversilky Afro Curly Men's Toupee", "Thin Skin 20mm Wave System", "French Lace Afro Unit"],
      "Guía de curvaturas de rizo en sistemas capilares para hombre (de onda suave 30 mm a afro 6 mm): mejores opciones de pelo humano en Amazon.",
    ],
    // 2 brand
    [
      "protesis-capilares-eversilky-mejores-modelos",
      "brand",
      "Prótesis Capilares Eversilky: Catálogo, Bases y Opiniones Reales",
      "protesis capilares eversilky",
      ["Eversilky 0.03mm V-Loop", "Eversilky 0.08mm Poly Skin", "Eversilky French Lace + PU", "Eversilky Afro Curly"],
      "Análisis de la marca de sistemas capilares masculinos con mayor presencia en Amazon: calidades de base, densidades reales y política de tonos.",
    ],
    [
      "sistemas-capilares-lordhair-y-unidades-stock-amazon",
      "brand",
      "Sistemas Capilares Tipo Lordhair y Unidades Stock en Amazon",
      "protesis capilar lordhair amazon",
      ["Lordhair SuperSkin / Neo Referencia", "Eversilky 0.03mm Skin", "French Lace + PU Stock Units"],
      "Comparamos las populares arquitecturas stock tipo SuperSkin, Champion y Neo con las unidades inmediatas disponibles con envío Prime en Amazon.",
    ],
    // 3 vs-comparison
    [
      "protesis-capilar-skin-003mm-vs-008mm",
      "vs-comparison",
      "Prótesis Capilar Skin 0.03 mm vs 0.08 mm: Naturalidad vs Duración",
      "protesis capilar 0.03 vs 0.08 mm",
      ["Eversilky 0.03mm Ultra-Thin Skin", "Eversilky 0.08mm Poly Skin", "Eversilky 0.06mm Skin"],
      "¿Compensa cambiar de prótesis cada 6–8 semanas por un frontal invisible o estirar 4–5 meses con 0.08 mm? Calculamos el coste anual real.",
    ],
    [
      "protesis-capilar-base-skin-vs-base-lace-deporte",
      "vs-comparison",
      "Prótesis Capilar Base Skin vs Base Lace para Deporte y Calor",
      "protesis capilar skin vs lace",
      ["Eversilky 0.06mm Skin PU", "Eversilky French Lace + PU", "Full Swiss Lace Unit"],
      "Comparamos retención de sudor, limpieza del adhesivo, resistencia al agua y frescor diario entre poliuretano Skin y malla francesa/suiza.",
    ],
    [
      "protesis-capilar-completa-vs-parches-frontales-entradas",
      "vs-comparison",
      "Prótesis Capilar Completa vs Parches Frontales para Entradas",
      "protesis capilar completa vs parches entradas",
      ["Eversilky 0.06mm Full Top System", "Parches Frontales V-Shape Skin", "Walker Tape Lace Front"],
      "Cuándo basta con pequeños parches frontales en las sienes y cuándo da un resultado mucho más limpio pasar a una prótesis superior completa.",
    ],
  ],

  "pelucas-oncologicas-alopecia": [
    // 2 top-ranking
    [
      "mejores-pelucas-oncologicas-comodas-indetectables",
      "top-ranking",
      "Mejores Pelucas Oncológicas Cómodas e Indetectables para Quimioterapia",
      "mejores pelucas oncologicas",
      ["Peluca Monofilamento 100% Hand-Tied", "Gabor Comfort Cap Monofilamento", "Luvme All-Day Comfort", "UNice Air Wig", "Milano Bamboo Liner"],
      "Guía respetuosa y comparativa de pelucas ultraligeras sin costuras irritantes para quimioterapia y alopecia: monofilamento, peso pluma y confort térmico.",
    ],
    [
      "mejores-turbantes-oncologicos-gorros-bambu-quimioterapia",
      "top-ranking",
      "Mejores Turbantes Oncológicos y Gorros de Bambú para Quimioterapia",
      "mejores turbantes oncologicos bambu",
      ["Christine Headwear Lotus Bamboo", "Masumi Headwear Yanna", "Carebell Bamboo Sleep Cap", "Christine Headwear Mantra Scarf"],
      "Ranking de turbantes y gorros médicos de viscosa de bambú certificados en Amazon: suaves, sin costuras, transpirables en verano y cálidos en invierno.",
    ],
    // 4 single-product
    [
      "christine-headwear-lotus-turbante-bambu-analisis",
      "single-product",
      "Christine Headwear Lotus Turbante de Bambú: Análisis Real",
      "christine headwear lotus analisis",
      ["Christine Headwear Lotus Bamboo Turban", "Christine Headwear Mantra", "Masumi Yanna Bamboo"],
      "Análisis del turbante médico con marcado CE Christine Headwear Lotus: detalle floral que aporta volumen natural, suavidad del bambú y tallaje.",
    ],
    [
      "masumi-headwear-yanna-gorro-oncologico-analisis",
      "single-product",
      "Masumi Headwear Yanna Gorro Oncológico de Bambú: Análisis",
      "masumi headwear gorro oncologico",
      ["Masumi Headwear Yanna Bamboo", "Carebell Seamless Bamboo Cap", "Christine Headwear Boho"],
      "Evaluamos el gorro oncológico de doble capa Masumi Yanna en Amazon: ausencia total de costuras interiores, elasticidad sin presión y lavado.",
    ],
    [
      "milano-collection-bamboo-wig-cap-liner-analisis",
      "single-product",
      "Milano Collection Bamboo Wig Cap Liner: Análisis Piel Sensible",
      "milano bamboo wig cap liner analisis",
      ["Milano Collection Bamboo Wig Cap Liner", "Milano Velvet Wig Grip", "Carebell Bamboo Liner"],
      "Cómo este sotogorro de bambú protege el cuero cabelludo sensible bajo cualquier peluca evitando roces, picor y exceso de sudoración.",
    ],
    [
      "cejas-postizas-pelo-natural-alopecia-quimioterapia-analisis",
      "single-product",
      "Cejas Postizas Indetectables para Alopecia y Quimioterapia: Análisis",
      "cejas postizas pelo natural alopecia",
      ["Brows by Bossy / My Two Brows Transfers", "Cejas de Pelo Natural con Adhesivo Médico", "Plantillas de Cejas Anatómicas"],
      "Comparamos las mejores cejas postizas de transferencia temporal y pelo natural disponibles en Amazon: resistencia al agua y aplicación simétrica.",
    ],
    // 5 product-type
    [
      "pelucas-monofilamento-completo-tejidas-a-mano",
      "product-type",
      "Mejores Pelucas de Monofilamento Completo y Tejidas a Mano",
      "pelucas monofilamento tejidas a mano",
      ["Peluca 100% Hand-Tied Monofilamento", "Gabor Comfort Cap Mono", "UniWigs Medical Cap Wig"],
      "Por qué el gorro 100% tejido a mano con monofilamento es el estándar de oro en confort médico: elasticidad suave, raya multidireccional y cero costuras.",
    ],
    [
      "gorros-dormir-sin-costuras-viscosa-bambu",
      "product-type",
      "Mejores Gorros de Dormir sin Costuras de Bambú para Quimioterapia",
      "gorros dormir quimioterapia bambu",
      ["Carebell Seamless Sleep Cap", "Masumi Bamboo Night Hat", "Christine Headwear Boho Sleep"],
      "Protege tu cabeza del frío nocturno sin marcas ni roces en la piel: mejores gorros nocturnos de bambú hipoalergénico en Amazon.",
    ],
    [
      "panuelos-turbantes-oncologicos-verano-proteccion-uv",
      "product-type",
      "Mejores Pañuelos y Turbantes Oncológicos de Verano con UPF 50+",
      "turbantes oncologicos verano proteccion uv",
      ["Christine Headwear Sun Scarf UPF50+", "Masumi Light Bamboo Summer Hat", "Carebell UV Cotton Turban"],
      "Tejidos ligeros con protección solar UPF 50+ y transpiración activa para llevar con total comodidad durante los meses de calor.",
    ],
    [
      "sotogorros-hipoalergenicos-bambu-bajo-peluca",
      "product-type",
      "Mejores Sotogorros de Bambú y Algodón para Llevar Bajo la Peluca",
      "sotogorro bambu bajo peluca",
      ["Milano Bamboo Wig Liner", "Carebell Soft Bamboo Cap", "Seamless Cotton Wig Liner"],
      "La capa invisible que transforma una peluca normal en una opción tolerada por pieles sensibles: absorbe humedad y evita el roce del tul.",
    ],
    [
      "turbantes-con-pelo-incorporado-flequillo-oncologico",
      "product-type",
      "Mejores Turbantes con Pelo Incorporado y Flequillo para Alopecia",
      "turbantes con pelo incorporado",
      ["Halo Hairpiece para Turbante Remy", "Christine Headwear + Franja de Pelo", "Gorro con Pelo Integrado Termorresistente"],
      "La alternativa intermedia más fresca y rápida: diademas de pelo y flequillos diseñados para llevar bajo turbantes y gorros oncológicos.",
    ],
    // 2 brand
    [
      "turbantes-christine-headwear-mejores-modelos",
      "brand",
      "Christine Headwear: Mejores Turbantes y Pañuelos Oncológicos",
      "christine headwear turbantes",
      ["Christine Headwear Lotus", "Christine Headwear Mantra", "Christine Headwear Boho", "Christine Shanti"],
      "Conoce las líneas certificadas con marcado médico CE de Christine Headwear disponibles en Amazon: bambú Caretech, lino y opciones deportivas.",
    ],
    [
      "gorros-oncologicos-masumi-headwear-y-carebell",
      "brand",
      "Masumi Headwear y Carebell: Comparativa de Gorros Oncológicos",
      "masumi headwear carebell gorros",
      ["Masumi Headwear Yanna", "Masumi Carmen Turban", "Carebell Bamboo Sleep Cap"],
      "Analizamos dos marcas europeas líderes en textiles oncológicos sin costuras: calidad del algodón y bambú, tallas y acabados en Amazon.",
    ],
    // 2 vs-comparison
    [
      "peluca-oncologica-sintetica-medica-vs-cabello-natural",
      "vs-comparison",
      "Peluca Oncológica Sintética Médica vs Cabello Natural en Quimioterapia",
      "peluca oncologica sintetica vs natural",
      ["Peluca Sintética Monofilamento Ligera", "Peluca Cabello Humano Hand-Tied", "Christine Headwear Lotus"],
      "Comparamos peso, esfuerzo de lavado en días de fatiga, realismo y presupuesto para ayudarte a decidir sin presiones durante el tratamiento.",
    ],
    [
      "turbante-viscosa-bambu-vs-gorro-algodon-organico",
      "vs-comparison",
      "Turbante de Viscosa de Bambú vs Gorro de Algodón Orgánico",
      "turbante bambu vs algodon quimioterapia",
      ["Christine Headwear Lotus Bambú", "Masumi Bamboo Yanna", "Carebell Algodón Orgánico"],
      "Regulación térmica, absorción de sudor, suavidad en piel irritada y durabilidad tras lavados: qué tejido elegir para el día y la noche.",
    ],
  ],

  "adhesivos-fijacion-capilar": [
    // 2 top-ranking
    [
      "mejores-pegamentos-pelucas-lace-front-protesis",
      "top-ranking",
      "Mejores Pegamentos y Sprays para Pelucas Lace Front y Prótesis",
      "mejores pegamentos para pelucas",
      ["Ghost Bond Platinum", "Ghost Bond XL", "Bold Hold Extreme Creme", "Walker Tape Ultra Hold", "Ebin Wonder Lace Bond", "Got2b Glued"],
      "Ranking definitivo de adhesivos capilares en Amazon: base agua, silicona y sprays de fijación diaria según tipo de piel, humedad y duración deseada.",
    ],
    [
      "mejores-cintas-adhesivas-doble-cara-protesis-pelucas",
      "top-ranking",
      "Mejores Cintas Adhesivas Doble Cara para Prótesis y Pelucas",
      "mejores cintas adhesivas protesis capilar",
      ["Walker Tape Ultra Hold", "Walker Tape No-Shine", "Walker Tape Lace Front Blue", "Walker Tape Sensi-Tak Red", "Extenda-Bond Plus"],
      "Comparamos las cintas más seguras y mate de Walker Tape y marcas profesionales en Amazon: duración en días, facilidad de limpieza y brillo cero.",
    ],
    // 10 single-product
    [
      "ghost-bond-platinum-pegamento-capilar-analisis",
      "single-product",
      "Ghost Bond Platinum: Análisis del Pegamento Antihumedad #1",
      "ghost bond platinum analisis",
      ["Ghost Bond Platinum", "Ghost Bond XL", "Bold Hold Active"],
      "Evaluación completa de Ghost Bond Platinum (Pro Hair Labs): por qué rinde mejor en piel grasa y climas húmedos, cuántas capas aplicar y tiempo de curado.",
    ],
    [
      "ghost-bond-xl-pegamento-pelucas-analisis",
      "single-product",
      "Ghost Bond XL: Análisis, Opiniones y Cómo Aplicarlo Bien",
      "ghost bond xl analisis",
      ["Ghost Bond XL", "Ghost Bond Platinum", "Ghost Bond Supreme"],
      "Todo sobre el clásico adhesivo base agua Ghost Bond XL en Amazon: fórmula libre de látex y solventes agresivos, duración real y trucos de secado.",
    ],
    [
      "walker-tape-ultra-hold-cinta-liquido-analisis",
      "single-product",
      "Walker Tape Ultra Hold (Líquido y Cinta): Análisis Máxima Fijación",
      "walker tape ultra hold analisis",
      ["Walker Tape Ultra Hold Líquido", "Walker Tape Ultra Hold Minis", "Ghost Bond Platinum"],
      "Ponemos a prueba el adhesivo acrílico más fuerte del sector capilar: duración de 3 a 5 semanas, diferencias entre líquido y cinta y cómo retirarlo.",
    ],
    [
      "walker-tape-no-shine-cinta-mate-analisis",
      "single-product",
      "Walker Tape No-Shine Cinta Mate: Análisis para Encaje Invisible",
      "walker tape no shine analisis",
      ["Walker Tape No-Shine Contour", "Walker Tape Lace Front Blue", "Walker Tape Ultra Hold"],
      "Análisis de la cinta hipoalergénica sin brillos Walker No-Shine: ideal para frentes de malla francesa/suiza y pelucas Lace Front bajo luz intensa.",
    ],
    [
      "walker-tape-lace-front-blue-liner-analisis",
      "single-product",
      "Walker Tape Lace Front (Cinta Azul): Análisis y Opiniones",
      "walker tape lace front azul analisis",
      ["Walker Tape Lace Front Blue Liner", "Walker Tape No-Shine", "Walker Tape Sensi-Tak Red"],
      "Revisamos la cinta azul Walker Lace Front en rollo y tiras curvas: fijación de 2 a 3 semanas, acabado mate y versatilidad en bases de tul.",
    ],
    [
      "walker-tape-c-22-citrus-solvent-analisis",
      "single-product",
      "Walker Tape C-22 Citrus Solvent: Análisis del Disolvente Líder",
      "walker tape c 22 solvente analisis",
      ["Walker Tape C-22 Citrus Solvent", "Walker Tape Lace Release", "Ghost Buster Remover"],
      "El disolvente cítrico más vendido en Amazon para despegar prótesis y limpiar restos pegajosos de piel y bases PU sin irritación.",
    ],
    [
      "walker-tape-max-hold-sport-scalp-protector-analisis",
      "single-product",
      "Walker Tape Max Hold Sport Scalp Protector: Análisis para Deporte",
      "walker tape max hold sport analisis",
      ["Walker Tape Max Hold Sport", "Walker Scalp Protector Thick", "Bold Hold Skin Protect"],
      "Cómo este protector de piel crea una barrera antitranspirante que duplica la duración del pegamento y te permite entrenar sin levantar el frontal.",
    ],
    [
      "bold-hold-extreme-creme-pegamento-analisis",
      "single-product",
      "Bold Hold Extreme Creme: Análisis del Adhesivo Base Agua Premium",
      "bold hold extreme creme analisis",
      ["Bold Hold Extreme Creme", "Bold Hold Active", "Ghost Bond Platinum"],
      "Análisis de Bold Hold Extreme Creme (The Hair Diagram) en Amazon: secado cristalino resistente al agua, seguridad dermatológica y consejos de uso.",
    ],
    [
      "ebin-wonder-lace-bond-melting-spray-analisis",
      "single-product",
      "Ebin Wonder Lace Bond Spray (Negro, Rojo y Azul): Análisis Real",
      "ebin wonder lace bond spray analisis",
      ["Ebin Wonder Lace Bond Extreme Firm", "Ebin Active Red", "Got2b Glued Freeze Spray"],
      "Desciframos las diferencias entre los botes Negro, Rojo y Azul de Ebin Wonder Lace Bond en Amazon para fundir el encaje en 5 minutos sin pegamento.",
    ],
    [
      "got2b-glued-blasting-freeze-spray-pelucas-analisis",
      "single-product",
      "Got2b Glued Blasting Freeze Spray y Gel para Pelucas: Análisis",
      "got2b glued para pelucas analisis",
      ["Got2b Glued Blasting Freeze Spray", "Got2b Spiking Glue", "Ebin Wonder Lace Bond"],
      "Por qué el spray amarillo Got2b Glued es el método temporal favorito para principiantes: cómo evitar residuos blancos y cuándo pasarse a Ebin.",
    ],
    // 5 product-type
    [
      "disolventes-removedores-pegamento-capilar-encaje",
      "product-type",
      "Mejores Disolventes y Removedores de Pegamento Capilar sin Daño",
      "disolvente pegamento pelucas protesis",
      ["Walker Tape C-22", "Walker Tape Lace Release", "Ghost Buster", "Bold Hold Lace Remover"],
      "Aceites cítricos vs sprays base alcohol para retirar pelucas y prótesis sin arrancar tus baby hairs ni rasgar la delicada malla HD Lace.",
    ],
    [
      "bandas-antideslizantes-terciopelo-silicona-wig-grip",
      "product-type",
      "Mejores Bandas Antideslizantes Wig Grip (Terciopelo y Silicona)",
      "banda antideslizante peluca wig grip",
      ["Milano Collection Velvet Wig Grip", "Milano Swiss Lace Wig Grip", "Milano Silicone Non-Slip Band"],
      "Lleva cualquier peluca firme todo el día sin pegamento, clips ni dolor de cabeza: mejores Wig Grips de terciopelo, encaje y silicona en Amazon.",
    ],
    [
      "sprays-mousses-tinte-encaje-lace-tint",
      "product-type",
      "Mejores Sprays y Mousses de Tinte para Encaje (Lace Tint)",
      "tinte para encaje peluca lace tint",
      ["Ebin Tinted Lace Aerosol Spray", "Ebin Tinted Lace Mousse", "Bold Hold Lace Tint"],
      "Cómo igualar el color del tul transparente o marrón al tono exacto de tu piel sin manchar el cabello ni obstruir los poros del encaje.",
    ],
    [
      "protectores-cuero-cabelludo-antitranspirantes-scalp-protector",
      "product-type",
      "Mejores Protectores de Cuero Cabelludo (Scalp Protectors)",
      "protector cuero cabelludo protesis capilar",
      ["Walker Tape Max Hold Sport", "Walker Scalp Protector", "Pro Hair Labs No Sweat", "Bold Hold Skin Protect"],
      "La barrera imprescindible para pieles grasas, climas calurosos o piel sensible antes de aplicar cintas o pegamentos capilares.",
    ],
    [
      "cintas-recambio-extensiones-adhesivas-tape-in-tabs",
      "product-type",
      "Mejores Cintas de Recambio para Subir Extensiones Adhesivas Tape-In",
      "cintas recambio extensiones adhesivas",
      ["Walker Tape Extension Tabs", "GOO GOO Replacement Tape Tabs", "Sunny Hair Double Sided Tabs"],
      "Reutiliza tus extensiones adhesivas Remy cada 6–8 semanas con cintas de recambio hipoalergénicas y resistentes al agua disponibles en Amazon.",
    ],
    // 4 brand
    [
      "adhesivos-ghost-bond-comparativa-gama-completa",
      "brand",
      "Adhesivos Ghost Bond: Comparativa Classic, XL, Supreme y Platinum",
      "pegamento ghost bond comparativa",
      ["Ghost Bond Classic", "Ghost Bond XL", "Ghost Bond Supreme", "Ghost Bond Platinum"],
      "Guía oficial para distinguir las cuatro fórmulas de Pro Hair Labs Ghost Bond en Amazon según grasa cutánea, humedad ambiental y sensibilidad.",
    ],
    [
      "cintas-y-liquidos-walker-tape-guia-completa",
      "brand",
      "Walker Tape: Guía de Cintas, Pegamentos, C-22 y Protectores",
      "walker tape guia productos",
      ["Walker Ultra Hold", "Walker No-Shine", "Walker Lace Front", "Walker C-22", "Walker Max Hold Sport"],
      "Todo el ecosistema profesional de Walker Tape en Amazon explicado con claridad: código de colores, tiempos de fijación y compatibilidad por base.",
    ],
    [
      "adhesivos-bold-hold-linea-completa-analisis",
      "brand",
      "Línea Bold Hold (Extreme Creme, Active y Liquid Gold): Análisis",
      "bold hold pegamento pelucas",
      ["Bold Hold Extreme Creme", "Bold Hold Active", "Bold Hold Liquid Gold", "Bold Hold Skin Protect"],
      "Analizamos la marca premium The Hair Diagram Bold Hold en Amazon: diferencias entre sus fórmulas de larga duración y su gel temporal sin látex.",
    ],
    [
      "ebin-new-york-wonder-lace-bond-gama-completa",
      "brand",
      "Ebin New York Wonder Lace Bond: Sprays, Pegamentos y Lace Tint",
      "ebin wonder lace bond",
      ["Ebin Extreme Firm Spray", "Ebin Active Red Spray", "Ebin Waterproof Glue", "Ebin Tinted Lace"],
      "Repasamos todos los productos superventas de Ebin New York en Amazon para fundir encajes HD con acabado indetectable en minutos.",
    ],
    // 4 vs-comparison
    [
      "ghost-bond-xl-vs-platinum-vs-supreme",
      "vs-comparison",
      "Ghost Bond XL vs Platinum vs Supreme: ¿Cuál Elegir en Amazon?",
      "ghost bond xl vs platinum vs supreme",
      ["Ghost Bond XL", "Ghost Bond Platinum", "Ghost Bond Supreme"],
      "Tabla comparativa real entre los tres Ghost Bond más vendidos: punto de fusión térmico, resistencia al sudor, piel sensible y precio.",
    ],
    [
      "ghost-bond-platinum-vs-bold-hold-extreme-creme",
      "vs-comparison",
      "Ghost Bond Platinum vs Bold Hold Extreme Creme: Duelo Base Agua",
      "ghost bond vs bold hold",
      ["Ghost Bond Platinum", "Bold Hold Extreme Creme", "Bold Hold Active"],
      "Enfrentamos los dos reyes de los adhesivos base agua sin látex: facilidad de aplicación, duración en climas húmedos y limpieza posterior.",
    ],
    [
      "walker-tape-ultra-hold-vs-no-shine-cinta",
      "vs-comparison",
      "Walker Tape Ultra Hold vs No-Shine: ¿Qué Cinta Doble Cara Gana?",
      "walker tape ultra hold vs no shine",
      ["Walker Tape Ultra Hold Tape", "Walker Tape No-Shine", "Walker Lace Front Blue"],
      "Comparamos el poder de fijación extrema de Ultra Hold frente al acabado mate y menor residuo de No-Shine en prótesis Skin y Lace.",
    ],
    [
      "ebin-wonder-lace-bond-vs-got2b-glued-spray",
      "vs-comparison",
      "Ebin Wonder Lace Bond vs Got2b Glued: Mejor Spray para Pelucas",
      "ebin wonder lace bond vs got2b glued",
      ["Ebin Wonder Lace Bond Extreme", "Got2b Glued Freeze Spray", "Bold Hold Liquid Gold"],
      "¿Compensa pagar un poco más por Ebin frente al clásico Got2b amarillo? Comparamos residuos blancos, resistencia a la humedad y duración diaria.",
    ],
  ],

  "mantenimiento-soportes-accesorios": [
    // 2 top-ranking
    [
      "mejores-soportes-cabezas-maniqui-pelucas",
      "top-ranking",
      "Mejores Soportes, Cabezas de Lona y Trípodes para Pelucas",
      "mejores soportes y cabezas para pelucas",
      ["GEX Canvas Block Head", "GEX Adjustable Tripod Stand", "GEX Cork Styling Head", "Soporte Plegable Ventilado ABS"],
      "Ranking de cabezas de lona por talla, trípodes estables y soportes portátiles de viaje en Amazon para lavar, peinar y guardar pelucas sin deformarlas.",
    ],
    [
      "mejores-champus-acondicionadores-pelucas-amazon",
      "top-ranking",
      "Mejores Champús, Acondicionadores y Desenredantes para Pelucas",
      "mejores champus para pelucas",
      ["Jon Renau Fiber Love Shampoo", "Jon Renau HD Smooth Detangler", "Jon Renau Argan Smooth", "Awesome Synthetic Leave-In", "Silicon Mix Bambú"],
      "Guía de cosmética capilar específica en Amazon para pelucas sintéticas y cabello humano Remy: fórmulas sin sulfatos que evitan enredos y sequedad.",
    ],
    // 8 single-product
    [
      "jon-renau-fiber-love-champu-pelucas-sinteticas-analisis",
      "single-product",
      "Jon Renau Fiber Love Champú para Pelucas Sintéticas: Análisis",
      "jon renau fiber love champu analisis",
      ["Jon Renau Fiber Love Shampoo", "Jon Renau HD Smooth Detangler", "Awesome Synthetic Shampoo"],
      "Evaluamos el champú referente para fibras sintéticas y termorresistentes: limpieza suave sin sulfatos que respeta el patrón original del peinado.",
    ],
    [
      "jon-renau-hd-smooth-detangler-analisis",
      "single-product",
      "Jon Renau HD Smooth Detangler Spray: Análisis Antinudos",
      "jon renau hd smooth detangler analisis",
      ["Jon Renau HD Smooth Detangler", "Awesome Synthetic Leave-In", "Jon Renau Fiber Love"],
      "Cómo este desenredante en spray reduce drásticamente la fricción de la nuca en pelucas sintéticas largas y termorresistentes.",
    ],
    [
      "jon-renau-argan-smooth-champu-pelo-natural-analisis",
      "single-product",
      "Jon Renau Argan Smooth Luxury Shampoo (Pelo Humano): Análisis",
      "jon renau argan smooth analisis",
      ["Jon Renau Argan Smooth Shampoo", "Silicon Mix Bambú", "Jon Renau Argan Treatment Mist"],
      "Análisis del champú con aceite de argán de Jon Renau para pelucas y toppers de cabello humano Remy: hidratación sin apelmazar nudos.",
    ],
    [
      "awesome-synthetic-wig-leave-in-spray-analisis",
      "single-product",
      "Awesome Synthetic Wig Leave-In Conditioner Spray: Análisis",
      "awesome synthetic wig spray analisis",
      ["Awesome Synthetic Wig Leave-In", "Awesome Synthetic Shampoo", "Jon Renau HD Detangler"],
      "Alternativa económica muy valorada en Amazon para suavizar pelucas sintéticas resecas, eliminar estática y facilitar el cepillado diario.",
    ],
    [
      "silicon-mix-bambu-tratamiento-pelucas-extensiones-analisis",
      "single-product",
      "Silicon Mix Bambú para Pelucas y Extensiones de Pelo Natural: Análisis",
      "silicon mix bambu para pelucas y extensiones",
      ["Silicon Mix Bambú Nutritive Treatment", "Jon Renau Argan Smooth", "Cepillo Loop Brush"],
      "Por qué los estilistas confían en Silicon Mix Bambú para revivir puntas ásperas de pelucas y extensiones Remy (y la regla de oro de no tocar raíces).",
    ],
    [
      "gex-canvas-block-head-profesional-analisis",
      "single-product",
      "GEX Canvas Block Head (21\", 22\" y 23\"): Análisis Cabeza de Lona",
      "gex canvas block head analisis",
      ["GEX Canvas Block Mannequin Head", "GEX Cork Filled Head", "Dritz T-Pins Acero"],
      "Análisis de la cabeza de lona profesional GEX en Amazon: relleno de corcho firme para clavar alfileres T-Pins, tabla de tallas y soporte de mesa.",
    ],
    [
      "gex-tripode-ajustable-maniqui-pelucas-analisis",
      "single-product",
      "GEX Trípode Ajustable para Cabeza de Pelucas: Análisis Estable",
      "gex tripode pelucas analisis",
      ["GEX Heavy-Duty Wig Tripod Stand", "GEX Canvas Block Head", "Soporte Plegable ABS"],
      "Ponemos a prueba el trípode metálico telescópico de GEX: estabilidad al cepillar y planchar a altura de pie, cabezal giratorio y bolsa de transporte.",
    ],
    [
      "peine-electrico-caliente-hot-comb-pelucas-analisis",
      "single-product",
      "Peine Eléctrico Caliente (Hot Comb) para Pelucas: Análisis Real",
      "peine electrico caliente hot comb pelucas",
      ["Kiss Red Pro Press Hot Comb", "Andis Ceramic Hot Comb", "Samnyte Hair Wax Stick"],
      "La herramienta clave para aplanar la raya y eliminar el abultamiento superior en pelucas de cabello humano: temperaturas seguras y modelos top.",
    ],
    // 6 product-type
    [
      "cabezas-lona-canvas-block-medidas-reales",
      "product-type",
      "Mejores Cabezas de Lona (Canvas Block) por Talla para Pelucas",
      "cabeza de lona para pelucas",
      ["GEX Canvas Block 21-23\"", "GEX Cork Styling Head", "Cabeza de Corcho Profesional"],
      "Guía para comprar una cabeza de lona que no dé de sí tu gorro: relleno de corcho vs poliuretano y cómo elegir tu talla exacta en pulgadas.",
    ],
    [
      "soportes-plegables-viaje-secado-pelucas",
      "product-type",
      "Mejores Soportes Plegables de Viaje y Secado al Aire para Pelucas",
      "soporte plegable para pelucas",
      ["Pack 2-4 Soportes Plegables ABS", "Soporte Colgante con Gancho", "Bolsa Satén con Percha"],
      "Ligeros, ventilados y baratos: los mejores soportes desmontables en Amazon para secar al aire tus pelucas y llevarlas en la maleta sin aplastarlas.",
    ],
    [
      "cepillos-bucle-loop-brush-peines-puas-anchas",
      "product-type",
      "Mejores Cepillos de Bucle (Loop Brush) y Peines para Pelucas",
      "cepillo para pelucas loop brush",
      ["Cepillo de Bucle Loop Brush", "Jon Renau Wide Tooth Comb", "Milano Soft Paddle Brush"],
      "Evita arrancar nudos del monofilamento o enganchar las cintas de tus extensiones: comparativa de cepillos de bucle, púas anchas y cerdas suaves.",
    ],
    [
      "peines-electricos-hot-comb-aplanar-raices",
      "product-type",
      "Mejores Peines Eléctricos Hot Comb para Aplanar Raíces y Encaje",
      "mejores hot comb pelucas",
      ["Kiss Red Pro Ceramic Hot Comb", "Andis Electric Pressing Comb", "Hot Comb Pantalla Digital"],
      "Comparamos los peines térmicos cerámicos y de titanio mejor valorados en Amazon con control de temperatura para no dañar el encaje suizo.",
    ],
    [
      "barras-cera-wax-stick-bandas-melting-band",
      "product-type",
      "Mejores Barras de Cera (Wax Stick) y Bandas Melting Band",
      "wax stick y melting band pelucas",
      ["Samnyte Hair Wax Stick", "Bed Head TIGI Wax Stick", "Elastic Lace Melting Bands Velcro"],
      "El combo profesional para domar pelitos rebeldes y fundir el borde del encaje a la piel sin dejar grasa pesada: mejores opciones en Amazon.",
    ],
    [
      "kits-alfileres-t-pins-agujas-curvas-clips-wig-caps",
      "product-type",
      "Mejores Kits de T-Pins, Agujas Curvas, Clips y Gorros Wig Caps HD",
      "accesorios costura pelucas wig caps",
      ["Dritz T-Pins Acero", "Kit Agujas Curvas C-Needle + Hilo Nylon", "Clips Repuesto Silicona", "HD Nylon Stocking Wig Caps"],
      "Todos los pequeños accesorios imprescindibles en Amazon para coser bandas elásticas, cambiar clips gastados y preparar tu melena bajo el gorro.",
    ],
    // 2 brand
    [
      "linea-cuidado-capilar-jon-renau-amazon",
      "brand",
      "Cuidado Capilar Jon Renau: Champús, Sprays y Peines en Amazon",
      "jon renau cuidado pelucas",
      ["Jon Renau Fiber Love", "Jon Renau HD Smooth Detangler", "Jon Renau Argan Smooth", "Jon Renau Piece Out Creme"],
      "Repasamos toda la gama cosmética de Jon Renau disponible en Amazon: qué bote corresponde a fibra sintética, fibra HD y cabello humano.",
    ],
    [
      "cabezas-y-tripodes-gex-pelucas-amazon",
      "brand",
      "Cabezas de Lona y Trípodes GEX: Análisis de Modelos en Amazon",
      "gex cabeza maniqui pelucas",
      ["GEX Canvas Block Head", "GEX Cork Filled Block", "GEX Heavy-Duty Tripod Stand"],
      "Por qué GEX domina la categoría de herramientas de estilismo para pelucas en Amazon: precisión de medidas, materiales y accesorios incluidos.",
    ],
    // 5 vs-comparison
    [
      "cabeza-lona-canvas-block-vs-corcho-espuma-vs-soporte-plegable",
      "vs-comparison",
      "Cabeza de Lona vs Espuma Poliestireno vs Soporte Plegable",
      "cabeza lona vs espuma vs soporte peluca",
      ["GEX Canvas Block Head", "Cabeza Espuma Poliestireno", "Soporte Plegable ABS"],
      "Comparamos estabilidad para estilizar con calor, ventilación de secado, resistencia a alfileres y precio de los tres soportes de pelucas más comunes.",
    ],
    [
      "jon-renau-fiber-love-vs-awesome-synthetic-wig-care",
      "vs-comparison",
      "Jon Renau Fiber Love vs Awesome Synthetic Care: Comparativa",
      "jon renau fiber love vs awesome wig care",
      ["Jon Renau Fiber Love Shampoo", "Awesome Synthetic Leave-In", "Jon Renau HD Detangler"],
      "¿Compensa pagar el precio premium de Jon Renau o rinde igual Awesome en pelucas sintéticas de uso diario? Analizamos ingredientes y resultados.",
    ],
    [
      "gorro-malla-nylon-hd-stocking-cap-vs-mesh-dome-cap",
      "vs-comparison",
      "Gorro Malla Nylon HD (Stocking Cap) vs Rejilla (Mesh Dome Cap)",
      "wig cap nylon hd vs malla rejilla",
      ["HD Nylon Stocking Wig Caps", "Breathable Mesh Dome Cap", "Milano Bamboo Liner"],
      "Cuál aplana mejor el pelo largo, cuál transpira más en verano y cuál es imprescindible para realizar la técnica Bald Cap sin arrugas.",
    ],
    [
      "cepillo-bucle-loop-brush-vs-peine-puas-anchas-pelucas",
      "vs-comparison",
      "Cepillo de Bucle (Loop Brush) vs Peine de Púas Anchas en Pelucas",
      "loop brush vs peine puas anchas",
      ["Cepillo de Bucle Loop Brush", "Jon Renau Wide Tooth Comb", "Milano Soft Paddle Brush"],
      "Qué herramienta desenreda mejor en seco, cuál debes usar únicamente en cabello rizado o húmedo y por qué un cepillo normal rompe los nudos.",
    ],
    [
      "samnyte-hair-wax-stick-vs-tigi-bed-head-wax-stick",
      "vs-comparison",
      "Samnyte Hair Wax Stick vs TIGI Bed Head Wax Stick para Pelucas",
      "samnyte wax stick vs tigi bed head",
      ["Samnyte Hair Wax Stick", "Bed Head TIGI Wax Stick", "Kiss Red Hot Comb"],
      "Enfrentamos las dos barras de cera más usadas con Hot Comb para aplanar la raya de pelucas Lace Front: acabado mate, residuo y olor.",
    ],
  ],
};

// Format: [slug, title, primaryKeyword, amazonBrandsModels, metaDescription]
const INFO_DATA = {
  "pelucas-cabello-natural": [
    [
      "como-medir-la-cabeza-para-una-peluca-paso-a-paso",
      "Cómo Medir la Cabeza para una Peluca Paso a Paso (6 Medidas)",
      "como medir la cabeza para una peluca",
      ["Cinta métrica flexible", "UNice Bye-Bye Knots 7x5", "Milano Velvet Wig Grip"],
      "Aprende a tomar las 6 medidas exactas de tu cabeza en centímetros y pulgadas para acertar con tu talla de peluca a la primera sin devoluciones.",
    ],
    [
      "tabla-tallas-pelucas-petite-average-large-cm-pulgadas",
      "Tabla de Tallas de Pelucas: Petite, Average y Large en cm y Pulgadas",
      "tabla de tallas de pelucas",
      ["UNice Glueless Cap", "Luvme All-Day Comfort", "GEX Canvas Block Head"],
      "Guía de equivalencias entre centímetros y pulgadas para tallas Petite, Estándar y Large, y cómo actuar si estás justo entre dos medidas.",
    ],
    [
      "que-peluca-elegir-segun-la-forma-de-tu-rostro",
      "Qué Peluca y Corte Elegir Según la Forma de tu Rostro (Visagismo)",
      "peluca segun forma del rostro",
      ["Luvme Layered Bob", "UNice Body Wave 13x4", "Haircube Pixie Cut"],
      "Guía completa de visagismo para rostros ovalados, redondos, cuadrados, alargados y corazón: largos, capas, rayas y flequillos que más favorecen.",
    ],
    [
      "que-densidad-de-peluca-elegir-130-150-180-200",
      "Qué Densidad de Peluca Elegir (130%, 150%, 180% o 200%) sin Artificio",
      "que densidad de peluca elegir",
      ["UNice 150% Density Glueless", "Luvme 180% Body Wave", "Gabor 120% Comfort"],
      "Descubre qué porcentaje de densidad se ve más natural según tu edad, grosor facial y longitud de melena para evitar el efecto casco.",
    ],
    [
      "diferencias-peluca-cabello-natural-mezcla-y-sintetica",
      "Diferencias Reales entre Peluca de Cabello Natural, Mezcla y Sintética",
      "diferencias peluca cabello natural y sintetica",
      ["UNice Bye-Bye Knots Remy", "Outre Melted Hairline HD", "Jon Renau Fiber Love"],
      "Comparativa honesta de tacto, brillo, calor, mantenimiento, duración y presupuesto anual entre pelo humano, blend y fibra sintética moderna.",
    ],
    [
      "cabello-remy-vs-virgen-vs-no-remy-pelucas-extensiones",
      "Cabello Remy vs Cabello Virgen vs No-Remy: Qué Significa Realmente",
      "que es cabello remy vs virgen",
      ["UNice Virgin Remy Wig", "GOO GOO 100% Remy Extensions", "Nadula Virgin Human Hair"],
      "Aprende a descifrar las etiquetas de Amazon para saber por qué la alineación de cutículas evita enredos irreversibles tras el primer lavado.",
    ],
    [
      "como-elegir-color-peluca-subtono-piel-codigos-universales",
      "Cómo Elegir el Color de Peluca Según tu Piel y Códigos (1B, 4, 27, 613)",
      "codigos de color pelucas 1b 4 27 613",
      ["UNice Highlight Balayage", "Alipearl 613 Blonde", "GOO GOO Color Ring"],
      "Diccionario visual de códigos universales de color capilar y guía para combinar subtonos fríos, cálidos y neutros sin apagar tu rostro.",
    ],
    [
      "diferencias-hd-lace-transparent-lace-swiss-lace",
      "HD Lace vs Transparent Lace vs Swiss Lace: Qué Encaje Es Más Invisible",
      "diferencias hd lace transparent y swiss lace",
      ["UNice HD Lace 7x5", "Nadula Transparent Lace 13x4", "Ebin Tinted Lace Spray"],
      "Comparamos grosor, transparencia, durabilidad y facilidad de fundido de cada tipo de encaje según tu fototipo de piel.",
    ],
    [
      "diferencias-pelucas-13x4-13x6-360-full-lace-closure",
      "Pelucas 13x4, 13x6, 360, Full Lace y Closure 5x5: Guía de Construcciones",
      "diferencias pelucas 13x4 13x6 y closure",
      ["UNice 13x4 Frontal", "Luvme 7x6 Closure", "West Kiss 13x6 HD"],
      "Entiende qué zona de la cabeza cubre el encaje en cada formato, qué peinados permite (coletas altas, trenzas, rayas) y cuál conviene a principiantes.",
    ],
    [
      "test-del-mechon-saber-si-peluca-es-100-pelo-humano",
      "Cómo Hacer el Test del Mechón para Saber si una Peluca Es 100% Pelo Humano",
      "como saber si una peluca es de pelo natural",
      ["UNice 100% Virgin Human Hair", "Nadula Remy Wig", "GOO GOO Remy Extensions"],
      "Comprobación segura en casa con 3 hebras sueltas (olor, ceniza y comportamiento térmico) para detectar fibras sintéticas mezcladas en compras online.",
    ],
    [
      "como-blanquear-nudos-peluca-lace-front-sin-quemar",
      "Cómo Blanquear los Nudos (Bleaching Knots) de una Peluca sin Teñir Raíces",
      "como blanquear nudos de una peluca",
      ["GEX Canvas Block Head", "Champú Matizador Violeta", "UNice Bye-Bye Knots"],
      "Proporción exacta de polvo decolorante y agua oxigenada en crema espesa, tiempos controlados y matizado violeta para eliminar el efecto puntos negros.",
    ],
    [
      "como-entresacar-linea-frontal-pre-plucking-baby-hairs",
      "Cómo Entresacar la Línea Frontal (Pre-Plucking) y Crear Baby Hairs",
      "como entresacar linea frontal peluca",
      ["Pinzas de precisión inclinadas", "GEX Canvas Block Head", "Samnyte Wax Stick"],
      "Técnica paso a paso con pinzas sobre cabeza de lona para suavizar bordes demasiado densos y lograr un nacimiento capilar creíble.",
    ],
    [
      "como-recortar-encaje-sobrante-peluca-zigzag",
      "Cómo Recortar el Encaje Sobrante de una Peluca en Zigzag sin Notarse",
      "como cortar el encaje de una peluca",
      ["Tijeras de corte en zigzag / cejas", "Ebin Wonder Lace Bond", "UNice 13x4 Frontal"],
      "Por qué nunca debes cortar el tul en línea recta y cómo hacer un recorte irregular milimétrico que se pierda por completo en tu frente.",
    ],
    [
      "metodo-bald-cap-gorro-efecto-calva-paso-a-paso",
      "Método Bald Cap (Gorro Efecto Calva) Paso a Paso para Fundir el Encaje",
      "metodo bald cap peluca paso a paso",
      ["HD Nylon Stocking Wig Caps", "Got2b Glued Freeze Spray", "Ebin Tinted Lace"],
      "Tutorial detallado para crear una base lisa color piel bajo tu peluca Lace Front protegiendo tus bordes y logrando una raya realista.",
    ],
    [
      "como-aplanar-pelo-propio-largo-grueso-debajo-peluca",
      "Cómo Aplanar el Cabello Propio Largo y Grueso Debajo de una Peluca",
      "como esconder pelo largo debajo de una peluca",
      ["Breathable Mesh Dome Cap", "Milano Velvet Wig Grip", "Horquillas planas"],
      "Trenzas pegadas (cornrows), coleta baja envuelta y técnica de dos mechones cruzados para que tu peluca quede plana sin bultos en la nuca.",
    ],
    [
      "como-tenir-matizar-peluca-rubia-613-pelo-humano",
      "Cómo Teñir y Matizar una Peluca Rubia 613 sin Manchar el Encaje",
      "como tenir una peluca rubia 613",
      ["Alipearl 613 Blonde Wig", "Got2b Gel Protector de Encaje", "Silicon Mix Bambú"],
      "Método de inmersión en agua caliente (watercolor) vs brocha y truco protector para evitar que el tinte manche los nudos del encaje frontal.",
    ],
    [
      "como-ajustar-peluca-queda-grande-o-pequena",
      "Cómo Ajustar una Peluca que Queda Grande o Pequeña en Casa",
      "como ajustar una peluca grande o pequena",
      ["Banda elástica regulable (Piano Strap)", "Kit Agujas Curvas C-Needle", "Milano Velvet Wig Grip"],
      "Soluciones prácticas sin estropear el gorro: coser una banda elástica interior, pinzas discretas en la nuca o liberar tensión en las sienes.",
    ],
    [
      "como-dormir-hacer-ejercicio-nadar-con-peluca",
      "Dormir, Hacer Ejercicio o Nadar con Peluca: Cuándo Sí y Cuándo Evitarlo",
      "se puede dormir o nadar con peluca",
      ["Funda de almohada de satén", "Walker Max Hold Sport", "Luvme Headband Wig"],
      "Guía honesta sobre fricción nocturna, sudor en el gimnasio, cloro y sal marina para no acortar a la mitad la vida útil de tu peluca.",
    ],
  ],

  "pelucas-sinteticas-moda": [
    [
      "como-quitar-brillo-plastico-peluca-sintetica",
      "Cómo Quitar el Brillo Plástico de una Peluca Sintética Nueva",
      "como quitar brillo a una peluca sintetica",
      ["Champú en seco mate", "Outre Melted Hairline", "Jon Renau Fiber Love"],
      "Los 3 métodos más efectivos (champú en seco, baño diluido de vinagre de manzana y polvos translúcidos) sin apelmazar ni ensuciar la fibra.",
    ],
    [
      "como-lavar-peluca-sintetica-agua-fria-paso-a-paso",
      "Cómo Lavar una Peluca Sintética Paso a Paso sin Perder su Forma",
      "como lavar una peluca sintetica",
      ["Jon Renau Fiber Love Shampoo", "Soporte plegable ventilado", "Peine de púas anchas"],
      "Protocolo completo de lavado por inmersión en agua fría, secado en toalla a toques y por qué el agua caliente derrite el peinado original.",
    ],
    [
      "como-desenredar-revivir-peluca-sintetica-estropeada-nuca",
      "Cómo Desenredar y Revivir una Peluca Sintética Estropeada en la Nuca",
      "como revivir una peluca sintetica estropeada",
      ["Jon Renau HD Smooth Detangler", "Vaporizador portátil (Steamer)", "GEX Canvas Block Head"],
      "Rescata fibras apelmazadas por la fricción del cuello con vapor controlado, desenredante específico y despunte limpio paso a paso.",
    ],
    [
      "como-usar-vaporizador-steamer-alisar-rizar-pelucas-sinteticas",
      "Cómo Usar un Vaporizador (Steamer) para Alisar o Rizar Pelucas Sintéticas",
      "como usar vaporizador en peluca sintetica",
      ["Vaporizador de ropa portátil", "GEX Canvas Block Head", "Rulos flexibles espuma"],
      "El secreto de los estilistas: el vapor remodela fibras sintéticas sin contacto metálico directo, eliminando frizz y fijando ondas duraderas.",
    ],
    [
      "temperatura-maxima-planchar-peluca-sintetica-termorresistente",
      "A Qué Temperatura Planchar una Peluca Sintética Termorresistente sin Quemarla",
      "temperatura planchar peluca sintetica",
      ["Haircube 13x6 Termorresistente", "Plancha con pantalla digital", "Jon Renau HD Detangler"],
      "Tabla de temperaturas seguras (110°C–150°C), prueba obligatoria en mechón oculto de la nuca y por qué debes sujetar el rizo hasta que enfríe.",
    ],
    [
      "como-tenir-peluca-sintetica-tinta-acrilica-rit-dyemore",
      "Por Qué No Funciona el Tinte Normal en Fibra Sintética y Cómo Teñirla",
      "como tenir una peluca sintetica",
      ["Tinte sintético Rit DyeMore", "MapofBeauty Cosplay Blanca", "Soporte secado pelucas"],
      "Guía técnica para teñir fibras Kanekalon o poliéster con pigmentos para sintéticos o alcohol + tinta acrílica, logrando raíces sombreadas.",
    ],
    [
      "como-reducir-volumen-excesivo-efecto-casco-peluca-sintetica",
      "Cómo Reducir el Volumen Excesivo o Efecto Casco en una Peluca Sintética",
      "como quitar volumen a una peluca sintetica",
      ["Tijeras de entresacar", "Vaporizador portátil", "Samnyte Hair Wax Stick"],
      "Trucos seguros de entresacado interno, vapor en raíces y aplanado de la coronilla para transformar una peluca económica en una melena natural.",
    ],
    [
      "como-evitar-friccion-nuca-abrigos-bufandas-peluca",
      "Cómo Evitar que tu Peluca Sintética se Enrede en la Nuca en Invierno",
      "evitar enredos nuca peluca sintetica",
      ["Jon Renau HD Smooth Detangler", "Awesome Leave-In Spray", "Pañuelo de seda cuello"],
      "Por qué la lana y el poliéster de los abrigos destruyen las puntas sintéticas y cómo blindar la zona de la nuca en 2 minutos cada mañana.",
    ],
    [
      "como-estilizar-fijar-picos-pelucas-cosplay-sin-residuos",
      "Cómo Estilizar y Fijar Peinados de Cosplay en Pelucas sin Residuos",
      "como peinar y fijar peluca cosplay",
      ["MapofBeauty Cosplay Wig", "Got2b Glued Freeze Spray", "GEX Canvas Block Head"],
      "Técnicas de cardado interno, secador frío/caliente y fijación por capas con Got2b para levantar picos firmes sin dejar escamas blancas.",
    ],
    [
      "como-disimular-peluca-sintetica-sin-encaje-hard-front",
      "Cómo Disimular una Peluca Sintética sin Encaje (Hard Front) y que Parezca Real",
      "como disimular peluca sin encaje",
      ["AISI HAIR Bob Flequillo", "Diademas anchas de tela", "Corrector líquido tono piel"],
      "Trucos infalibles con flequillo, raya redefinida, mechones laterales y pañuelos para lucir pelucas económicas sin encaje con total confianza.",
    ],
    [
      "cuanto-dura-realmente-peluca-sintetica-vs-pelo-humano",
      "Cuánto Dura una Peluca Sintética Frente a una de Cabello Natural",
      "cuanto dura una peluca sintetica",
      ["Outre Melted Hairline", "UNice Bye-Bye Knots Remy", "Jon Renau Fiber Love"],
      "Vida útil realista en meses según frecuencia de uso (diario vs ocasional), longitud de melena y rutina de lavado para calcular tu coste por uso.",
    ],
    [
      "como-eliminar-electricidad-estatica-frizz-pelucas-sinteticas",
      "Cómo Eliminar la Electricidad Estática y el Frizz en Pelucas Sintéticas",
      "quitar electricidad estatica peluca sintetica",
      ["Awesome Synthetic Leave-In Spray", "Cepillo Loop Brush", "Peine de carbono antiestático"],
      "Causas de la carga estática en climas secos y soluciones rápidas que dejan las fibras disciplinadas sin engrasar ni atraer polvo.",
    ],
    [
      "como-cortar-puntas-quemadas-asperas-fibra-sintetica",
      "Cómo Cortar las Puntas Ásperas de una Peluca Sintética en Casa",
      "cortar puntas asperas peluca sintetica",
      ["Tijeras de peluquería afiladas", "Vaporizador portátil", "GEX Tripod Stand"],
      "Aprende la técnica de corte vertical (point cutting) sobre maniquí para sanear 1–2 cm de puntas resecas y alargar varios meses tu peluca.",
    ],
    [
      "como-hacer-raya-realista-corrector-peluca-economica",
      "Cómo Hacer una Raya Realista con Corrector en una Peluca Económica",
      "hacer raya realista en peluca",
      ["Pincel fino biselado", "Haircube Daily Wig", "Samnyte Wax Stick"],
      "Cómo abrir visualmente una raya estrecha con pinzas suaves, polvo compacto o corrector líquido del tono exacto de tu cuero cabelludo.",
    ],
    [
      "como-convertir-peluca-larga-sintetica-en-corte-bob",
      "Cómo Transformar una Peluca Sintética Larga Estropeada en un Corte Bob",
      "cortar peluca larga a bob",
      ["GEX Canvas Block Head", "Tijeras profesionales + entresacar", "Vaporizador portátil"],
      "Cuando las puntas largas ya no tienen arreglo, conviértela en un corte Bob fresco y moderno siguiendo esta guía de secciones simétricas.",
    ],
  ],

  "extensiones-cabello": [
    [
      "cuantos-gramos-extensiones-necesitas-segun-tu-pelo",
      "Cuántos Gramos y Paquetes de Extensiones Necesitas (Tabla 50g a 220g)",
      "cuantos gramos de extensiones necesito",
      ["GOO GOO Seamless 120g", "DOORES Tape-In 20pcs", "Sunny Hair Clip-In"],
      "Tabla exacta de gramaje según grosor de tu pelo, longitud actual y tipo de corte para evitar puntas pobres o exceso de peso en la raíz.",
    ],
    [
      "como-colocar-extensiones-clip-paso-a-paso-invisibles",
      "Cómo Colocar Extensiones de Clip Paso a Paso para que No se Vean",
      "como poner extensiones de clip",
      ["GOO GOO Seamless PU Clip-In", "Peine de púa metálica", "Pinzas pico de pato"],
      "Mapa de colocación capa por capa respetando la zona de seguridad superior y el cardado suave en raíz para fijación firme todo el día.",
    ],
    [
      "como-camuflar-extensiones-largas-pelo-corto-bob",
      "Cómo Camuflar Extensiones Largas si Tienes el Pelo Corto o Corte Bob",
      "poner extensiones en pelo corto bob",
      ["GOO GOO Double Weft 160g", "Horquillas invisibles", "Tenacilla de ondas anchas"],
      "El truco de la trenza oculta en la nuca, el clip invertido y las ondas integradas para borrar por completo el corte recto de tu melena.",
    ],
    [
      "como-poner-extensiones-adhesivas-tape-in-sandwich",
      "Cómo Poner Extensiones Adhesivas (Tape-In) en Sándwich sin Errores",
      "como poner extensiones adhesivas tape in",
      ["Full Shine Injection Tape-In", "DOORES Tape-In 20pcs", "Peine separador metálico"],
      "Grosor exacto del mechón propio, distancia obligatoria de 0,5 cm respecto al cuero cabelludo y regla de 48 horas antes del primer lavado.",
    ],
    [
      "cada-cuanto-subir-extensiones-adhesivas-microring-queratina",
      "Cada Cuánto Subir Extensiones Adhesivas, Micro-Ring y Queratina",
      "cada cuanto subir extensiones de pelo",
      ["Walker Tape Extension Tabs", "Full Shine Nano Ring", "Sunny Hair U-Tip"],
      "Calendario real de mantenimiento (6 a 12 semanas) y señales de alerta de que tus uniones han bajado demasiado y pueden enredar la raíz.",
    ],
    [
      "como-retirar-extensiones-adhesivas-en-casa-sin-dano",
      "Cómo Retirar Extensiones Adhesivas en Casa sin Arrancar tu Cabello",
      "como quitar extensiones adhesivas en casa",
      ["Walker Tape C-22 Citrus Solvent", "Alcohol isopropílico cosmético", "Peine de púas finas"],
      "Paso a paso seguro para disolver la cola médica de las bandas Tape-In sin tirones ni rotura y limpiar cualquier resto pegajoso del cabello.",
    ],
    [
      "como-limpiar-cambiar-cintas-extensiones-adhesivas-reutilizar",
      "Cómo Limpiar y Cambiar las Cintas de Extensiones Adhesivas (Reutilizar)",
      "como cambiar adhesivo extensiones tape in",
      ["Walker Tape Replacement Tabs", "Walker Tape C-22", "Full Shine Tape-In"],
      "Ahorra cientos de euros reutilizando tus cortinas Remy hasta 3 o 4 veces: limpieza del polímero viejo, secado total y pegado de la nueva tira.",
    ],
    [
      "como-ajustar-hilo-extensiones-halo-flip-in-cabeza",
      "Cómo Ajustar el Hilo de Extensiones Halo (Flip-In) a tu Cráneo",
      "como ajustar extensiones halo hilo invisible",
      ["Sunny Hair Halo Wire", "GOO GOO Halo Extensions", "Peine de cola"],
      "Cómo tensar el hilo transparente con los ganchos interiores para que no se suba hacia atrás ni apriete la frente al mover la cabeza.",
    ],
    [
      "como-lavar-secar-cepillar-extensiones-cabello-natural",
      "Cómo Lavar, Secar y Cepillar Extensiones de Cabello Natural (Fijas y Clip)",
      "como lavar extensiones de cabello natural",
      ["Champú sin sulfatos", "Silicon Mix Bambú", "Cepillo Loop Brush"],
      "Rutina diferenciada para lavar extensiones puestas sin crear nudos en raíz frente a extensiones de quita y pon en el lavabo.",
    ],
    [
      "como-dormir-con-extensiones-fijas-evitar-nudos",
      "Cómo Dormir con Extensiones Fijas para Evitar Nudos y Tracción",
      "como dormir con extensiones fijas",
      ["Funda de almohada de satén", "Coletero espiral suave", "Cepillo Loop Brush"],
      "Nunca te acuestes con las raíces húmedas: aprende las 2 trenzas sueltas que mantienen intactas tus Tape-In, micro-ring o queratina.",
    ],
    [
      "extensiones-verano-piscina-mar-protector-solar-naranja",
      "Extensiones en Verano: Cloro, Mar y Por Qué el Protector Solar las Tiñe de Naranja",
      "extensiones rubias naranjas protector solar",
      ["Protector solar mineral sin avobenzona", "Champú quelante suave", "GOO GOO Balayage"],
      "Descubre la reacción química de la avobenzona con el cabello procesado rubio y cómo proteger tus extensiones en playa y piscina.",
    ],
    [
      "ingredientes-champu-hacen-resbalar-extensiones-adhesivas",
      "Qué Ingredientes de Champú Hacen Resbalar Extensiones Adhesivas y Queratina",
      "que champu usar con extensiones adhesivas",
      ["Champú sin sulfatos ni aceites en raíz", "Full Shine Tape-In", "DOORES Tape-In"],
      "Lista de aceites, siliconas pesadas, alcoholes y sulfatos que disuelven el adhesivo Tape-In o reblandecen la queratina antes de tiempo.",
    ],
    [
      "como-hacerse-coleta-alta-con-extensiones-clip-o-adhesivas",
      "Cómo Hacerse una Coleta Alta con Extensiones sin que Asomen las Uniones",
      "coleta alta con extensiones clip adhesivas",
      ["GOO GOO Seamless Clip-In", "S-noilite Wrap Ponytail", "Cepillo pulidor suave"],
      "Técnica del clip boca abajo en la nuca y dirección de peinado en Tape-In para recoger el cabello sin tensar las raíces ni delatar bandas.",
    ],
    [
      "diferencias-extensiones-cosidas-microring-queratina-adhesivas-clip",
      "Extensiones Cosidas vs Micro-Ring vs Queratina vs Adhesivas vs Clip",
      "tipos de extensiones de cabello diferencias",
      ["GOO GOO Clip-In", "Full Shine Tape-In", "Sunny Hair U-Tip", "Full Shine Genius Weft"],
      "Matriz comparativa completa de los 5 sistemas principales: daño potencial, duración, precio de mantenimiento y tipo de cabello ideal.",
    ],
    [
      "alopecia-por-traccion-extensiones-senales-prevencion",
      "Alopecia por Tracción por Extensiones: Señales Tempranas y Prevención",
      "alopecia por traccion por extensiones",
      ["Sunny Hair Halo sin tracción", "GOO GOO Seamless ligeras", "Cepillo Loop Brush"],
      "Cómo identificar tirantez peligrosa, granitos en el folículo o afinamiento lateral a tiempo y qué sistemas elegir para descansar tus raíces.",
    ],
    [
      "como-guardar-transportar-extensiones-clip-sin-enredos",
      "Cómo Guardar y Transportar Extensiones de Clip para que Duren Años",
      "como guardar extensiones de clip",
      ["Bolsa de satén con percha para extensiones", "Cepillo Loop Brush", "GOO GOO Clip-In"],
      "Por qué guardarlas sueltas en un cajón destruye las puntas y cómo colgarlas secas en funda transpirable para mantenerlas impecables.",
    ],
    [
      "como-tenir-matizar-extensiones-cabello-natural-remy",
      "Cómo Matizar o Oscurecer Extensiones de Cabello Natural sin Estropearlas",
      "se pueden tenir extensiones de pelo natural",
      ["GOO GOO 613 / Rubias Remy", "Champú violeta matizador", "Silicon Mix Bambú"],
      "Regla de oro del colorista: sí puedes oscurecer o matizar con baño de color sin amoniaco, pero evita decolorar extensiones ya procesadas.",
    ],
    [
      "cuanto-duran-extensiones-pelo-natural-vs-sinteticas",
      "Cuánto Duran unas Extensiones de Pelo Natural Frente a Sintéticas",
      "cuanto duran las extensiones de pelo natural",
      ["GOO GOO Remy 100%", "Full Shine Genius Weft", "S-noilite Synthetic Ponytail"],
      "Expectativa real de meses de vida según sistema (clip, adhesivas, cortina) y los 5 hábitos diarios que duplican su durabilidad.",
    ],
  ],

  "toppers-postizos-mujer": [
    [
      "como-medir-zona-alopecia-elegir-tamano-base-topper",
      "Cómo Medir la Zona de Clareo para Elegir la Base Exacta de un Topper",
      "como medir base de topper capilar",
      ["UniWigs Upgrade Courtney 7x8", "UniWigs Claire 5.5x5.5", "Cinta métrica flexible"],
      "Aplica la regla de los +2,5 cm extra sobre cabello sano por cada lado para que los clips agarren con firmeza sin tirar del área debilitada.",
    ],
    [
      "diferencias-base-seda-monofilamento-lace-pu-toppers",
      "Base de Seda vs Monofilamento vs Lace en Toppers Femeninos",
      "diferencias bases topper capilar",
      ["UniWigs Claire Silk Base", "UniWigs Courtney Mono", "UniWigs Airy Elegance Lace"],
      "Comparamos grosor, frescor, realismo de la raya y durabilidad de las cuatro bases más utilizadas en toppers para alopecia femenina.",
    ],
    [
      "como-colocar-topper-capilar-blending-frontal-invisible",
      "Cómo Colocar un Topper Capilar y Fundir la Línea Frontal (Blending)",
      "como colocar un topper capilar",
      ["UniWigs Courtney Topper", "EASIHAIR Remy Topper", "Peine de púa fina"],
      "Cómo posicionar el topper a 1–2 cm detrás de tu línea natural y sacar unos mechones propios delante para que nadie note el inicio de la pieza.",
    ],
    [
      "como-evitar-clips-topper-danen-pelo-fino-alopecia",
      "Cómo Evitar que los Clips del Topper Dañen tu Pelo Fino o Frágil",
      "clips topper capilar danan el pelo",
      ["Clips de repuesto con funda de silicona", "Banda Halo para Topper", "Walker Tape Sensi-Tak"],
      "Alternativas inteligentes para zonas sensibles: cambiar clips metálicos por silicona, rotar puntos de anclaje o convertir tu topper a cinta/hilo.",
    ],
    [
      "cuando-elegir-topper-capilar-o-peluca-completa-ludwig",
      "Topper Capilar o Peluca Completa: Cómo Decidir Según tu Fase de Clareo",
      "cuando usar topper o peluca",
      ["UniWigs Upgrade Courtney", "UNice Bye-Bye Knots 7x5", "Luvme PartingMax"],
      "Referencia orientativa según la densidad de tus laterales y coronilla (escala Ludwig) para invertir en la solución más cómoda a medio plazo.",
    ],
    [
      "como-cortar-integrar-flequillo-postizo-clip-patillas",
      "Cómo Cortar e Integrar un Flequillo Postizo de Clip con tus Patillas",
      "como poner flequillo postizo de clip",
      ["EASIHAIR 3D French Bangs", "Remeehi Wispy Bangs", "Tijeras de peluquería"],
      "Colocación en triángulo superior, recorte en seco más largo de lo que crees y planchado conjunto con tus mechones laterales.",
    ],
    [
      "como-colocar-coleta-postiza-pelo-corto-o-fino",
      "Cómo Colocar una Coleta Postiza en Pelo Corto o Muy Fino sin que Se Caiga",
      "poner coleta postiza en pelo corto",
      ["S-noilite Wrap-Around Ponytail", "Goma elástica con gancho", "Horquillas cerradas"],
      "El truco del doble coletero, el moño base plano y la sujeción con horquillas cruzadas para que una coleta larga aguante firme todo el evento.",
    ],
    [
      "fibras-capilares-queratina-vs-mini-topper-coronilla",
      "Fibras Capilares de Queratina vs Mini Topper para Disimular la Coronilla",
      "fibras capilares vs topper capilar",
      ["S-noilite Mini Crown Topper", "UniWigs Hope Topper", "EASIHAIR Topper"],
      "Ventajas y límites de las microfibras en polvo frente a un mini topper de pelo natural cuando llueve, haces deporte o buscas más volumen.",
    ],
    [
      "como-lavar-secar-topper-base-seda-sin-deformar",
      "Cómo Lavar y Secar un Topper con Base de Seda sin Deformarlo",
      "como lavar topper base de seda",
      ["Jon Renau Argan Smooth Shampoo", "GEX Canvas Block Head", "Peine de púas anchas"],
      "Por qué la triple capa Silk Base tarda más en secar y cómo apoyar la bóveda sobre un soporte redondeado para conservar su curvatura exacta.",
    ],
    [
      "como-cambiar-raya-de-lado-topper-monofilamento-seda",
      "Cómo Cambiar la Raya de Lado en un Topper de Monofilamento o Seda",
      "cambiar raya topper capilar",
      ["Secador con boquilla concentradora", "UniWigs Courtney Mono", "Samnyte Wax Stick"],
      "Técnica de redirección térmica sobre cabello húmedo para mover la raya al centro o al lateral contrario sin forzar ni partir los nudos.",
    ],
    [
      "soluciones-capilares-pelo-fino-postparto-efluvio-telogeno",
      "Soluciones Capilares sin Daño para Caída Postparto o Efluvio Telógeno",
      "topper o extensiones caida postparto",
      ["Sunny Hair Halo Invisible Wire", "S-noilite Mini Topper", "EASIHAIR French Bangs"],
      "Cómo recuperar seguridad estética durante una caída temporal sin someter al folículo en recuperación a pegamentos ni clips pesados.",
    ],
    [
      "como-igualar-brillo-textura-cabello-biologico-y-topper",
      "Cómo Igualar el Brillo y la Textura entre tu Pelo Natural y un Topper",
      "integrar topper con pelo propio",
      ["UniWigs Claire Silk Base", "Protector térmico ligero", "Plancha de ondas suaves"],
      "Trucos de estilista para unificar porosidad, matizar diferencias leves de reflejo y peinar juntos topper y melena en 5 minutos.",
    ],
    [
      "como-peinar-topper-capilar-en-coleta-o-semirecogido",
      "Cómo Recoger un Topper Capilar en Coleta Baja o Semirecogido sin Notarse",
      "hacer coleta con topper capilar",
      ["UniWigs Upgrade Courtney", "Horquillas invisibles", "GOO GOO Silk Topper"],
      "Qué posición de los clips traseros permite levantar la nuca con naturalidad y qué semirecogidos disimulan por completo el perímetro del topper.",
    ],
    [
      "cuanto-dura-un-topper-de-cabello-natural-cuidados",
      "Cuánto Dura un Topper de Cabello Natural y Cómo Alargar su Vida Útil",
      "cuanto dura un topper capilar",
      ["UniWigs Courtney", "Jon Renau Argan Smooth", "Bolsa de satén"],
      "Factores que determinan si tu topper dura 8 meses o 2 años: frecuencia de plancha, calidad de los clips, lavado suave y descanso nocturno.",
    ],
  ],

  "protesis-capilares-hombre": [
    [
      "como-hacer-molde-plantilla-craneal-protesis-capilar-hombre",
      "Cómo Hacer el Molde Craneal (Template) para una Prótesis Capilar de Hombre",
      "como hacer molde protesis capilar hombre",
      ["Film transparente + cinta adhesiva", "Rotulador permanente", "Eversilky Thin Skin"],
      "Tutorial paso a paso con film de cocina y cinta transparente para copiar con precisión milimétrica la curva de tu cráneo y tu línea frontal.",
    ],
    [
      "como-recortar-base-protesis-capilar-skin-lace-molde",
      "Cómo Recortar la Base de una Prótesis Skin o Lace sin Cortar el Cabello",
      "como recortar protesis capilar al molde",
      ["Bisturí de precisión / cuchilla", "Eversilky 0.06mm Skin", "GEX Canvas Block Head"],
      "Aprende a cortar siempre desde el reverso levantando ligeramente la base para evitar un escalón artificial y conservar todos los pelos del borde.",
    ],
    [
      "que-grosor-base-skin-elegir-003-006-008-010mm",
      "Grosor de Base Skin (0.03, 0.06, 0.08 y 0.10 mm): Tabla de Duración",
      "grosor base skin protesis capilar",
      ["Eversilky 0.03mm Ultra-Thin", "Eversilky 0.08mm Poly Skin", "Walker Tape Ultra Hold"],
      "Comparativa honesta de invisibilidad frontal, tacto al pasar la mano, resistencia al desgarro y meses reales de duración por grosor en milímetros.",
    ],
    [
      "diferencias-nudo-v-loop-single-split-bleached-knots",
      "Nudo V-Loop vs Single Split Knot vs Bleached Knots en Prótesis Hombre",
      "diferencias v loop y bleached knots",
      ["Eversilky 0.03mm V-Loop", "Eversilky French Lace Bleached", "Mono Fine Mesh"],
      "Cómo se inyecta o anuda cada pelo en la base y por qué el V-Loop en poliuretano y los nudos decolorados en malla logran frentes indetectables.",
    ],
    [
      "que-densidad-protesis-capilar-hombre-segun-edad",
      "Qué Densidad de Prótesis Capilar Elegir Según tu Edad (80% a 110%)",
      "densidad protesis capilar hombre edad",
      ["Eversilky 90%-100% Density", "Tijeras de entresacar", "Eversilky Salt & Pepper"],
      "El error #1 de principiantes es pedir demasiada densidad: guía realista por franja de edad (25, 35, 45 y 55+ años) para pasar 100% desapercibido.",
    ],
    [
      "porcentaje-canas-protesis-capilar-hombre-laterales",
      "Qué Porcentaje de Canas Elegir en una Prótesis Masculina (10% a 60%)",
      "porcentaje canas protesis capilar hombre",
      ["Eversilky Salt & Pepper Toupee", "Tinte suave de laterales", "Peine mezclador"],
      "Cómo evaluar tus sienes bajo luz natural y elegir el porcentaje exacto de canas para que la transición lateral sea completamente orgánica.",
    ],
    [
      "como-colocar-protesis-capilar-hombre-en-casa-paso-a-paso",
      "Cómo Colocar una Prótesis Capilar de Hombre en Casa Paso a Paso",
      "como colocar protesis capilar hombre en casa",
      ["Alcohol isopropílico 99%", "Walker Max Hold Sport", "Ghost Bond Platinum", "Walker Just Rite"],
      "Protocolo profesional en 7 pasos: rasurado limpio, desengrasado, regla de los 4 dedos sobre las cejas, centrado y presión progresiva sin arrugas.",
    ],
    [
      "cada-cuanto-hacer-mantenimiento-protesis-capilar-hombre",
      "Cada Cuánto Hacer el Mantenimiento de una Prótesis Capilar Masculina",
      "cada cuanto mantenimiento protesis capilar",
      ["Walker Tape C-22", "Walker Tape Ultra Hold", "Champú sin sulfatos"],
      "Frecuencia recomendada (7, 14 o 21 días) según grasa cutánea, deporte y clima, más señales claras de higiene que no conviene aplazar.",
    ],
    [
      "como-limpiar-pegamento-base-lace-tecnica-espejo-vs-skin",
      "Cómo Limpiar Pegamento Derretido en Base Lace (Técnica del Espejo) vs Skin",
      "como limpiar pegamento protesis capilar",
      ["Walker Tape C-22 Citrus Solvent", "Walker Lace Release", "Bola de algodón / microfibra"],
      "El método del espejo y film transparente para retirar adhesivo de una malla francesa sin rasgarla y la limpieza exprés de bases poliuretano.",
    ],
    [
      "deporte-gimnasio-piscina-mar-con-protesis-capilar-hombre",
      "Gimnasio, Fútbol y Playa con Prótesis Capilar: Cómo Fijarla sin Miedo",
      "hacer deporte y nadar con protesis capilar",
      ["Walker Max Hold Sport", "Ghost Bond Platinum", "Walker Tape Ultra Hold"],
      "Combinación ganadora de Scalp Protector + cinta perimetral + adhesivo antihumedad y cuidados tras el agua salada o el cloro.",
    ],
    [
      "como-corregir-tono-rojizo-oxidacion-solar-protesis-capilar",
      "Cómo Quitar el Tono Rojizo o Cobrizo de una Prótesis Capilar Oxidada",
      "quitar tono rojizo protesis capilar",
      ["Champú matizador verde/azul", "Spray protector UV capilar", "Silicon Mix Bambú"],
      "Por qué el sol y el agua oxidan el cabello castaño procesado y cómo neutralizar el reflejo cobrizo en 10 minutos usando la teoría del color.",
    ],
    [
      "cortes-pelo-masculinos-disimulan-protesis-capilar",
      "Los 5 Cortes de Pelo Masculinos que Mejor Disimulan una Prótesis Capilar",
      "cortes de pelo para protesis capilar hombre",
      ["Eversilky French Lace + PU", "Cera mate texturizadora", "Peine de púas anchas"],
      "Desde el Crop texturizado con flequillo hasta el Taper Fade con tupé ligero: cómo trabajar la unión con tus laterales en la barbería.",
    ],
    [
      "como-retocar-linea-frontal-levantada-protesis-capilar",
      "Cómo Retocar la Línea Frontal Levantada sin Quitar Toda la Prótesis",
      "retocar frontal levantado protesis capilar",
      ["Ghost Bond Platinum", "Walker Tape No-Shine Minis", "Bastoncillos + alcohol"],
      "Arreglo de emergencia en 10 minutos cuando solo se ha despegado el borde delantero tras una ducha caliente o un entrenamiento intenso.",
    ],
    [
      "cuanto-cuesta-mantener-protesis-capilar-al-ano-casa-vs-centro",
      "Cuánto Cuesta Mantener una Prótesis Capilar al Año: Casa vs Centro",
      "cuanto cuesta mantener una protesis capilar",
      ["Eversilky 0.08mm Poly Skin", "Walker Tape Ultra Hold", "Walker C-22 Solvent"],
      "Desglose transparente de costes reales anuales en unidades, adhesivos, disolventes y cortes en barbería haciéndolo tú mismo frente a clínicas.",
    ],
    [
      "como-dormir-y-peinar-protesis-capilar-hombre-durar-mas",
      "Cómo Dormir y Peinar una Prótesis Capilar de Hombre para que Dure el Doble",
      "cuidados diarios protesis capilar hombre",
      ["Funda de almohada de satén", "Acondicionador sin aclarado ligero", "Cepillo Loop Brush"],
      "Reduce la fricción nocturna en la coronilla y evita la sequedad prematura con tres hábitos diarios de menos de dos minutos.",
    ],
  ],

  "pelucas-oncologicas-alopecia": [
    [
      "cuando-empieza-caida-cabello-quimioterapia-cortar-antes",
      "Cuándo Empieza la Caída en Quimioterapia y si Conviene Cortar Antes",
      "cuando se cae el pelo en quimioterapia cortar antes",
      ["Christine Headwear Lotus Bambú", "Carebell Gorro Nocturno", "Milano Bamboo Liner"],
      "Orientación práctica y respetuosa sobre los plazos habituales tras el inicio del ciclo y por qué muchas personas optan por un corte progresivo.",
    ],
    [
      "como-elegir-peluca-antes-quimioterapia-referencia-color-corte",
      "Cómo Elegir tu Peluca Antes de la Quimioterapia (Color, Corte y Talla)",
      "como elegir peluca para quimioterapia",
      ["Peluca Monofilamento Hand-Tied", "Milano Bamboo Liner", "Cinta métrica flexible"],
      "Por qué conviene guardar fotos con luz natural, prever 1 cm menos de volumen craneal y priorizar ligereza y transpiración frente a densidad excesiva.",
    ],
    [
      "caracteristicas-verdadera-peluca-oncologica-confort",
      "Qué Hace que una Peluca Sea Realmente Oncológica (Costuras, Peso y Base)",
      "caracteristicas peluca oncologica",
      ["Peluca 100% Hand-Tied Monofilamento", "Gabor Comfort Cap", "Milano Bamboo Cap"],
      "Aprende a diferenciar una peluca estética rígida de una construcción apta para piel hipersensible: peso menor a 85g, costuras cubiertas y ajuste suave.",
    ],
    [
      "por-que-viscosa-bambu-mejor-tejido-dormir-alopecia",
      "Por Qué la Viscosa de Bambú Es el Mejor Tejido para Pieles en Quimioterapia",
      "gorro bambu quimioterapia beneficios",
      ["Christine Headwear Lotus", "Masumi Yanna Bamboo", "Carebell Sleep Cap"],
      "Termorregulación natural, suavidad antibacteriana y ausencia de costuras que presionan: ventajas reales frente a tejidos sintéticos comunes.",
    ],
    [
      "como-cuidar-hidratar-cuero-cabelludo-sensible-bajo-peluca",
      "Cómo Cuidar e Hidratar el Cuero Cabelludo Sensible Bajo la Peluca o Turbante",
      "cuidar cuero cabelludo quimioterapia bajo peluca",
      ["Milano Bamboo Liner", "Christine Headwear UPF50+", "Crema hidratante neutra sin perfume"],
      "Rutina suave de limpieza sin jabones agresivos, hidratación ligera, protección solar diaria y descanso nocturno para mantener la piel en calma.",
    ],
    [
      "formas-faciles-anudar-panuelo-oncologico-dar-volumen",
      "5 Formas Fáciles de Anudar un Pañuelo Oncológico con Volumen Natural",
      "como poner panuelo oncologico paso a paso",
      ["Christine Headwear Mantra Scarf", "Base acolchada ligera de bambú", "Turbante Lotus"],
      "Estilos elegantes y seguros (nudo lateral, trenzado frontal, turbante clásico) que aportan forma favorecedora sin resbalarse durante el día.",
    ],
    [
      "como-manejar-calor-sofocos-peluca-en-verano",
      "Cómo Llevar Peluca en Verano sin Agobio por Calor ni Sofocos",
      "llevar peluca en verano sin calor",
      ["UNice Air Wig Transpirable", "Milano Bamboo Liner", "Christine Headwear Verano"],
      "Estrategias reales para los días más calurosos: cortes por encima de los hombros, sotogorros absorbentes de bambú y alternancia con turbantes frescos.",
    ],
    [
      "ayudas-subvenciones-cobertura-seguros-protesis-capilar-oncologica",
      "Ayudas y Reembolsos para Pelucas Oncológicas: Qué Documentación Pedir",
      "ayudas pelucas oncologicas reembolso",
      ["Peluca Monofilamento Oncológica", "Christine Headwear Certificado CE"],
      "Guía orientativa sobre prescripción médica, facturas desglosadas de prótesis capilar y dónde consultar ayudas autonómicas, fundaciones o seguros.",
    ],
    [
      "sujecion-segura-peluca-alopecia-areata-total-universal",
      "Cómo Sujetar una Peluca en Alopecia Areata Total o Universal sin Pelo Propio",
      "sujetar peluca sin pelo alopecia universal",
      ["Milano Silicone Non-Slip Band", "Walker Tape Sensi-Tak", "Peluca con tiras de silicona"],
      "Opciones firmes y cómodas cuando no existen mechones para clips: bandas de silicona antideslizante, gorros con zonas adherentes y cintas hipoalergénicas.",
    ],
    [
      "como-colocar-cejas-postizas-referencia-anatomica-alopecia",
      "Cómo Colocar Cejas Postizas con Simetría Natural en Caso de Alopecia",
      "como poner cejas postizas alopecia",
      ["Cejas postizas transferencia temporal", "Plantillas anatómicas de cejas", "Espejo de aumento"],
      "Regla de los tres puntos faciales (inicio, arco y cola) para ubicar cejas temporales o de pelo natural con expresión serena y proporcionada.",
    ],
    [
      "cuando-volver-tenir-usar-extensiones-despues-quimioterapia",
      "Cuándo Volver a Teñir o Usar Extensiones tras Terminar la Quimioterapia",
      "cuando tenir pelo despues de quimioterapia",
      ["Sunny Hair Halo sin tracción", "Tintes vegetales suaves", "EASIHAIR Flequillo 3D"],
      "Cómo cuidar el primer cabello nuevo (más fino o rizado al principio) y alternativas sin tracción mientras recupera su fuerza y longitud.",
    ],
    [
      "como-lavar-desinfectar-turbantes-gorros-oncologicos-bambu",
      "Cómo Lavar y Conservar Turbantes y Gorros de Bambú sin que Pierdan Suavidad",
      "como lavar turbantes de bambu",
      ["Christine Headwear Lotus", "Masumi Yanna", "Bolsa de lavado delicado"],
      "Lavado a 30°C con detergente hipoalergénico, por qué evitar suavizantes que tapan la transpiración del bambú y secado plano a la sombra.",
    ],
    [
      "como-hablar-y-sentirse-comoda-estrenando-peluca-en-publico",
      "Consejos Prácticos para Estrenar tu Primera Peluca en Público con Confianza",
      "estrenar primera peluca consejos",
      ["Milano Velvet Wig Grip", "Luvme Glueless Bob", "Christine Headwear Lotus"],
      "Pequeños pasos de adaptación en casa, retoques de flequillo con tu peluquero de confianza y trucos para olvidar que la llevas puesta.",
    ],
  ],

  "adhesivos-fijacion-capilar": [
    [
      "pegamento-base-agua-vs-silicona-pelucas-protesis",
      "Pegamento Base Agua vs Silicona/Solvente en Pelucas y Prótesis Capilares",
      "pegamento base agua vs silicona pelucas",
      ["Ghost Bond Platinum", "Walker Tape Ultra Hold Líquido", "Bold Hold Extreme Creme"],
      "Diferencias químicas reales en seguridad cutánea, transpiración, tiempo de secado, resistencia al agua y facilidad de retirada.",
    ],
    [
      "prueba-alergia-patch-test-pegamentos-cintas-capilares",
      "Cómo Hacer la Prueba de Alergia (Patch Test 48h) Antes de Usar Adhesivos",
      "prueba alergia pegamento peluca",
      ["Ghost Bond XL", "Walker Tape Sensi-Tak", "Walker Max Hold Sport"],
      "Protocolo imprescindible antes de aplicar cualquier pegamento o cinta en la frente para descartar dermatitis de contacto por acrilatos o solventes.",
    ],
    [
      "por-que-pegamento-peluca-se-queda-blanco-o-no-pega",
      "Por Qué el Pegamento de tu Peluca se Queda Blanco o No Pega (5 Errores)",
      "por que el pegamento de peluca queda blanco",
      ["Ghost Bond Platinum", "Bold Hold Extreme Creme", "Alcohol isopropílico 99%"],
      "Humedad, capas demasiado gruesas, no esperar a que pase de blanco a transparente y restos de crema facial: cómo solucionarlo de raíz.",
    ],
    [
      "como-preparar-piel-grasa-hiperhidrosis-antes-pegar-encaje",
      "Cómo Preparar una Piel Grasa o con Mucho Sudor Antes de Pegar el Encaje",
      "pegar peluca o protesis en piel grasa",
      ["Walker Tape Max Hold Sport", "Pro Hair Labs No Sweat", "Ghost Bond Platinum"],
      "Limpieza profunda con alcohol 99%, antitranspirante específico y barrera Scalp Protector para pasar de 3 días de fijación a más de 2 semanas.",
    ],
    [
      "regla-24-horas-curado-despues-pegar-peluca-protesis",
      "La Regla de las 24 Horas: Cuánto Esperar Antes de Sudar o Mojar tu Prótesis",
      "cuanto esperar mojar protesis despues pegar",
      ["Ghost Bond Platinum", "Walker Tape Ultra Hold", "Walker Max Hold Sport"],
      "Qué ocurre químicamente durante las primeras 24 horas tras la instalación y cómo evitar que una ducha temprana arruine todo el sellado.",
    ],
    [
      "cinta-adhesiva-vs-pegamento-liquido-vs-melting-spray",
      "Cinta Doble Cara vs Pegamento Líquido vs Melting Spray: Cuál Usar",
      "cinta vs pegamento vs spray pelucas",
      ["Walker Tape No-Shine", "Ghost Bond XL", "Ebin Wonder Lace Bond"],
      "Elige el método exacto según quieras fijación de 1 día (spray), 1–2 semanas con limpieza rápida (cinta) o acabado invisible prolongado (líquido).",
    ],
    [
      "como-quitar-peluca-pegada-sin-arrancar-baby-hairs",
      "Cómo Quitar una Peluca Pegada sin Arrancar tus Baby Hairs ni Irritar la Frente",
      "como quitar peluca pegada sin danar pelo",
      ["Walker Tape C-22 Citrus Solvent", "Walker Tape Lace Release", "Banda de algodón suave"],
      "Tiempo de espera del disolvente, retirada suave sin tirones y lavado posterior de tu frente para conservar intacta tu línea natural.",
    ],
    [
      "como-colocar-banda-wig-grip-terciopelo-sin-dolor-cabeza",
      "Cómo Colocar una Banda Wig Grip de Terciopelo sin Dolor de Cabeza",
      "como poner banda wig grip peluca",
      ["Milano Collection Velvet Wig Grip", "Milano Swiss Lace Grip"],
      "Dirección correcta del pelo del terciopelo (a contrapelo), colocación exacta tras las orejas y nivel de tensión ideal para 12 horas cómodas.",
    ],
    [
      "como-tenir-encaje-peluca-tono-piel-lace-tint-maquillaje",
      "Cómo Teñir el Encaje al Tono de tu Piel (Lace Tint, Base o Té Negro)",
      "como tenir encaje de peluca al color piel",
      ["Ebin Tinted Lace Spray", "Ebin Tinted Lace Mousse", "Brocha kabuki densa"],
      "Métodos temporales con spray o polvos frente al baño de té negro para lograr que el tul se vuelva completamente invisible sobre tu frente.",
    ],
    [
      "como-eliminar-residuos-pegamento-maquillaje-encaje-frontal",
      "Cómo Limpiar Restos de Pegamento y Maquillaje del Encaje sin Rasgarlo",
      "como limpiar pegamento del encaje peluca",
      ["Walker Tape C-22", "Cepillo dental suave", "Jon Renau Argan Smooth"],
      "Técnica de remojo suave y arrastre con toalla de microfibra para dejar tu encaje HD limpio y listo para el siguiente pegado sin agrandar los poros.",
    ],
    [
      "codigo-colores-cintas-walker-tape-azul-roja-blanca-marron",
      "Código de Colores de Cintas Walker Tape (Azul, Roja, Blanca y Marrón)",
      "tipos cintas walker tape colores",
      ["Walker Lace Front Blue", "Walker Sensi-Tak Red", "Walker Ultra Hold", "Walker German Brown"],
      "Tabla rápida para identificar al instante cada cinta de Walker Tape por su protector de color, duración en días y nivel de residuo.",
    ],
    [
      "como-descoser-peinetas-metalicas-internas-peluca",
      "Cómo Descoser las Peinetas Internas de una Peluca para Evitar Tirantez",
      "quitar peinetas internas peluca",
      ["Descosedor pequeño", "Milano Velvet Wig Grip", "Banda elástica regulable"],
      "Si las peinetas metálicas te raspan o debilitan las sienes, aprende a retirarlas en 3 minutos sin cortar la malla y sustitúyelas por banda elástica.",
    ],
    [
      "tecnica-banda-elastica-melting-band-fundir-encaje",
      "Cómo Usar la Banda Elástica Melting Band para Fundir el Encaje en 10 Minutos",
      "como usar banda melting band peluca",
      ["Elastic Lace Melting Band", "Ebin Wonder Lace Bond", "Secador aire frío"],
      "Presión uniforme y secado con aire tibio-frío para lograr que el encaje quede pegado al ras de la piel sin bordes levantados.",
    ],
    [
      "como-aplicar-pegamento-capilar-por-capas-finas-sin-grumos",
      "Cómo Aplicar Pegamento Capilar en Capas Ultrafinas (Regla de las 3 Capas)",
      "como aplicar pegamento ghost bond por capas",
      ["Ghost Bond Platinum", "Aplicador de silicona plana", "Secador aire frío"],
      "Por qué tres capas translúcidas secadas por completo entre sí aguantan el doble que una capa gruesa y dejan cero bordes blancos visibles.",
    ],
  ],

  "mantenimiento-soportes-accesorios": [
    [
      "cada-cuantos-usos-lavar-peluca-cabello-humano-vs-sintetica",
      "Cada Cuántos Usos Lavar una Peluca de Pelo Humano vs Sintética",
      "cada cuanto lavar una peluca",
      ["Jon Renau Fiber Love", "Jon Renau Argan Smooth", "Soporte plegable secado"],
      "Por qué el exceso de lavados reduce a la mitad la vida útil de cualquier peluca y cómo espaciarlos refrescando únicamente el interior del gorro.",
    ],
    [
      "como-lavar-peluca-cabello-humano-remy-sin-enredos",
      "Cómo Lavar una Peluca de Cabello Humano Remy Paso a Paso sin Enredos",
      "como lavar peluca de pelo natural",
      ["Jon Renau Argan Smooth Shampoo", "Silicon Mix Bambú", "Peine de púas anchas"],
      "Desenredado previo en seco, lavado vertical bajo el grifo en dirección de la cutícula y secado sin retorcer para mantener la suavidad de fábrica.",
    ],
    [
      "por-que-no-poner-acondicionador-nudos-encaje-peluca",
      "Por Qué Nunca Debes Poner Acondicionador en los Nudos del Encaje",
      "acondicionador en nudos peluca caida pelo",
      ["Jon Renau Argan Smooth", "Silicon Mix Bambú", "GEX Canvas Block Head"],
      "El lubricante de mascarillas y aceites afloja los nudos atados a mano provocando calvas prematuras en la raya: aprende desde dónde aplicarlo.",
    ],
    [
      "que-talla-cabeza-lona-canvas-block-comprar",
      "Qué Talla de Cabeza de Lona (21\", 22\" o 23\") Comprar para tu Peluca",
      "que talla cabeza de lona comprar",
      ["GEX Canvas Block Head 21-23\"", "GEX Tripod Stand", "Dritz T-Pins"],
      "Por qué tu cabeza de estilismo debe medir media pulgada MENOS que tu circunferencia real si no quieres dar de sí el elástico del gorro.",
    ],
    [
      "donde-clavar-alfileres-t-pins-peluca-sin-romper-encaje",
      "Dónde Clavar los Alfileres T-Pins en una Peluca sin Perforar el Encaje",
      "como clavar alfileres t pins peluca",
      ["Dritz T-Pins Acero Inoxidable", "GEX Canvas Block Head", "Banda elástica"],
      "Puntos reforzados seguros (costuras de las sienes, borde de tela de la nuca y cintas laterales) para sujetar firme sin rasgar jamás el tul HD.",
    ],
    [
      "como-usar-hot-comb-y-wax-stick-raya-plana-peluca",
      "Cómo Usar el Hot Comb y el Wax Stick para Conseguir una Raya Plana",
      "como usar hot comb y wax stick en peluca",
      ["Kiss Red Electric Hot Comb", "Samnyte Hair Wax Stick", "Protector térmico"],
      "Temperatura exacta, cantidad mínima de cera para no engrasar y pasadas lentas en la raíz que eliminan el abultamiento superior en 3 minutos.",
    ],
    [
      "como-viajar-avion-con-pelucas-y-extensiones-equipaje",
      "Cómo Viajar en Avión con Pelucas y Extensiones (Maleta y Control Seguridad)",
      "como viajar en avion con peluca",
      ["Bolsa de satén con percha", "Soporte plegable ABS", "Milano Velvet Wig Grip"],
      "Guía práctica de equipaje de mano, cómo doblar una peluca del revés con papel de seda y qué esperar en los arcos de seguridad del aeropuerto.",
    ],
    [
      "como-guardar-pelucas-largo-plazo-sin-deformar",
      "Cómo Guardar Pelucas que No Usas Durante Meses sin que Pierdan Forma",
      "como guardar pelucas correctamente",
      ["Red protectora de almacenamiento", "Caja transpirable + papel seda", "Soporte plegable"],
      "Limpieza previa obligatoria, protección contra humedad, luz solar directa y polvo para reestrenar tus pelucas intactas meses después.",
    ],
    [
      "como-reparar-desgarro-encaje-coser-clip-suelto-peluca",
      "Cómo Reparar un Pequeño Desgarro en el Encaje o Coser un Clip Suelto",
      "como reparar encaje roto peluca",
      ["Kit Agujas Curvas C-Needle + Hilo Nylon", "Clips de repuesto silicona", "GEX Canvas Block Head"],
      "Reparaciones sencillas en casa con hilo invisible transparente y puntada de refuerzo para salvar tu peluca antes de que la rotura crezca.",
    ],
    [
      "que-cepillo-usar-peluca-loop-brush-puas-anchas-jabali",
      "Qué Cepillo Usar en Cada Peluca: Loop Brush vs Púas Anchas vs Jabalí",
      "que cepillo usar para pelucas",
      ["Cepillo Loop Brush", "Jon Renau Wide Tooth Comb", "Cepillo cerdas suaves"],
      "Empieza siempre por las puntas sujetando el mechón y elige la cerda exacta según tengas fibra sintética, pelo liso Remy o rizo definido.",
    ],
    [
      "errores-fatales-sulfatos-alcohol-agua-caliente-pelucas",
      "7 Errores con Sulfatos, Alcohol y Agua Caliente que Arruinan una Peluca",
      "errores que estropean una peluca",
      ["Jon Renau Fiber Love", "Jon Renau Argan Smooth", "Protector térmico sin alcohol"],
      "Revisa la etiqueta de tu cosmética antes de lavar: cómo los sulfatos agresivos, lacas con alcohol secante y el agua caliente resecan el pelo.",
    ],
    [
      "bano-hidratacion-puntas-resecas-peluca-pelo-humano",
      "Baño de Hidratación Profunda para Revivir Puntas Resecas de Pelo Humano",
      "como hidratar peluca de pelo natural reseca",
      ["Silicon Mix Bambú", "Aceite ligero de argán", "Gorro térmico suave"],
      "Protocolo de mascarilla nutritiva de medios a puntas con calor suave indirecto para devolver soltura y brillo sin tocar los nudos del encaje.",
    ],
    [
      "como-quitar-olor-fabrica-humo-comida-peluca",
      "Cómo Quitar el Olor a Fábrica, Humo o Comida de una Peluca sin Dañarla",
      "como quitar mal olor a una peluca",
      ["Jon Renau Fiber Love", "Bicarbonato diluido", "Soporte ventilado"],
      "Soluciones seguras que neutralizan olores impregnados en fibras sintéticas y cabello natural sin recurrir a perfumes con alcohol que resecan.",
    ],
  ],
};

// Build normalized flat list
const rawEntries = [];
let seqId = 1;

for (const [cluster, rows] of Object.entries(TX_DATA)) {
  for (const [slug, subtype, title, primaryKeyword, brandsModels, metaDescription] of rows) {
    const reqImg = Object.prototype.hasOwnProperty.call(VISUAL_BRIEFS, slug);
    rawEntries.push({
      id: seqId++,
      type: "transactional",
      transactionalSubtype: subtype,
      cluster,
      slug,
      primaryKeyword,
      secondaryKeywords: [
        `${primaryKeyword} amazon`,
        `${primaryKeyword} opiniones`,
        `${primaryKeyword} calidad precio`,
        brandsModels[0] ? `${brandsModels[0].toLowerCase()} comprar` : `${cluster.replace(/-/g, " ")} espana`,
      ],
      searchIntentSummary: `Intención comercial (${subtype}) centrada en ${primaryKeyword} con modelos reales en Amazon ES/US.`,
      title,
      metaDescription,
      relatedClusterSlugs: [],
      amazonBrandsModels: brandsModels,
      targetWords: "1200-1800",
      minWords: 1100,
      requiresImage: reqImg,
      uniqueVisualBrief: reqImg ? VISUAL_BRIEFS[slug] : null,
      seoStatus: "vault",
      releaseAt: LAUNCH_DATE,
      status: "pending",
    });
  }
}

for (const [cluster, rows] of Object.entries(INFO_DATA)) {
  for (const [slug, title, primaryKeyword, brandsModels, metaDescription] of rows) {
    rawEntries.push({
      id: seqId++,
      type: "informational",
      transactionalSubtype: null,
      cluster,
      slug,
      primaryKeyword,
      secondaryKeywords: [
        `${primaryKeyword} guia`,
        `${primaryKeyword} paso a paso`,
        `${primaryKeyword} consejos`,
        `${cluster.replace(/-/g, " ")} cuidado`,
      ],
      searchIntentSummary: `Intención informativa/educativa basada en tendencias de búsqueda en español sobre ${primaryKeyword}.`,
      title,
      metaDescription,
      relatedClusterSlugs: [],
      amazonBrandsModels: brandsModels,
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
      seoStatus: "vault",
      releaseAt: LAUNCH_DATE,
      status: "pending",
    });
  }
}

// Select Day-1 Active Wave (60 articles = 20%):
// - ALL 20 requiresImage transactional items
// - Plus 16 additional key transactional items distributed across clusters (total 36 TX)
// - Plus 24 core informational items (3 per cluster)
// Target Day-1 counts per cluster:
// C1: 6 TX + 3 INFO = 9
// C2: 5 TX + 3 INFO = 8
// C3: 6 TX + 3 INFO = 9
// C4: 4 TX + 3 INFO = 7
// C5: 4 TX + 3 INFO = 7
// C6: 3 TX + 3 INFO = 6
// C7: 4 TX + 3 INFO = 7
// C8: 4 TX + 3 INFO = 7
const DAY1_TX_TARGET = {
  "pelucas-cabello-natural": 6,
  "pelucas-sinteticas-moda": 5,
  "extensiones-cabello": 6,
  "toppers-postizos-mujer": 4,
  "protesis-capilares-hombre": 4,
  "pelucas-oncologicas-alopecia": 3,
  "adhesivos-fijacion-capilar": 4,
  "mantenimiento-soportes-accesorios": 4,
};

for (const [cluster, txNeed] of Object.entries(DAY1_TX_TARGET)) {
  const clusterTx = rawEntries.filter((e) => e.cluster === cluster && e.type === "transactional");
  // Priority: requiresImage first, then top-ranking, then product-type/brand/vs-comparison/single-product
  const sortedTx = [...clusterTx].sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    const rank = { "top-ranking": 1, "vs-comparison": 2, brand: 3, "product-type": 4, "single-product": 5 };
    return (rank[a.transactionalSubtype] || 9) - (rank[b.transactionalSubtype] || 9);
  });
  for (let i = 0; i < txNeed && i < sortedTx.length; i++) {
    sortedTx[i].seoStatus = "indexed";
    sortedTx[i].releaseAt = LAUNCH_DATE;
  }

  const clusterInfo = rawEntries.filter((e) => e.cluster === cluster && e.type === "informational");
  for (let i = 0; i < 3 && i < clusterInfo.length; i++) {
    clusterInfo[i].seoStatus = "indexed";
    clusterInfo[i].releaseAt = LAUNCH_DATE;
  }
}

// Schedule the 240 vault articles at 2/day over 120 days (2026-12-29 .. 2027-04-27)
// Rule: NEVER 2 items from the same cluster on the same date, alternating TX and INFO smoothly.
const vaultByCluster = new Map();
for (const entry of rawEntries) {
  if (entry.seoStatus === "vault") {
    if (!vaultByCluster.has(entry.cluster)) vaultByCluster.set(entry.cluster, []);
    vaultByCluster.get(entry.cluster).push(entry);
  }
}

// Within each cluster queue, interleave TX and INFO so release flow stays balanced
for (const [c, list] of vaultByCluster.entries()) {
  const txs = list.filter((x) => x.type === "transactional");
  const infos = list.filter((x) => x.type === "informational");
  const mixed = [];
  let ti = 0;
  let ii = 0;
  while (ti < txs.length || ii < infos.length) {
    if (ti < txs.length) mixed.push(txs[ti++]);
    if (ii < infos.length) mixed.push(infos[ii++]);
    if (ti < txs.length && txs.length - ti > infos.length - ii) mixed.push(txs[ti++]);
  }
  vaultByCluster.set(c, mixed);
}

function addDaysIso(baseIso, days) {
  const d = new Date(`${baseIso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

let dayOffset = 1;
while (true) {
  const activeClusters = Array.from(vaultByCluster.entries())
    .filter(([, q]) => q.length > 0)
    .sort((a, b) => b[1].length - a[1].length);

  if (activeClusters.length === 0) break;

  const dateStr = addDaysIso(LAUNCH_DATE, dayOffset);
  const firstCluster = activeClusters[0][0];
  const firstItem = vaultByCluster.get(firstCluster).shift();
  firstItem.releaseAt = dateStr;

  if (activeClusters.length >= 2) {
    // Prefer picking a different type if available among the remaining largest queues
    const candidates = activeClusters.slice(1);
    let picked = candidates[0][0];
    for (const [cName, q] of candidates) {
      if (q[0].type !== firstItem.type && q.length >= candidates[0][1].length - 2) {
        picked = cName;
        break;
      }
    }
    const secondItem = vaultByCluster.get(picked).shift();
    secondItem.releaseAt = dateStr;
  }

  dayOffset++;
}

// Sort plan cleanly: Day-1 indexed (images first, then cluster) -> Vault chronological by releaseAt
rawEntries.sort((a, b) => {
  if (a.seoStatus !== b.seoStatus) return a.seoStatus === "indexed" ? -1 : 1;
  if (a.seoStatus === "indexed") {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return a.id - b.id;
  }
  if (a.releaseAt !== b.releaseAt) return a.releaseAt.localeCompare(b.releaseAt);
  return a.id - b.id;
});

// Re-assign sequential IDs 1..300 in execution order
rawEntries.forEach((e, idx) => {
  e.id = idx + 1;
});

// Populate relatedClusterSlugs strictly obeying target.releaseAt <= own.releaseAt
for (const entry of rawEntries) {
  const sameClusterEligible = rawEntries.filter(
    (other) =>
      other.slug !== entry.slug &&
      other.cluster === entry.cluster &&
      other.releaseAt <= entry.releaseAt
  );
  // Prioritize Day-1 pillars + opposite type for strong topical silo interlinking
  const sorted = [...sameClusterEligible].sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    if ((a.type !== entry.type) !== (b.type !== entry.type)) {
      return a.type !== entry.type ? -1 : 1;
    }
    return a.releaseAt.localeCompare(b.releaseAt);
  });
  entry.relatedClusterSlugs = sorted.slice(0, 5).map((x) => x.slug);
}

const outDir = path.join(process.cwd(), "data");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "seo-plan.json");
const compact = "[\n" + rawEntries.map((r) => JSON.stringify(r)).join(",\n") + "\n]\n";
fs.writeFileSync(outPath, compact, "utf8");

console.log(`Generated ${outPath} with ${rawEntries.length} entries.`);
