"use client";

import { useEffect, useRef } from "react";
import { scrollToRecommender } from "@/lib/chat-constants";

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export default function RavelWigSolutionsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const visual1Ref = useRef<HTMLDivElement | null>(null);
  const visual2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!section || !path || !svg) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let totalLen = 0;
    let secTop = 0;
    let secHeight = 1;
    let rafId = 0;

    function buildThread() {
      if (!section || !path || !svg || !visual1Ref.current || !visual2Ref.current) return;
      const rect = section.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      secTop = rect.top + window.scrollY;
      secHeight = Math.max(1, H);

      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const strokeW = Math.max(5, W * 0.0065);
      path.setAttribute("stroke-width", strokeW.toFixed(2));

      const isMobile = W <= 760;
      const startX = isMobile ? W - 9 : W - 26;

      const r1 = visual1Ref.current.getBoundingClientRect();
      const r2 = visual2Ref.current.getBoundingClientRect();
      const p1 = { x: r1.left - rect.left + r1.width / 2, y: r1.top - rect.top + r1.height / 2 };
      const p2 = { x: r2.left - rect.left + r2.width / 2, y: r2.top - rect.top + r2.height / 2 };

      const pts: { x: number; y: number }[] = isMobile
        ? [
            { x: startX, y: 0 },
            p1,
            { x: startX, y: p1.y + (p2.y - p1.y) * 0.45 },
            p2,
            { x: startX, y: H },
          ]
        : [
            { x: startX, y: 0 },
            p1,
            p2,
            { x: W * 0.5, y: H },
          ];

      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const m = (b.y - a.y) * 0.55;
        d += ` C ${a.x.toFixed(1)} ${(a.y + m).toFixed(1)}, ${b.x.toFixed(1)} ${(b.y - m).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }

      path.setAttribute("d", d);
      totalLen = path.getTotalLength();
      path.style.strokeDasharray = `${totalLen}`;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
      } else {
        updateDash();
      }
    }

    function updateDash() {
      if (!path || totalLen <= 0) return;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
        return;
      }
      const prog = clamp((window.scrollY + window.innerHeight * 0.72 - secTop) / secHeight, 0, 1);
      path.style.strokeDashoffset = `${(totalLen * (1 - prog)).toFixed(1)}`;
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateDash);
    }

    buildThread();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", buildThread, { passive: true });
    window.addEventListener("load", buildThread, { passive: true });
    if (document.fonts?.ready) {
      document.fonts.ready.then(buildThread).catch(() => {});
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", buildThread);
      window.removeEventListener("load", buildThread);
    };
  }, []);

  return (
    <section id="soluciones" ref={sectionRef}>
      <svg id="yarn" ref={svgRef} aria-hidden="true" preserveAspectRatio="none">
        <path
          ref={pathRef}
          fill="none"
          stroke="#c8101a"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="soluciones-inner">
        <h2
          className="ravel-h"
          style={{ fontSize: "clamp(46px, 8.6vw, 160px)" }}
        >
          Dos mundos.
          <br />
          Una hebra invisible.
        </h2>

        {/* Row 1: Pelucas Glueless HD Lace y Oncológicas */}
        <article id="natural" className="row scroll-mt-24">
          <div ref={visual1Ref} className="row-visual">
            <div className="w-full max-w-[540px] rounded-[2.5rem] border border-[#100d0c]/12 bg-white/90 p-7 shadow-xl backdrop-blur-sm sm:p-10">
              <svg
                viewBox="0 0 1000 1000"
                width="1000"
                height="1000"
                className="h-auto w-full"
                role="img"
                aria-label="Ilustración editorial de peluca Glueless de cabello natural Remy con encaje HD suizo y ajuste transpirable"
              >
                <defs>
                  <linearGradient id="remyWave" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#3c261d" />
                    <stop offset="55%" stopColor="#1c110d" />
                    <stop offset="100%" stopColor="#4f3224" />
                  </linearGradient>
                  <linearGradient id="laceGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f3e5dc" />
                    <stop offset="100%" stopColor="#dfc7b9" />
                  </linearGradient>
                </defs>
                <rect x="40" y="40" width="920" height="920" rx="120" fill="#f7efe9" />
                {/* Swiss Lace Dome Cap */}
                <path
                  d="M270 390 C270 180 730 180 730 390 C730 470 675 510 500 510 C325 510 270 470 270 390 Z"
                  fill="url(#laceGlow)"
                  stroke="#c8101a"
                  strokeWidth="6"
                  strokeDasharray="14 10"
                />
                {/* Hand-tied parting line */}
                <path d="M500 218 L500 420" stroke="#7a4a00" strokeWidth="5" strokeLinecap="round" />
                {/* Silky Remy Flowing Waves */}
                <path
                  d="M245 360 C175 520 185 730 270 865 C355 830 385 670 375 520 C425 545 575 545 625 520 C615 670 645 830 730 865 C815 730 825 520 755 360 C725 220 620 165 500 165 C380 165 275 220 245 360 Z"
                  fill="url(#remyWave)"
                />
                {/* Gloss highlights */}
                <path
                  d="M315 260 C260 440 240 640 295 810"
                  fill="none"
                  stroke="#d9b49c"
                  strokeOpacity="0.45"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M685 260 C740 440 760 640 705 810"
                  fill="none"
                  stroke="#d9b49c"
                  strokeOpacity="0.45"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                {/* Label Badges */}
                <rect x="96" y="790" width="330" height="84" rx="42" fill="#100d0c" />
                <text
                  x="261"
                  y="844"
                  textAnchor="middle"
                  fill="#ece0d8"
                  fontSize="32"
                  fontWeight="900"
                >
                  HD LACE · 100% REMY
                </text>
                <rect x="574" y="106" width="320" height="78" rx="39" fill="#0a2a9c" />
                <text
                  x="734"
                  y="156"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="30"
                  fontWeight="900"
                >
                  GLUELESS &amp; MONO
                </text>
              </svg>
            </div>
          </div>

          <div className="row-copy">
            <h3>Pelucas Glueless y Oncológicas.</h3>
            <p>
              Cabello natural 100% Remy con encaje suizo HD, bases de monofilamento sin costuras
              para pieles sensibles y fibra termorresistente sin brillo plástico.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() =>
                  scrollToRecommender({ profile: "aesthetic", material: "human-remy" })
                }
                className="btn"
              >
                Calcular mi talla ideal
              </button>
              <a href="/categoria/pelucas-cabello-natural/" className="more">
                Ver pelucas naturales
              </a>
            </div>
          </div>
        </article>

        {/* Row 2: Extensiones Invisibles & Prótesis Capilares Masculinas */}
        <article id="sistemas" className="row scroll-mt-24">
          <div
            className="row-copy row-second-copy"
            style={{ paddingLeft: "clamp(0px, 5vw, 90px)" }}
          >
            <h3>Extensiones, Toppers y Prótesis.</h3>
            <p>
              Sistemas de clip Seamless PU, adhesivas Tape-In indetectables, toppers de seda para
              clareo femenino y prótesis masculinas Ultra-Thin Skin de 0,03 mm.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollToRecommender({ profile: "extensions" })}
                className="btn"
              >
                Elegir mi sistema
              </button>
              <a href="/categoria/extensiones-cabello/" className="more">
                Explorar extensiones
              </a>
            </div>
          </div>

          <div ref={visual2Ref} className="row-visual row-second-visual md:order-2">
            <div className="w-full max-w-[540px] rounded-[2.5rem] border border-[#100d0c]/12 bg-white/90 p-7 shadow-xl backdrop-blur-sm sm:p-10">
              <svg
                viewBox="0 0 1000 1000"
                width="1000"
                height="1000"
                className="h-auto w-full"
                role="img"
                aria-label="Ilustración técnica de cortinas de extensiones Seamless PU, topper base de seda y sistema capilar masculino Ultra-Thin Skin"
              >
                <rect x="40" y="40" width="920" height="920" rx="120" fill="#100d0c" />
                {/* Tape-In / Seamless PU Weft Bars */}
                <rect x="130" y="160" width="740" height="58" rx="29" fill="#c8101a" />
                <text
                  x="500"
                  y="200"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="30"
                  fontWeight="900"
                >
                  SEAMLESS PU · TAPE-IN · GENIUS WEFT
                </text>
                {/* Flowing Extension Strands */}
                {[180, 265, 350, 435, 520, 605, 690, 775].map((x, idx) => (
                  <path
                    key={x}
                    d={`M ${x} 225 C ${x - 28} 430, ${x + 34} 630, ${x - 10} 830`}
                    fill="none"
                    stroke={idx % 2 === 0 ? "#d89c36" : "#ece0d8"}
                    strokeWidth={idx % 3 === 0 ? "22" : "15"}
                    strokeLinecap="round"
                    opacity={idx % 2 === 0 ? "0.9" : "0.78"}
                  />
                ))}
                {/* Ultra-Thin Skin 0.03mm Men's Crown Badge */}
                <ellipse
                  cx="500"
                  cy="545"
                  rx="235"
                  ry="145"
                  fill="#ece0d8"
                  fillOpacity="0.14"
                  stroke="#ece0d8"
                  strokeWidth="5"
                  strokeDasharray="16 12"
                />
                <rect x="240" y="500" width="520" height="88" rx="44" fill="#ece0d8" />
                <text
                  x="500"
                  y="556"
                  textAnchor="middle"
                  fill="#100d0c"
                  fontSize="32"
                  fontWeight="900"
                >
                  SKIN 0.03 mm · SILK BASE
                </text>
              </svg>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
