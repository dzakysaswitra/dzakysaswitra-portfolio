"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { RotateCcw } from "lucide-react";
import { SectionHeader } from "@/components/section-header";
import { useLanguage } from "@/context/language-context";
import { UI_COPY } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type Lang = "en" | "id";

/** Standard normal PDF phi(z) */
function normPdf(z: number): number {
  return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
}

/** Abramowitz & Stegun 7.1.26 rational approximation for standard normal CDF Phi(z) */
function normCdf(z: number): number {
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const poly =
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
    t;
  const erf = 1 - poly * Math.exp(-x * x);
  return 0.5 * (1 + sign * erf);
}

/** Fixed decimals in the reader's number style (id uses a decimal comma). */
function fmt(n: number, digits: number, lang: Lang): string {
  const s = n.toFixed(digits);
  return lang === "id" ? s.replace(".", ",") : s;
}

function fill(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? "");
}

const CONFIDENCE_LEVELS = [
  { alpha: 0.9, pct: 90, z: 1.2816 },
  { alpha: 0.95, pct: 95, z: 1.6449 },
  { alpha: 0.99, pct: 99, z: 2.3263 },
] as const;

type PresetKey = "baseline" | "stress" | "crisis";

const PRESETS: ReadonlyArray<{
  key: PresetKey;
  leveragePct: number;
  volatilityPct: number;
  horizonYrs: number;
  confIdx: 0 | 1 | 2;
}> = [
  { key: "baseline", leveragePct: 0.42, volatilityPct: 5.06, horizonYrs: 4.5, confIdx: 1 },
  { key: "stress", leveragePct: 35, volatilityPct: 18, horizonYrs: 4.5, confIdx: 1 },
  { key: "crisis", leveragePct: 72, volatilityPct: 34, horizonYrs: 4.5, confIdx: 2 },
];

const RISK_FREE = 0.0475; // BI-Rate 4.75% from the TLKM study
const SVG_W = 680;
const SVG_H = 260;
const PAD_L = 34;
const PAD_R = 34;
const BASE_Y = 218;
const PEAK_H = 144;
const Z_MIN = -3.8;
const Z_MAX = 3.8;

const mapX = (z: number) => PAD_L + ((z - Z_MIN) / (Z_MAX - Z_MIN)) * (SVG_W - PAD_L - PAD_R);
const mapY = (z: number) => BASE_Y - (normPdf(z) / 0.39894) * PEAK_H;

function buildCurvePath(zStart: number, zEnd: number, steps: number): string {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const z = zStart + ((zEnd - zStart) * i) / steps;
    d += `${i === 0 ? "M" : "L"}${mapX(z).toFixed(2)} ${mapY(z).toFixed(2)}`;
  }
  return d;
}

const FULL_CURVE = buildCurvePath(Z_MIN, Z_MAX, 160);

type Tone = "emerald" | "amber" | "rose";

const TONE_TEXT: Record<Tone, string> = {
  emerald: "text-emerald-300",
  amber: "text-amber-300",
  rose: "text-rose-400",
};

/** Indicative rating band for a default probability (PEFINDO-style labels). */
function impliedBand(pdPct: number): { code: string; desc: Record<Lang, string>; tone: Tone } {
  if (pdPct < 0.05) return { code: "idAAA", desc: { en: "Prime", id: "Prima" }, tone: "emerald" };
  if (pdPct < 0.5) return { code: "idAA", desc: { en: "High grade", id: "Sangat baik" }, tone: "emerald" };
  if (pdPct < 2.5) return { code: "idA", desc: { en: "Upper medium", id: "Baik" }, tone: "emerald" };
  if (pdPct < 8) return { code: "idBBB", desc: { en: "Investment grade", id: "Layak investasi" }, tone: "amber" };
  if (pdPct < 22) return { code: "idBB", desc: { en: "Speculative", id: "Spekulatif" }, tone: "amber" };
  return { code: "≤ idB", desc: { en: "Distressed", id: "Tertekan" }, tone: "rose" };
}

function RangeControl({
  id,
  label,
  symbol,
  valueText,
  min,
  max,
  step,
  value,
  onChange,
  tone,
  minLabel,
  maxLabel,
}: {
  id: string;
  label: string;
  symbol: string;
  valueText: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  tone: "emerald" | "amber";
  minLabel: string;
  maxLabel: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-slate-100">
          {label}
          <span className="ml-2 font-mono text-[11px] font-normal text-slate-500">{symbol}</span>
        </label>
        <span className={cn("font-mono text-sm font-bold tabular-nums", TONE_TEXT[tone])}>
          {valueText}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={valueText}
        onChange={(e) => onChange(Number(e.target.value))}
        className={cn(
          "mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/12",
          tone === "amber" ? "accent-amber-400" : "accent-emerald-400",
        )}
      />
      <div className="mt-1.5 flex justify-between font-mono text-[10px] text-slate-500">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}

/**
 * Interactive structural credit risk (Merton) and VaR/ES demo, grounded in
 * Dzaky's TLKM01CCN1 study: three steps on top, controls and chart side by
 * side, four equal result boxes below.
 */
export function QuantLabSection() {
  const { lang } = useLanguage();
  const [leveragePct, setLeveragePct] = useState<number>(0.42);
  const [volatilityPct, setVolatilityPct] = useState<number>(5.06);
  const [horizonYrs, setHorizonYrs] = useState<number>(4.5);
  const [confIdx, setConfIdx] = useState<0 | 1 | 2>(1);

  const copy = UI_COPY.sections.quantLab;
  const c = copy.controls;
  const conf = CONFIDENCE_LEVELS[confIdx];

  const m = useMemo(() => {
    const FoverV = Math.max(0.002, leveragePct / 100);
    const sigma = Math.max(0.02, volatilityPct / 100);
    const tau = Math.max(0.5, horizonYrs);

    // Merton distance to default d2 and PD = Phi(-d2)
    const dd =
      (Math.log(1 / FoverV) + (RISK_FREE - 0.5 * sigma * sigma) * tau) / (sigma * Math.sqrt(tau));
    const pdPct = normCdf(-dd) * 100;

    // One-year Gaussian parametric VaR and Expected Shortfall
    const varPct = conf.z * sigma * 100;
    const esPct = (normPdf(conf.z) / (1 - conf.alpha)) * sigma * 100;

    const zVar = -conf.z;
    const varTailPath = `${buildCurvePath(Z_MIN, zVar, 54)}L${mapX(zVar).toFixed(2)} ${BASE_Y}L${mapX(Z_MIN).toFixed(2)} ${BASE_Y}Z`;

    const defaultInChart = -dd > Z_MIN + 0.05;
    const zDefault = Math.min(Z_MAX - 0.1, Math.max(Z_MIN + 0.05, -dd));
    const defaultTailPath = defaultInChart
      ? `${buildCurvePath(Z_MIN, zDefault, 60)}L${mapX(zDefault).toFixed(2)} ${BASE_Y}L${mapX(Z_MIN).toFixed(2)} ${BASE_Y}Z`
      : null;

    return { dd, pdPct, varPct, esPct, zVar, varTailPath, defaultInChart, zDefault, defaultTailPath, band: impliedBand(pdPct) };
  }, [leveragePct, volatilityPct, horizonYrs, conf]);

  const applyPreset = (p: (typeof PRESETS)[number]) => {
    setLeveragePct(p.leveragePct);
    setVolatilityPct(p.volatilityPct);
    setHorizonYrs(p.horizonYrs);
    setConfIdx(p.confIdx);
  };

  const pdTone: Tone = m.pdPct < 1 ? "emerald" : m.pdPct < 15 ? "amber" : "rose";
  const readouts: Array<{ key: string; label: string; value: string; hint: string; tone: Tone }> = [
    {
      key: "dd",
      label: copy.readouts.dd.label[lang],
      value: `${fmt(m.dd, 2, lang)}σ`,
      hint: copy.readouts.dd.hint[lang],
      tone: m.dd >= 3 ? "emerald" : m.dd >= 1.5 ? "amber" : "rose",
    },
    {
      key: "pd",
      label: copy.readouts.pd.label[lang],
      value: m.pdPct < 0.005 ? `< ${fmt(0.01, 2, lang)}%` : `${fmt(m.pdPct, 2, lang)}%`,
      hint: fill(copy.readouts.pd.hint[lang], { t: fmt(horizonYrs, 1, lang) }),
      tone: pdTone,
    },
    {
      key: "var",
      label: copy.readouts.var.label[lang],
      value: `−${fmt(m.varPct, 1, lang)}%`,
      hint: fill(copy.readouts.var.hint[lang], { es: `−${fmt(m.esPct, 1, lang)}%`, conf: `${conf.pct}%` }),
      tone: "amber",
    },
    {
      key: "rating",
      label: copy.readouts.rating.label[lang],
      value: m.band.code,
      hint: `${m.band.desc[lang]} · ${copy.readouts.rating.hint[lang]}`,
      tone: m.band.tone,
    },
  ];

  return (
    <section id="quant-lab" className="relative z-10 scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader kicker={copy.kicker[lang]} title={copy.title[lang]} lead={copy.lead[lang]} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          data-spot="card"
          className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526]/90"
        >
          {/* How to use it, in three steps */}
          <ol className="grid grid-cols-1 border-b border-white/10 sm:grid-cols-3">
            {copy.steps.map((step, i) => (
              <li
                key={step.en}
                className={cn(
                  "flex items-center gap-3 px-6 py-4 sm:px-7",
                  i > 0 && "border-t border-white/8 sm:border-t-0 sm:border-l",
                )}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-emerald-400/45 font-mono text-[11px] font-semibold text-emerald-300">
                  {i + 1}
                </span>
                <span className="text-sm leading-snug text-slate-300">{step[lang]}</span>
              </li>
            ))}
          </ol>

          {/* Scenario presets */}
          <div className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-[#0a101f]/80 px-6 py-4 sm:px-7">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
              {copy.presetsLabel[lang]}
            </span>
            {PRESETS.map((preset) => {
              const selected =
                Math.abs(leveragePct - preset.leveragePct) < 0.05 &&
                Math.abs(volatilityPct - preset.volatilityPct) < 0.1 &&
                Math.abs(horizonYrs - preset.horizonYrs) < 0.05 &&
                confIdx === preset.confIdx;
              return (
                <button
                  key={preset.key}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => applyPreset(preset)}
                  className={cn(
                    "cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                    selected
                      ? "bg-emerald-500 text-slate-950"
                      : "border border-white/12 bg-white/[0.03] text-slate-300 hover:border-emerald-400/50 hover:text-emerald-300",
                  )}
                >
                  {copy.presets[preset.key][lang]}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => applyPreset(PRESETS[0])}
              className="ml-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:border-white/25 hover:text-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{copy.reset[lang]}</span>
            </button>
          </div>

          {/* Controls and chart, two equal columns */}
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="space-y-6 border-b border-white/8 p-6 sm:p-7 lg:border-r lg:border-b-0">
              <RangeControl
                id="quant-leverage"
                label={c.leverage.label[lang]}
                symbol={c.leverage.symbol}
                valueText={`${fmt(leveragePct, leveragePct < 1 ? 2 : 0, lang)}%`}
                min={0.42}
                max={85}
                step={0.5}
                value={leveragePct}
                onChange={setLeveragePct}
                tone="emerald"
                minLabel={`${fmt(0.42, 2, lang)}% · ${c.leverage.min[lang]}`}
                maxLabel={`85% · ${c.leverage.max[lang]}`}
              />
              <RangeControl
                id="quant-vol"
                label={c.volatility.label[lang]}
                symbol={c.volatility.symbol}
                valueText={`${fmt(volatilityPct, 2, lang)}%`}
                min={5}
                max={60}
                step={0.5}
                value={volatilityPct}
                onChange={setVolatilityPct}
                tone="amber"
                minLabel={`5% · ${c.volatility.min[lang]}`}
                maxLabel={`60% · ${c.volatility.max[lang]}`}
              />
              <RangeControl
                id="quant-horizon"
                label={c.horizon.label[lang]}
                symbol={c.horizon.symbol}
                valueText={`${fmt(horizonYrs, 1, lang)} ${lang === "en" ? "yrs" : "thn"}`}
                min={1}
                max={10}
                step={0.5}
                value={horizonYrs}
                onChange={setHorizonYrs}
                tone="emerald"
                minLabel={c.horizon.min[lang]}
                maxLabel={c.horizon.max[lang]}
              />
              <div>
                <span className="block text-sm font-semibold text-slate-100">{c.confidence.label[lang]}</span>
                <div className="mt-3 grid grid-cols-3 gap-2" role="group" aria-label={c.confidence.label[lang]}>
                  {CONFIDENCE_LEVELS.map((item, idx) => (
                    <button
                      key={item.pct}
                      type="button"
                      aria-pressed={confIdx === idx}
                      onClick={() => setConfIdx(idx as 0 | 1 | 2)}
                      className={cn(
                        "cursor-pointer rounded-lg py-2 font-mono text-xs font-semibold transition-colors",
                        confIdx === idx
                          ? "bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/50"
                          : "border border-white/10 bg-[#0b1120] text-slate-400 hover:text-slate-100",
                      )}
                    >
                      {item.pct}%
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-slate-100">{copy.chartTitle[lang]}</span>
                <div className="flex items-center gap-3 font-mono text-[10px]">
                  <span className="inline-flex items-center gap-1.5 text-amber-300">
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    VaR {conf.pct}%
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-rose-300">
                    <span className="h-2 w-2 rounded-full bg-rose-400" />
                    {copy.defaultZone[lang]}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 items-center rounded-xl border border-white/8 bg-[#070b14] p-2">
                <svg viewBox={`0 0 ${SVG_W} ${SVG_H}`} className="h-auto w-full" role="img" aria-label={copy.chartTitle[lang]}>
                  <defs>
                    <linearGradient id="quant-curve-grad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="65%" stopColor="#34d399" />
                      <stop offset="100%" stopColor="#f59e0b" />
                    </linearGradient>
                  </defs>

                  {[-3, -2, -1, 0, 1, 2, 3].map((z) => (
                    <g key={z}>
                      <line
                        x1={mapX(z)}
                        x2={mapX(z)}
                        y1={36}
                        y2={BASE_Y}
                        stroke={z === 0 ? "rgba(248,250,252,0.16)" : "rgba(248,250,252,0.06)"}
                        strokeDasharray={z === 0 ? "3 4" : undefined}
                      />
                      <text x={mapX(z)} y={BASE_Y + 18} textAnchor="middle" fill="#64748b" fontSize="11" fontFamily="var(--font-mono)">
                        {z === 0 ? "μ" : `${z > 0 ? "+" : "−"}${Math.abs(z)}σ`}
                      </text>
                    </g>
                  ))}

                  <line x1={PAD_L} x2={SVG_W - PAD_R} y1={BASE_Y} y2={BASE_Y} stroke="rgba(248,250,252,0.22)" strokeWidth="1" />

                  <path d={m.varTailPath} fill="rgba(245,158,11,0.28)" />
                  {m.defaultTailPath ? <path d={m.defaultTailPath} fill="rgba(244,63,94,0.34)" /> : null}

                  <line
                    x1={mapX(m.zVar)}
                    x2={mapX(m.zVar)}
                    y1={mapY(m.zVar) - 18}
                    y2={BASE_Y}
                    stroke="#fbbf24"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  <text
                    x={mapX(m.zVar) - 6}
                    y={Math.max(26, mapY(m.zVar) - 24)}
                    textAnchor="end"
                    fill="#fbbf24"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="var(--font-mono)"
                  >
                    VaR {conf.pct}%
                  </text>

                  {m.defaultInChart ? (
                    <g>
                      <line x1={mapX(m.zDefault)} x2={mapX(m.zDefault)} y1={32} y2={BASE_Y} stroke="#fb7185" strokeWidth="2" />
                      <text
                        x={Math.min(SVG_W - PAD_R - 6, Math.max(PAD_L + 6, mapX(m.zDefault)))}
                        y={22}
                        textAnchor={m.zDefault > 1.8 ? "end" : m.zDefault < -1.8 ? "start" : "middle"}
                        fill="#fda4af"
                        fontSize="11"
                        fontWeight="600"
                        fontFamily="var(--font-mono)"
                      >
                        {lang === "en" ? "Default" : "Gagal bayar"} (−{fmt(m.dd, 2, lang)}σ)
                      </text>
                    </g>
                  ) : (
                    <text x={PAD_L + 8} y={24} fill="#34d399" fontSize="11" fontWeight="600" fontFamily="var(--font-mono)">
                      ← {fill(copy.barrierFar[lang], { dd: fmt(m.dd, 1, lang) })}
                    </text>
                  )}

                  <path d={FULL_CURVE} fill="none" stroke="url(#quant-curve-grad)" strokeWidth="2.8" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>

          {/* Four equal result boxes */}
          <div className="grid grid-cols-2 gap-3 border-t border-white/10 p-6 sm:p-7 lg:grid-cols-4">
            {readouts.map((r) => (
              <div key={r.key} className="flex flex-col rounded-xl border border-white/8 bg-[#10182b] p-4">
                <span className="text-xs font-semibold text-slate-300">{r.label}</span>
                <span className={cn("mt-2 font-mono text-xl font-bold tabular-nums sm:text-2xl", TONE_TEXT[r.tone])}>
                  {r.value}
                </span>
                <span className="mt-auto pt-2 text-[11px] leading-snug text-slate-500">{r.hint}</span>
              </div>
            ))}
          </div>

          <p className="border-t border-white/8 px-6 py-4 font-mono text-[11px] leading-relaxed text-slate-500 sm:px-7">
            <span className="mr-2 font-semibold text-slate-400">{copy.formulaLabel[lang]}</span>
            {copy.formulaNote[lang]}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
