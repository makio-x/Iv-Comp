import React from 'react';
import {
  ArrowLeftRight,
  Eye,
  EyeOff,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Volume2,
  VolumeX,
  Waves,
} from 'lucide-react';
import { COMBINATION_MODES, CombinationMode, VisualEffect } from '../data/ivData';
import { Translations } from '../data/i18n';
import { SolutionPicker } from './SolutionPicker';

export interface ParticleState {
  id: number;
  x: number;
  y: number;
  rf: number;
  r: number;
  st: 'fall' | 'slide' | 'rest' | 'neck' | 'plug' | 'wash' | 'oil' | 'mol';
  t: number;
  vt: number;
  ph: number;
  vx: number;
  sl: boolean;
  jx: number;
}

export interface BlobState {
  id: number;
  x: number;
  y: number;
  vy: number;
  r: number;
  l: number;
}

export interface SimulationSnapshot {
  t: number;
  running: boolean;
  paused: boolean;
  shown: boolean;
  ca: string;
  cb: string;
  bagFill: string;
  lumStroke: string;
  lum2Stroke: string;
  lum2Opacity: number;
  frontRadius: number;
  frontFill: string;
  frontOpacity: number;
  emuHeight: number;
  plungerOffset: number;
  branchOpacity: number;
  dropCy: number;
  dropR: number;
  dropletTrail: { y: number; r: number; opacity: number }[];
  meniscusPhase: number;
  meniscusAmp: number;
  rippleRx: number;
  rippleRy: number;
  rippleOpacity: number;
  flowOffset: number;
  potency: number;
  potencyHistory: { t: number; v: number }[];
  flowRatePct: number;
  plug: number;
  molVisible: boolean;
  particles: ParticleState[];
  blobs: BlobState[];
  caption: string;
}

interface IvApparatusProps {
  solutionAId: string;
  solutionAName: string;
  solutionBId: string;
  solutionBName: string;
  mode: CombinationMode;
  timeScale: number;
  flowRatePct: number;
  effect: VisualEffect;
  sim: SimulationSnapshot;
  soundEnabled: boolean;
  visualEffectsEnabled: boolean;
  t: Translations;
  onToggleSound: () => void;
  onChangeSolutionA: (nextId: string) => void;
  onChangeSolutionB: (nextId: string) => void;
  onSwapSolutions: () => void;
  onChangeMode: (nextMode: CombinationMode) => void;
  onChangeTimeScale: (nextScale: number) => void;
  onChangeFlowRate: (nextPct: number) => void;
  onStartMix: () => void;
  onTogglePause: () => void;
  onStepForward: () => void;
  onFlushLine: () => void;
  onToggleRevealChemistry: () => void;
  onReset: () => void;
}

const TIME_SCALES = [4, 2, 1, 0.5];

export const IvApparatus: React.FC<IvApparatusProps> = ({
  solutionAId,
  solutionAName,
  solutionBId,
  solutionBName,
  mode,
  timeScale,
  flowRatePct,
  effect,
  sim,
  soundEnabled,
  visualEffectsEnabled,
  t,
  onToggleSound,
  onChangeSolutionA,
  onChangeSolutionB,
  onSwapSolutions,
  onChangeMode,
  onChangeTimeScale,
  onChangeFlowRate,
  onStartMix,
  onTogglePause,
  onStepForward,
  onFlushLine,
  onToggleRevealChemistry,
  onReset,
}) => {
  const isSameBag = mode === 'b';
  const amp = visualEffectsEnabled ? sim.meniscusAmp : 0;
  const waveLeft = 214 + Math.sin(sim.meniscusPhase) * amp;
  const waveCenter = 214 - Math.cos(sim.meniscusPhase * 1.15) * amp * 1.15;
  const waveRight = 214 + Math.sin(sim.meniscusPhase + 1.4) * amp;
  const waveCtrlY = 214 + (waveLeft - 214) * 0.45 - amp * 0.65;
  const meniscusSurfacePath = `M 102 ${waveLeft.toFixed(2)} Q 109 ${waveCtrlY.toFixed(2)} 115 ${waveCenter.toFixed(2)} T 128 ${waveRight.toFixed(2)}`;
  const meniscusBodyPath = `${meniscusSurfacePath} L 128 228 L 102 228 Z`;
  const subWaveLeft = 215.5 + Math.cos(sim.meniscusPhase * 0.85) * (amp * 0.65);
  const subWaveCenter = 215.5 + Math.sin(sim.meniscusPhase * 1.05) * (amp * 0.75);
  const subWaveRight = 215.5 + Math.cos(sim.meniscusPhase * 0.85 + 1.2) * (amp * 0.65);
  const subWavePath = `M 102 ${subWaveLeft.toFixed(2)} Q 109 ${(215.5 - amp * 0.4).toFixed(2)} 115 ${subWaveCenter.toFixed(2)} T 128 ${subWaveRight.toFixed(2)} L 128 228 L 102 228 Z`;

  const patencyState =
    sim.plug < 1
      ? { label: t.patent, glyph: '●', className: 'text-emerald-700 dark:text-emerald-400' }
      : sim.plug < 14
        ? { label: t.slowing, glyph: '▲', className: 'text-amber-700 dark:text-amber-400' }
        : { label: t.occluded, glyph: '✖', className: 'text-rose-700 dark:text-rose-400' };

  const speedIndicator =
    flowRatePct < 75
      ? { label: t.speedSlow, cls: 'text-slate-600 dark:text-slate-300' }
      : flowRatePct <= 125
        ? { label: t.speedNormal, cls: 'text-emerald-700 dark:text-emerald-400' }
        : flowRatePct <= 165
          ? { label: t.speedFast, cls: 'text-amber-700 dark:text-amber-400' }
          : { label: t.speedRapid, cls: 'text-rose-700 dark:text-rose-400' };

  return (
    <div className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      {/* Integrated High-Resolution Telemetry Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-[1fr_1fr_1.15fr_1.35fr] gap-px bg-slate-200 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-800">
        <div className="bg-slate-50/95 dark:bg-slate-950/85 px-3 sm:px-3.5 py-2 sm:py-2.5">
          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {t.elapsedTime}
          </div>
          <div className="font-mono tabular-nums text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
            {sim.t.toFixed(1)} <span className="text-xs font-normal text-slate-500">s</span>
          </div>
        </div>

        <div className="bg-slate-50/95 dark:bg-slate-950/85 px-3 sm:px-3.5 py-2 sm:py-2.5">
          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {t.effectiveFlow}
          </div>
          <div className="font-mono tabular-nums text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
            {Math.round(sim.flowRatePct)}
            <span className="text-xs font-normal text-slate-500 ml-0.5">%</span>
          </div>
        </div>

        <div className="bg-slate-50/95 dark:bg-slate-950/85 px-3 sm:px-3.5 py-2 sm:py-2.5">
          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {t.lineStatus}
          </div>
          <div className={`font-mono text-sm font-semibold mt-0.5 ${patencyState.className}`}>
            {patencyState.glyph} {patencyState.label}
          </div>
        </div>

        <div className="bg-slate-50/95 dark:bg-slate-950/85 px-3 sm:px-3.5 py-2 sm:py-2.5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {t.routeLabel}
            </div>
            <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate mt-0.5">
              {mode === 'y' ? t.routeY : mode === 'b' ? t.routeBag : t.routeSeq}
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            title={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <span className="hidden xl:inline">{t.sound}</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden xl:inline">{t.muted}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Apparatus Canvas */}
      <div className="relative flex flex-col items-center justify-center px-2.5 sm:px-4 py-3.5 sm:py-5 bg-slate-50/40 dark:bg-slate-950/40">
        {/* Top Row: Solution A, Swap, Solution B, and Combination Mode integrated to the right */}
        <div className="w-full grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_auto_1fr] lg:grid-cols-[1fr_auto_1fr_1.05fr] gap-2 sm:gap-2.5 items-end mb-4 sm:mb-5">
          <div className="min-w-0">
            <SolutionPicker
              id="card-solution-a"
              label={t.solutionALabel}
              value={solutionAId}
              onChange={onChangeSolutionA}
            />
          </div>
          <button
            type="button"
            onClick={onSwapSolutions}
            title={t.swapAria}
            aria-label={t.swapAria}
            className="h-[38px] px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <div className="col-span-2 sm:col-span-1 min-w-0">
            <SolutionPicker
              id="card-solution-b"
              label={t.solutionBLabel}
              value={solutionBId}
              onChange={onChangeSolutionB}
            />
          </div>

          <div className="col-span-2 lg:col-span-1 min-w-0">
            <label
              htmlFor="card-combination-mode"
              className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1"
            >
              {t.howCombined}
            </label>
            <select
              id="card-combination-mode"
              value={mode}
              onChange={(e) => onChangeMode(e.target.value as CombinationMode)}
              className="w-full h-[38px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs sm:text-sm font-medium focus:outline-2 focus:outline-blue-600 cursor-pointer"
            >
              {COMBINATION_MODES.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Balanced 3-Column Visual Stage: Left Time Scale | Center IV Bag | Right Flow Rate Slider */}
        <div
          dir="ltr"
          className="w-full max-w-2xl mx-auto grid grid-cols-[58px_1fr_66px] sm:grid-cols-[96px_1fr_104px] items-center gap-1.5 sm:gap-5"
        >
          {/* Left: Vertical Time Scale Quick-Access Buttons */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 text-center leading-tight">
              {t.timeScale}
            </span>
            <div
              className="flex flex-col gap-1.5 w-full"
              role="group"
              aria-label={t.timeScale}
            >
              {TIME_SCALES.map((scale) => {
                const active = timeScale === scale;
                return (
                  <button
                    key={scale}
                    type="button"
                    onClick={() => onChangeTimeScale(scale)}
                    aria-pressed={active}
                    className={`w-full py-1.5 sm:py-2 px-1.5 sm:px-2 rounded-lg border font-mono text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {scale}x
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center: IV Bag + Drip Chamber + Y-Site SVG */}
          <div className="flex justify-center">
            <svg
              className="w-full max-w-[285px] h-auto select-none"
              viewBox="0 0 240 345"
              role="img"
              aria-label={`IV infusion diagram showing ${solutionAName} and ${solutionBName}`}
            >
              <defs>
                <clipPath id="iv-bag-liquid-clip">
                  <rect x="55" y="45" width="120" height="120" rx="18" />
                </clipPath>
                <clipPath id="iv-drip-clip">
                  <rect x="103" y="186" width="24" height="40" rx="6" />
                </clipPath>
                <filter id="iv-plume-blur">
                  <feGaussianBlur stdDeviation="4" />
                </filter>
                <filter id="iv-front-blur">
                  <feGaussianBlur stdDeviation="10" />
                </filter>
                <filter id="iv-droplet-glow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="1.8" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <radialGradient id="iv-droplet-grad" cx="38%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#e0f2fe" />
                  <stop offset="48%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#0284c7" />
                </radialGradient>
              </defs>

              {/* Hanger loop */}
              <circle cx="115" cy="14" r="7" fill="none" stroke="#64748b" strokeWidth="3" />

              {/* IV Bag shell */}
              <rect
                x="50"
                y="25"
                width="130"
                height="145"
                rx="22"
                className="fill-slate-200/80 dark:fill-slate-800/90 stroke-slate-500 dark:stroke-slate-500"
                strokeWidth="3"
              />

              {/* Injection port */}
              <rect x="146" y="19" width="12" height="9" rx="2" fill="#94a3b8" />

              {/* Liquid body inside bag */}
              <rect
                x="55"
                y="45"
                width="120"
                height="120"
                rx="18"
                fill={sim.bagFill}
                opacity="0.9"
                style={{ transition: sim.running ? 'fill 1.8s ease' : 'none' }}
              />

              {/* Clipped mixing effects inside bag */}
              <g clipPath="url(#iv-bag-liquid-clip)">
                <circle
                  cx="152"
                  cy="45"
                  r={sim.frontRadius}
                  fill={sim.frontFill}
                  opacity={sim.frontOpacity}
                  filter={visualEffectsEnabled ? 'url(#iv-front-blur)' : undefined}
                />
                <g filter={visualEffectsEnabled ? 'url(#iv-plume-blur)' : undefined}>
                  {sim.blobs.map((blob) => {
                    const op = Math.max(0, 0.9 - blob.l * 0.2);
                    return (
                      <circle
                        key={blob.id}
                        cx={blob.x + Math.sin(blob.l * 3 + blob.x) * 3}
                        cy={blob.y}
                        r={blob.r}
                        fill={sim.cb}
                        opacity={op}
                      />
                    );
                  })}
                </g>
                <rect
                  x="55"
                  y="45"
                  width="120"
                  height={sim.emuHeight}
                  fill="#fef08a"
                  opacity="0.92"
                />
              </g>

              {/* Bag graduation ticks & labels */}
              <g className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.5">
                <line x1="65" y1="70" x2="80" y2="70" />
                <line x1="65" y1="100" x2="86" y2="100" />
                <line x1="65" y1="130" x2="80" y2="130" />
              </g>
              <g fontSize="9" className="fill-slate-600 dark:fill-slate-400 font-mono">
                <text x="148" y="104">50mL</text>
                <text x="148" y="134">25mL</text>
              </g>
              <text x="62" y="62" fontSize="10" fontWeight="700" fill="#1e293b" className="font-mono">
                {solutionAId}
              </text>

              {/* Drip chamber */}
              <rect x="107" y="170" width="16" height="14" fill="#94a3b8" />
              <rect
                x="101"
                y="184"
                width="28"
                height="44"
                rx="8"
                className="fill-slate-50 dark:fill-slate-800 stroke-slate-500"
                strokeWidth="2"
              />
              {/* Drip nozzle tip */}
              <path d="M112 184 H118 L116 189 H114 Z" fill="#64748b" />
              {/* Oscillating fluid meniscus pool inside drip chamber */}
              <g clipPath="url(#iv-drip-clip)">
                {visualEffectsEnabled && (
                  <path d={subWavePath} fill={sim.ca} opacity="0.45" />
                )}
                <path d={meniscusBodyPath} fill={sim.ca} opacity="0.92" />
                <path
                  d={meniscusSurfacePath}
                  fill="none"
                  stroke="#e0f2fe"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  opacity="0.88"
                />
              </g>

              {/* Main IV tubing */}
              <path
                d="M115 228 V328"
                stroke="#94a3b8"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
              />
              <path d="M115 228 V326" stroke={sim.lumStroke} strokeWidth="5" fill="none" />
              <path
                d="M115 262 V326"
                stroke={sim.lum2Stroke}
                strokeWidth="5"
                fill="none"
                opacity={sim.lum2Opacity}
              />
              <path
                d="M115 228 V326"
                stroke="#ffffff"
                strokeWidth="1.4"
                strokeDasharray="2 7"
                strokeDashoffset={sim.flowOffset}
                opacity="0.7"
                fill="none"
              />

              {/* Y-site branch */}
              {!isSameBag && (
                <g>
                  <path
                    d="M172 232 Q130 232 115 262"
                    stroke="#94a3b8"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M172 232 Q130 232 115 262"
                    stroke={sim.cb}
                    strokeWidth="3"
                    fill="none"
                    opacity={sim.branchOpacity}
                  />
                  <circle cx="115" cy="262" r="4" fill="#2563eb" />
                  <text
                    x="124"
                    y="282"
                    fontSize="10"
                    fontWeight="700"
                    className="fill-blue-700 dark:fill-blue-400"
                  >
                    Y-site
                  </text>
                </g>
              )}

              {/* Syringe / Secondary source */}
              <g transform={isSameBag ? 'translate(-4, -212)' : undefined}>
                <rect
                  x="172"
                  y="222"
                  width="38"
                  height="20"
                  rx="6"
                  fill={sim.cb}
                  stroke="#64748b"
                  strokeWidth="2"
                />
                <rect
                  x="210"
                  y="228"
                  width="8"
                  height="8"
                  rx="2"
                  fill="#64748b"
                  transform={`translate(${sim.plungerOffset}, 0)`}
                />
                <path d="M172 232 H160" stroke="#64748b" strokeWidth="2" />
                <text
                  x="191"
                  y="235"
                  fontSize="8.5"
                  fontWeight="700"
                  fill="#1e293b"
                  textAnchor="middle"
                  className="font-mono"
                >
                  {solutionBId}
                </text>
              </g>

              {/* Glowing droplet trail, falling droplet & meniscus ripple */}
              {visualEffectsEnabled && sim.dropletTrail.length > 0 && (
                <g filter="url(#iv-droplet-glow)">
                  <line
                    x1="115"
                    y1={sim.dropletTrail[sim.dropletTrail.length - 1].y}
                    x2="115"
                    y2={sim.dropCy}
                    stroke="#7dd3fc"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    opacity="0.4"
                  />
                  {sim.dropletTrail.map((pt, idx) => (
                    <circle
                      key={idx}
                      cx="115"
                      cy={pt.y}
                      r={pt.r}
                      fill="#38bdf8"
                      opacity={pt.opacity}
                    />
                  ))}
                </g>
              )}
              {sim.dropR > 0.1 && (
                <circle
                  cx="115"
                  cy={sim.dropCy}
                  r={sim.dropR}
                  fill={visualEffectsEnabled ? 'url(#iv-droplet-grad)' : '#0284c7'}
                  filter={visualEffectsEnabled ? 'url(#iv-droplet-glow)' : undefined}
                />
              )}
              <ellipse
                cx="115"
                cy={waveCenter}
                rx={sim.rippleRx}
                ry={sim.rippleRy}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.15"
                opacity={sim.rippleOpacity}
              />

              {/* Distal Luer connector */}
              <rect x="109" y="326" width="12" height="9" rx="2" fill="#64748b" />

              {/* Active particles */}
              <g>
                {sim.particles.map((p) => {
                  if (p.st === 'mol') {
                    return (
                      <circle
                        key={p.id}
                        cx={p.x}
                        cy={p.y}
                        r={2.2}
                        fill="none"
                        stroke="#dc2626"
                        strokeWidth="1.25"
                      />
                    );
                  }
                  const r =
                    p.st === 'neck' || p.st === 'plug' || p.st === 'wash'
                      ? Math.min(p.r, 1.7)
                      : p.r;
                  return (
                    <circle
                      key={p.id}
                      cx={p.x}
                      cy={p.y}
                      r={r}
                      fill={p.st === 'plug' ? '#e2e8f0' : '#ffffff'}
                      stroke="#64748b"
                      strokeWidth="0.7"
                      opacity="0.95"
                    />
                  );
                })}
              </g>
            </svg>
          </div>

          {/* Right: Vertical Flow Rate Slider + Value + Speed Indicator */}
          <div className="flex flex-col items-center gap-2">
            <div className="text-center">
              <label
                htmlFor="vertical-flow-rate"
                className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 leading-tight"
              >
                {t.flowRate}
              </label>
              <div className="font-mono tabular-nums text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                {flowRatePct}%
              </div>
              <div className={`text-[11px] font-semibold ${speedIndicator.cls}`}>
                {speedIndicator.label}
              </div>
            </div>

            <div className="relative h-32 sm:h-40 w-9 sm:w-10 flex items-center justify-center">
              <input
                id="vertical-flow-rate"
                type="range"
                min={30}
                max={200}
                value={flowRatePct}
                onChange={(e) => onChangeFlowRate(Number(e.target.value))}
                aria-label={`${t.flowRate}: ${flowRatePct}% (${speedIndicator.label})`}
                className="w-28 sm:w-36 h-2 -rotate-90 accent-blue-600 cursor-pointer"
              />
            </div>

            <div className="flex flex-col items-center font-mono text-[10px] text-slate-400 dark:text-slate-500">
              <span>200%</span>
              <span>30%</span>
            </div>
          </div>
        </div>

        {/* Reaction Caption */}
        <p className="mt-2 min-h-[20px] px-1 text-center text-xs font-medium text-slate-600 dark:text-slate-300">
          {sim.caption || t.readyCaption}
        </p>
      </div>

      {/* Stage Action Bar */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 px-3 sm:px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        {!sim.running ? (
          <button
            type="button"
            onClick={onStartMix}
            className="col-span-2 sm:col-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.mix}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onTogglePause}
            className="col-span-2 sm:col-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {sim.paused ? (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.resume}</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.pause}</span>
              </>
            )}
          </button>
        )}

        <button
          type="button"
          onClick={onStepForward}
          title="Advance simulation by 1 second"
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.step1s}</span>
        </button>

        <button
          type="button"
          onClick={onFlushLine}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Waves className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.flushLine}</span>
        </button>

        <button
          type="button"
          onClick={onToggleRevealChemistry}
          disabled={!sim.running}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-45 disabled:cursor-not-allowed text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {sim.molVisible ? (
            <>
              <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.hideChem}</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.revealChem}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onReset}
          className="sm:ms-auto inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.reset}</span>
        </button>
      </div>

      {/* Hidden reaction visual callout indicator if applicable */}
      {sim.running && effect === 'hidden' && sim.molVisible && (
        <div className="px-4 py-2 border-t border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/30 text-xs text-rose-800 dark:text-rose-200">
          Red molecular rings highlight degraded or bound drug (illustrative). Visually, the bag remains completely clear.
        </div>
      )}
    </div>
  );
};
