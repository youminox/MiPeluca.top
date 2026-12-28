"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import { openChat, PREFILL_RECOMMENDER_EVENT } from "@/lib/chat-constants";
import {
  computeWigRecommendation,
  type BudgetTier,
  type FaceShape,
  type HairColorTone,
  type HairLengthPref,
  type MaterialPref,
  type UserProfile,
} from "@/lib/wig-recommender-data";

export default function WigRecommender({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [profile, setProfile] = useState<UserProfile>("aesthetic");
  const [circumferenceCm, setCircumferenceCm] = useState<number>(55.5);
  const [faceShape, setFaceShape] = useState<FaceShape>("oval");
  const [colorTone, setColorTone] = useState<HairColorTone>("natural-dark");
  const [lengthPref, setLengthPref] = useState<HairLengthPref>("bob-midi");
  const [material, setMaterial] = useState<MaterialPref>("human-remy");
  const [budget, setBudget] = useState<BudgetTier>("midhigh");
  const [showMeasureHelp, setShowMeasureHelp] = useState(false);

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<{
        profile?: UserProfile;
        material?: MaterialPref;
        budget?: BudgetTier;
      }>).detail;
      if (detail?.profile) setProfile(detail.profile);
      if (detail?.material) setMaterial(detail.material);
      if (detail?.budget) setBudget(detail.budget);
    };
    window.addEventListener(PREFILL_RECOMMENDER_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_RECOMMENDER_EVENT, onPrefill);
  }, []);

  const result = useMemo(
    () =>
      computeWigRecommendation({
        profile,
        circumferenceCm,
        faceShape,
        colorTone,
        lengthPref,
        material,
        budget,
      }),
    [profile, circumferenceCm, faceShape, colorTone, lengthPref, material, budget]
  );

  const activeGuides = result.guideSlugs.filter((g) => publishedSet.has(g.slug));

  const pillCls = (active: boolean) =>
    `rounded-2xl border px-3.5 py-2.5 text-left text-xs font-bold transition-all cursor-pointer sm:text-sm ${
      active
        ? "border-[#c8101a] bg-[#c8101a] text-white shadow-sm"
        : "border-[#100d0c]/15 bg-[#faf5f2] text-[#100d0c] hover:border-[#c8101a]/50 hover:bg-white"
    }`;

  return (
    <section
      id="recomendador"
      className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-white py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Recomendador Interactivo Capilar · Medidas + Rostro + Amazon
          </span>
          <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
            Encuentra tu peluca exacta.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
            Ajusta tu medida de cabeza, forma de rostro, color, longitud, material y presupuesto.
            Calculamos tu talla real (Petite, Estándar o Large), densidad óptima y los modelos
            compatibles en Amazon España y USA/Latam.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-[#f6eee9] p-6 sm:p-8 lg:col-span-6">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                1. ¿Qué solución buscas?
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {(
                  [
                    ["aesthetic", "Peluca estética / diaria"],
                    ["thinning", "Topper para clareo / alopecia"],
                    ["oncology", "Oncológica / piel sensible"],
                    ["men", "Prótesis capilar hombre"],
                    ["extensions", "Extensiones longitud / volumen"],
                  ] as [UserProfile, string][]
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setProfile(val)}
                    className={pillCls(profile === val)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="head-circumference"
                  className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]"
                >
                  2. Circunferencia de cabeza: {circumferenceCm.toFixed(1)} cm (
                  {(circumferenceCm / 2.54).toFixed(1)}&quot;)
                </label>
                <button
                  type="button"
                  onClick={() => setShowMeasureHelp((v) => !v)}
                  className="text-xs font-bold text-[#0a2a9c] underline"
                >
                  {showMeasureHelp ? "Ocultar guía de medición" : "¿Cómo medirme?"}
                </button>
              </div>
              <input
                id="head-circumference"
                type="range"
                min={51}
                max={61}
                step={0.5}
                value={circumferenceCm}
                onChange={(e) => setCircumferenceCm(Number(e.target.value))}
                className="mt-3 w-full accent-[#c8101a]"
              />
              <div className="mt-1 flex justify-between font-mono text-[11px] text-[#100d0c]/60">
                <span>51 cm (Petite)</span>
                <span>55.5 cm (Estándar)</span>
                <span>61 cm (Large)</span>
              </div>
              {showMeasureHelp && (
                <p className="mt-2.5 rounded-xl bg-white p-3 text-xs leading-relaxed text-[#100d0c]/80">
                  Rodea con cinta métrica flexible la línea frontal del nacimiento, pasa por detrás
                  de ambas orejas y rodea la base de la nuca sin apretar. Si llevas pelo largo
                  debajo, mídete con el cabello recogido plano en malla.
                </p>
              )}
            </div>

            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                3. Forma del rostro
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {(
                  [
                    ["oval", "Ovalado"],
                    ["round", "Redondo"],
                    ["square", "Cuadrado"],
                    ["long", "Alargado"],
                    ["heart", "Corazón / Diamante"],
                  ] as [FaceShape, string][]
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setFaceShape(val)}
                    className={pillCls(faceShape === val)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                  4. Color / Tono
                </p>
                <select
                  value={colorTone}
                  onChange={(e) => setColorTone(e.target.value as HairColorTone)}
                  aria-label="Seleccionar tono de cabello"
                  className="mt-2 w-full rounded-xl border border-[#100d0c]/15 bg-white px-3.5 py-2.5 text-sm font-bold text-[#100d0c]"
                >
                  <option value="natural-dark">Negro / Castaño natural (1B–4)</option>
                  <option value="balayage">Castaño con mechas / Balayage</option>
                  <option value="blonde-613">Rubio ceniza / Miel / 613</option>
                  <option value="silver-grey">Canoso / Gris plata natural</option>
                  <option value="copper-fantasy">Cobrizo / Fantasía / Cosplay</option>
                </select>
              </div>

              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                  5. Longitud deseada
                </p>
                <select
                  value={lengthPref}
                  onChange={(e) => setLengthPref(e.target.value as HairLengthPref)}
                  aria-label="Seleccionar longitud deseada"
                  className="mt-2 w-full rounded-xl border border-[#100d0c]/15 bg-white px-3.5 py-2.5 text-sm font-bold text-[#100d0c]"
                >
                  <option value="short-pixie">Corto / Pixie / Masculino</option>
                  <option value="bob-midi">Bob / Media melena (10&quot;–14&quot;)</option>
                  <option value="long-glam">Largo / Ondas (16&quot;–24&quot;+)</option>
                </select>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                  6. Material preferido
                </p>
                <select
                  value={material}
                  onChange={(e) => setMaterial(e.target.value as MaterialPref)}
                  aria-label="Seleccionar material"
                  className="mt-2 w-full rounded-xl border border-[#100d0c]/15 bg-white px-3.5 py-2.5 text-sm font-bold text-[#100d0c]"
                >
                  <option value="human-remy">Cabello natural 100% Remy</option>
                  <option value="synthetic-hd">Fibra sintética termorresistente HD</option>
                  <option value="mono-sensitive">Monofilamento / Bambú hipoalergénico</option>
                </select>
              </div>

              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                  7. Presupuesto aproximado
                </p>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value as BudgetTier)}
                  aria-label="Seleccionar presupuesto"
                  className="mt-2 w-full rounded-xl border border-[#100d0c]/15 bg-white px-3.5 py-2.5 text-sm font-bold text-[#100d0c]"
                >
                  <option value="budget">Económico (&lt; 45 €/USD)</option>
                  <option value="balanced">Equilibrado (45 – 120 €/USD)</option>
                  <option value="midhigh">Gama Media-Alta (120 – 260 €/USD)</option>
                  <option value="premium">Premium (&gt; 260 €/USD)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Dynamic Diagnosis & Amazon Recommendations */}
          <div className="flex flex-col justify-between space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-[#100d0c] p-6 text-[#ece0d8] sm:p-8 lg:col-span-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
                    Diagnóstico Personalizado
                  </span>
                  <h3 className="mt-1 text-2xl font-black text-white">{result.capSizeLabel}</h3>
                  <p className="font-mono text-xs text-[#ece0d8]/70">{result.capSizeInches}</p>
                </div>
                <span className="rounded-full bg-white/10 px-3.5 py-1.5 font-mono text-xs font-bold text-white">
                  {result.estimatedRange}
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/[0.06] p-4">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#ff8d93]">
                    Base / Construcción ideal
                  </p>
                  <p className="mt-1 text-sm font-bold text-white">
                    {result.recommendedConstruction}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.06] p-4">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#ff8d93]">
                    Densidad recomendada
                  </p>
                  <p className="mt-1 text-sm font-bold text-white">{result.recommendedDensity}</p>
                </div>
              </div>

              <div className="space-y-2.5 text-sm leading-relaxed text-[#ece0d8]/88">
                <p>
                  <strong className="text-white">Ajuste de talla:</strong> {result.capFitTip}
                </p>
                <p>
                  <strong className="text-white">Visagismo para tu rostro:</strong>{" "}
                  {result.faceShapeTip}
                </p>
                <p className="rounded-xl border border-[#c8101a]/40 bg-[#c8101a]/15 px-3.5 py-2.5 text-xs text-[#ffd7da]">
                  <strong>Consejo clave de cuidado:</strong> {result.safetyAlert}
                </p>
              </div>

              <div className="space-y-3 pt-1">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                  Kit Real Recomendado en Amazon
                </p>
                {result.kit.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.05] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] font-bold uppercase text-[#ece0d8]/65">
                        {item.role} · {item.priceRange}
                      </span>
                      <p className="text-sm font-black text-white">{item.name}</p>
                      <p className="text-xs text-[#ece0d8]/75">{item.why}</p>
                    </div>
                    <div className="shrink-0">
                      <AmazonButton
                        queryES={item.queryES}
                        queryUS={item.queryUS}
                        label="Ver en Amazon"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#c8101a] px-4 py-1.5 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t border-white/15 pt-4">
              {activeGuides.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {activeGuides.map((g) => (
                    <Link
                      key={g.slug}
                      href={`/${g.slug}/`}
                      className="rounded-full border border-white/20 px-3 py-1 text-xs font-bold text-[#ece0d8] transition-colors hover:border-[#c8101a] hover:bg-[#c8101a] hover:text-white"
                    >
                      {g.label} →
                    </Link>
                  ))}
                </div>
              )}
              <button
                type="button"
                onClick={() =>
                  openChat(
                    `Hola, tengo ${circumferenceCm} cm de circunferencia de cabeza, rostro ${faceShape} y busco ${profile} en material ${material} con presupuesto ${budget}. ¿Qué modelo exacto me recomiendas?`
                  )
                }
                className="w-full rounded-full border border-[#ece0d8]/30 bg-white/10 px-5 py-3 text-xs font-black text-white transition-colors hover:bg-[#c8101a]"
              >
                Afinar esta recomendación con nuestro Asesor Capilar IA →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
