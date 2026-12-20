import React, { useMemo, useState } from 'react';
import { AlertOctagon, CheckCircle2, Info, ShieldAlert } from 'lucide-react';
import {
  CASSINI_BOUNDS,
  CassiniBoundKey,
  CMB_MISSING_BRICKS,
  G_EXT_OPTIONS,
  GExtKey,
  LAW_OPTIONS,
  LawKey,
  RADIAL_LANDMARKS,
  ReadingMode,
} from '../../data/vcgData';

interface Tab2CassiniProps {
  mode: ReadingMode;
}

// Compute 1 - mu(x) in log10 scale for strong-field tail visualization
function strongFieldTailLog10(law: LawKey, x: number): number {
  let val = 1e-16;
  if (law === 'mu2d') {
    const s = Math.sqrt(2 * x);
    val = (1 + s) * Math.exp(-s);
  } else if (law === 'rar') {
    val = Math.exp(-Math.sqrt(x));
  } else if (law === 'mu1') {
    val = 1 / (1 + x);
  } else {
    val = 1 - x / Math.sqrt(1 + x * x);
  }
  return Math.max(-16, Math.log10(Math.max(val, 1e-16)));
}

export const Tab2Cassini: React.FC<Tab2CassiniProps> = ({ mode }) => {
  const [gExtKey, setGExtKey] = useState<GExtKey>('nominal');
  const [boundKey, setBoundKey] = useState<CassiniBoundKey>('park2026');
  const [lawKey, setLawKey] = useState<LawKey>('mu2d');
  const [activeLandmarkId, setActiveLandmarkId] = useState<string>('mond_zone');

  const gExt = G_EXT_OPTIONS[gExtKey];
  const bound = CASSINI_BOUNDS[boundKey];
  const activeLaw = LAW_OPTIONS[lawKey];
  const activeLandmark =
    RADIAL_LANDMARKS.find((l) => l.id === activeLandmarkId) || RADIAL_LANDMARKS[2];

  // Exact sigma calculation for displayed law
  const activeQ2In26 = lawKey === 'rar' ? gExt.rarQ2 : gExt.mu2dQ2; // in 10^-26 s^-2
  const activeSigma = useMemo(() => {
    if (lawKey === 'mu2d') {
      return boundKey === 'park2026' ? gExt.sigmaPark : gExt.sigmaHees;
    }
    // For RAR / McGaugh at nominal: (33.9 - mean) / err
    const q2In27 = activeQ2In26 * 10;
    return Number(((q2In27 - bound.mean) / bound.err).toFixed(1));
  }, [lawKey, boundKey, gExt, activeQ2In26, bound]);

  // Strong-field SVG curve path points (x from 1 to 200)
  const curvePaths = useMemo(() => {
    const xValues: number[] = [];
    for (let i = 0; i <= 50; i++) {
      const logX = (i / 50) * 2.3; // 10^0 = 1 to 10^2.3 ≈ 200
      xValues.push(Math.pow(10, logX));
    }

    const toSvgX = (x: number) => 56 + (Math.log10(x) / 2.3) * 404;
    const toSvgY = (logVal: number) => 24 + ((0 - logVal) / 10) * 166; // y from 0 to -10

    const buildPath = (key: LawKey) =>
      xValues
        .map((x, idx) => {
          const yVal = Math.max(-10, strongFieldTailLog10(key, x));
          return `${idx === 0 ? 'M' : 'L'} ${toSvgX(x).toFixed(1)} ${toSvgY(yVal).toFixed(1)}`;
        })
        .join(' ');

    return {
      mu2d: buildPath('mu2d'),
      rar: buildPath('rar'),
      mu1: buildPath('mu1'),
      mu2: buildPath('mu2'),
    };
  }, []);

  // Gauge scale max = 5.0 (in 10^-26 s^-2)
  const gaugeMax = 5.0;
  const boundUpperIn26 = (bound.mean + 2 * bound.err) / 10; // 2-sigma envelope in 10^-26

  return (
    <div className="space-y-8">
      {/* En-tête + Verdict mécanique */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="vcg-scale-xs font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-sky-400">
            Étape 2 sur 7 · Note V45 (commits 49ee429 → b3af346, merge 48e8e74)
          </p>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-rose-700 dark:text-rose-400">
            <AlertOctagon className="h-4 w-4 shrink-0" aria-hidden="true" />
            VERDICT MÉCANIQUE : EXCLU ({gExt.sigmaPark.toString().replace('.', ',')} σ)
          </span>
        </div>

        <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
          Le Mur de Cassini &amp; l&apos;Étau des 8 800 UA
        </h1>

        <p className="mt-3 text-slate-700 dark:text-slate-300">
          {mode === 'public'
            ? "Comment une loi de gravité qui passe avec une précision parfaite à l'orbite de Saturne peut-elle pourtant être exclue à 19,3 σ par la sonde Cassini ? La réponse vient de très loin : à 8 800 fois la distance Terre–Soleil, la Voie lactée déforme le bord du Système solaire et renvoie une force de marée (le quadrupôle Q2) jusqu'à Saturne."
            : "En formulation QUMOND universelle non filtrée, la décroissance exponentielle locale de 1 - μ2D(x) protège intégralement les éphémérides radiales à 9,54 UA (ν - 1 ≈ 0 en float64). Mais la brisure de symétrie sphérique induite par le champ externe galactique g_ext autour du rayon de transition r_M ≈ 8 800 UA projette un moment quadrupolaire Q2 dans le Système solaire interne qui dépasse de plus d'un ordre de grandeur la borne radio-science de Cassini."}
        </p>
      </section>

      {/* Schéma radial interactif (échelle logarithmique) */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            Carte radiale du Soleil aux binaires larges (échelle logarithmique)
          </h2>
          <span className="vcg-scale-xs text-xs text-slate-500 dark:text-slate-400">
            Touchez un repère pour l&apos;inspecter
          </span>
        </div>

        {/* SVG Radial Diagram */}
        <div className="mt-4 w-full overflow-hidden">
          <svg
            viewBox="0 0 680 185"
            className="w-full h-auto"
            role="img"
            aria-label="Schéma radial logarithmique du Système solaire : Terre à 1 UA, Saturne à 9,54 UA, zone de transition MOND vers 8 800 UA et fenêtre Gaia DR4 de 2 000 à 20 000 UA"
          >
            {/* Gaia DR4 shaded band (log10(2000)=3.30 to log10(20000)=4.30 -> x from ~480 to ~610) */}
            <rect
              x="472"
              y="26"
              width="148"
              height="94"
              rx="6"
              className="fill-blue-500/10 dark:fill-sky-400/15 stroke-blue-500/40 dark:stroke-sky-400/40"
              strokeDasharray="4 4"
            />
            <text
              x="546"
              y="43"
              textAnchor="middle"
              className="fill-blue-800 dark:fill-sky-300 text-[10px] font-mono font-semibold"
            >
              GAIA DR4 (2 000–20 000 UA)
            </text>

            {/* Q2 Tidal projection arc from 8800 UA back to Saturn 9.54 UA */}
            <path
              d="M 556 78 Q 375 18 194 78"
              fill="none"
              className="stroke-rose-600 dark:stroke-rose-400"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <polygon points="194,78 205,71 203,82" className="fill-rose-600 dark:fill-rose-400" />
            <text
              x="375"
              y="40"
              textAnchor="middle"
              className="fill-rose-700 dark:fill-rose-300 text-[10.5px] font-mono font-semibold"
            >
              Marée quadrupolaire Q2 projetée vers Saturne
            </text>

            {/* Main logarithmic axis */}
            <line
              x1="46"
              y1="88"
              x2="634"
              y2="88"
              className="stroke-slate-300 dark:stroke-slate-700"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Sun origin */}
            <circle cx="46" cy="88" r="10" className="fill-amber-400 stroke-amber-600" strokeWidth="1.5" />
            <text x="46" y="114" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px] font-mono">
              Soleil
            </text>

            {/* Interactive Landmarks */}
            {[
              { id: 'earth', x: 94, label: 'Terre', sub: '1 UA' },
              { id: 'saturn', x: 194, label: 'Saturne / Cassini', sub: '9,54 UA' },
              { id: 'mond_zone', x: 556, label: 'Transition MOND', sub: '~8 800 UA' },
              { id: 'gaia_binaries', x: 604, label: 'Binaires Gaia', sub: '2k–20k UA' },
            ].map((pt) => {
              const isSelected = activeLandmarkId === pt.id;
              const isDanger = pt.id === 'mond_zone';
              return (
                <g
                  key={pt.id}
                  onClick={() => setActiveLandmarkId(pt.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`${pt.label} (${pt.sub})`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveLandmarkId(pt.id);
                    }
                  }}
                >
                  {isSelected && (
                    <circle
                      cx={pt.x}
                      cy="88"
                      r="14"
                      className={
                        isDanger
                          ? 'fill-rose-500/20 stroke-rose-600 dark:stroke-rose-400'
                          : 'fill-blue-500/20 stroke-blue-600 dark:stroke-sky-400'
                      }
                      strokeWidth="2"
                    />
                  )}
                  <circle
                    cx={pt.x}
                    cy="88"
                    r="7"
                    className={
                      isDanger
                        ? 'fill-rose-600 dark:fill-rose-400'
                        : isSelected
                        ? 'fill-blue-700 dark:fill-sky-400'
                        : 'fill-slate-700 dark:fill-slate-300'
                    }
                  />
                  <text
                    x={pt.x}
                    y={pt.id === 'gaia_binaries' ? 148 : 132}
                    textAnchor="middle"
                    className={`text-[11px] font-semibold ${
                      isSelected
                        ? 'fill-blue-800 dark:fill-sky-300'
                        : 'fill-slate-800 dark:fill-slate-200'
                    }`}
                  >
                    {pt.label}
                  </text>
                  <text
                    x={pt.x}
                    y={pt.id === 'gaia_binaries' ? 162 : 146}
                    textAnchor="middle"
                    className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
                  >
                    {pt.sub}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Accessible button pills for mobile thumb tapping */}
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {RADIAL_LANDMARKS.map((lm) => {
            const active = activeLandmarkId === lm.id;
            return (
              <button
                key={lm.id}
                type="button"
                onClick={() => setActiveLandmarkId(lm.id)}
                className={`min-h-[48px] rounded-lg border px-3 py-2 text-left transition-colors ${
                  active
                    ? 'border-blue-600 dark:border-sky-400 bg-blue-50 dark:bg-sky-950/60 text-blue-900 dark:text-sky-100'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                <div className="text-sm font-bold leading-tight">{lm.label}</div>
                <div className="font-mono text-xs text-slate-500 dark:text-slate-400">{lm.distanceText}</div>
              </button>
            );
          })}
        </div>

        {/* Readout du repère sélectionné */}
        <div className="mt-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-bold text-slate-900 dark:text-white">
              {activeLandmark.label} ({activeLandmark.distanceText})
            </h3>
            <span className="vcg-scale-xs font-mono text-xs text-blue-700 dark:text-sky-400">
              {activeLandmark.regime}
            </span>
          </div>
          <p className="mt-2 text-slate-700 dark:text-slate-300">
            {mode === 'public' ? activeLandmark.publicDesc : activeLandmark.techDesc}
          </p>
        </div>
      </section>

      {/* Contrôles interactifs */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-6 space-y-5">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          Paramètres du test Cassini V45
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* 1. Sélecteur g_ext */}
          <div className="space-y-2">
            <div className="vcg-scale-xs text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Champ externe Voie lactée <span className="font-mono normal-case">g_ext</span> (10⁻¹⁰ m/s²)
            </div>
            <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 p-1">
              {(['low', 'nominal', 'high'] as GExtKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setGExtKey(k)}
                  className={`min-h-[44px] rounded-md px-2 py-1.5 text-xs font-semibold transition-colors ${
                    gExtKey === k
                      ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-sky-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {G_EXT_OPTIONS[k].shortLabel}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Sélecteur borne Cassini */}
          <div className="space-y-2">
            <div className="vcg-scale-xs text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Borne observationnelle Cassini
            </div>
            <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 p-1">
              {(['park2026', 'hees2014'] as CassiniBoundKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setBoundKey(k)}
                  className={`min-h-[44px] rounded-md px-2 py-1.5 text-xs font-semibold transition-colors ${
                    boundKey === k
                      ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-sky-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {CASSINI_BOUNDS[k].shortLabel}
                </button>
              ))}
            </div>
            <p className="vcg-scale-xs font-mono text-xs text-slate-500 dark:text-slate-400">
              {bound.label}
            </p>
          </div>

          {/* 3. Sélecteur de loi */}
          <div className="space-y-2">
            <div className="vcg-scale-xs text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Loi d&apos;interpolation comparée
            </div>
            <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 p-1">
              {(['mu2d', 'rar', 'mu1', 'mu2'] as LawKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setLawKey(k)}
                  className={`min-h-[44px] rounded-md px-2 py-1.5 text-xs font-semibold transition-colors ${
                    lawKey === k
                      ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-sky-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {LAW_OPTIONS[k].shortName}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Deux résultats complémentaires côte à côte */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2">
          {/* RÉSULTAT 1 : À SATURNE (9,54 UA) — ZONE PROTÉGÉE */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-4 sm:p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-slate-900 dark:text-white">
                  1. À Saturne (9,54 UA) — Zone protégée
                </h3>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  OK local
                </span>
              </div>

              <p className="vcg-scale-sm mt-2 text-sm text-slate-700 dark:text-slate-300">
                {mode === 'public'
                  ? "En champ fort, la loi μ2D s'éteint exponentiellement vite — bien plus vite que les anciennes lois μ1 et μ2. Résultat : à l'orbite de Saturne, la déviation radiale locale vaut zéro en double précision."
                  : `Queue en champ fort : ${activeLaw.formulaStrong}. Pour μ2D à 9,54 UA, ν - 1 ≈ 0 en double précision IEEE 754 (compatible avec les éphémérides planétaires locales).`}
              </p>
            </div>

            {/* SVG Courbe de décroissance en champ fort */}
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-3">
              <div className="vcg-scale-xs mb-1 flex items-center justify-between font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <span>log₁₀(1 - μ(x)) en champ fort</span>
                <span>x = g_N / a0</span>
              </div>
              <svg
                viewBox="0 0 480 215"
                className="w-full h-auto"
                role="img"
                aria-label="Courbe logarithmique comparant la décroissance en champ fort de μ2D, RAR/McGaugh, μ1 et μ2"
              >
                {/* Horizontal grid */}
                {[0, -2, -4, -6, -8, -10].map((v) => {
                  const y = 24 + ((0 - v) / 10) * 166;
                  return (
                    <g key={v}>
                      <line
                        x1="56"
                        y1={y}
                        x2="460"
                        y2={y}
                        className="stroke-slate-200 dark:stroke-slate-800"
                        strokeWidth="1"
                      />
                      <text
                        x="48"
                        y={y + 4}
                        textAnchor="end"
                        className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
                      >
                        10^{v}
                      </text>
                    </g>
                  );
                })}
                {/* Vertical x ticks */}
                {[1, 10, 50, 200].map((xv) => {
                  const x = 56 + (Math.log10(xv) / 2.3) * 404;
                  return (
                    <g key={xv}>
                      <line
                        x1={x}
                        y1="24"
                        x2={x}
                        y2="190"
                        className="stroke-slate-200 dark:stroke-slate-800"
                        strokeWidth="1"
                        strokeDasharray="2 3"
                      />
                      <text
                        x={x}
                        y="206"
                        textAnchor="middle"
                        className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
                      >
                        x={xv}
                      </text>
                    </g>
                  );
                })}

                {/* Curves */}
                <path
                  d={curvePaths.mu1}
                  fill="none"
                  stroke="#d97706"
                  strokeWidth={lawKey === 'mu1' ? 3 : 1.5}
                  strokeOpacity={lawKey === 'mu1' ? 1 : 0.45}
                  strokeDasharray="6 3"
                />
                <path
                  d={curvePaths.mu2}
                  fill="none"
                  stroke="#7c3aed"
                  strokeWidth={lawKey === 'mu2' ? 3 : 1.5}
                  strokeOpacity={lawKey === 'mu2' ? 1 : 0.45}
                  strokeDasharray="3 3"
                />
                <path
                  d={curvePaths.rar}
                  fill="none"
                  stroke="#0d9488"
                  strokeWidth={lawKey === 'rar' ? 3 : 1.7}
                  strokeOpacity={lawKey === 'rar' ? 1 : 0.55}
                />
                <path
                  d={curvePaths.mu2d}
                  fill="none"
                  className="stroke-blue-700 dark:stroke-sky-400"
                  strokeWidth={lawKey === 'mu2d' ? 3.5 : 1.8}
                  strokeOpacity={lawKey === 'mu2d' ? 1 : 0.6}
                />

                {/* Direct curve labels */}
                <text x="415" y="54" className="fill-amber-600 dark:fill-amber-400 text-[10px] font-mono font-semibold">
                  μ1 (~1/x)
                </text>
                <text x="405" y="102" className="fill-violet-600 dark:fill-violet-400 text-[10px] font-mono font-semibold">
                  μ2 (~1/2x²)
                </text>
                <text x="358" y="148" className="fill-teal-700 dark:fill-teal-400 text-[10px] font-mono font-semibold">
                  RAR (exp(-√x))
                </text>
                <text x="275" y="178" className="fill-blue-700 dark:fill-sky-400 text-[10px] font-mono font-bold">
                  μ2D (exp(-√2x))
                </text>
              </svg>
            </div>

            <div className="vcg-scale-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111b2e] p-3 text-xs text-slate-700 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">{activeLaw.name} :</strong>{' '}
              {activeLaw.saturnStatus}
            </div>
          </div>

          {/* RÉSULTAT 2 : LE MUR DU QUADRUPÔLE Q2 (~8 800 UA) */}
          <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-slate-50 dark:bg-slate-900/50 p-4 sm:p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-slate-900 dark:text-white">
                  2. Depuis ~8 800 UA — Le mur Q2
                </h3>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-rose-700 dark:text-rose-400">
                  <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                  EXCLU ({activeSigma.toString().replace('.', ',')} σ)
                </span>
              </div>

              <p className="vcg-scale-sm mt-2 text-sm text-slate-700 dark:text-slate-300">
                {mode === 'public'
                  ? "Même si la loi est silencieuse près de Saturne, la Voie lactée tire sur le bord du Système solaire (~8 800 UA) et déforme le « champ fantôme » QUMOND. Cette asymétrie projette une force de marée Q2 bien trop grande pour Cassini."
                  : activeLaw.q2Note}
              </p>
            </div>

            {/* Jauge visuelle comparative exacte V45 */}
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-4 space-y-3">
              <div className="vcg-scale-xs flex items-center justify-between font-mono text-xs text-slate-500 dark:text-slate-400">
                <span>Quadrupôle Q2 (× 10⁻²⁶ s⁻²)</span>
                <span>Borne {bound.shortLabel}</span>
              </div>

              {/* Allowed Cassini Zone bar */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    Plage autorisée Cassini (2 σ)
                  </span>
                  <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                    ≤ {boundUpperIn26.toFixed(2).replace('.', ',')} × 10⁻²⁶
                  </span>
                </div>
                <div className="h-3 w-full rounded bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 dark:bg-emerald-500"
                    style={{ width: `${Math.min(100, (boundUpperIn26 / gaugeMax) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Three exact g_ext rows for mu2D + RAR nominal */}
              {[
                {
                  id: 'low',
                  label: 'μ2D · g_ext = 1,74 (-25 %)',
                  q2: 2.63,
                  sigma: boundKey === 'park2026' ? '13,7 σ' : '7,8 σ',
                  highlight: lawKey === 'mu2d' && gExtKey === 'low',
                },
                {
                  id: 'nominal',
                  label: 'μ2D · g_ext = 2,32 (Gaia)',
                  q2: 3.64,
                  sigma: boundKey === 'park2026' ? '19,3 σ' : '11,1 σ',
                  highlight: lawKey === 'mu2d' && gExtKey === 'nominal',
                },
                {
                  id: 'high',
                  label: 'μ2D · g_ext = 2,90 (+25 %)',
                  q2: 4.54,
                  sigma: boundKey === 'park2026' ? '24,3 σ' : '14,1 σ',
                  highlight: lawKey === 'mu2d' && gExtKey === 'high',
                },
                {
                  id: 'rar',
                  label: 'RAR / McGaugh (nominal Gaia)',
                  q2: 3.39,
                  sigma: boundKey === 'park2026' ? '17,9 σ' : '10,3 σ',
                  highlight: lawKey === 'rar',
                },
              ].map((row) => (
                <div
                  key={row.id}
                  className={`rounded-md p-2 transition-colors ${
                    row.highlight
                      ? 'bg-rose-50 dark:bg-rose-950/40 ring-1 ring-rose-300 dark:ring-rose-800'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-slate-800 dark:text-slate-200">{row.label}</span>
                    <span className="font-mono font-bold tabular-nums text-rose-700 dark:text-rose-400">
                      {row.q2.toFixed(2).replace('.', ',')} ({row.sigma})
                    </span>
                  </div>
                  <div className="mt-1 h-2.5 w-full rounded bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-200 ${
                        row.id === 'rar'
                          ? 'bg-teal-600 dark:bg-teal-400'
                          : 'bg-rose-600 dark:bg-rose-500'
                      }`}
                      style={{ width: `${Math.min(100, (row.q2 / gaugeMax) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="vcg-scale-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111b2e] p-3 text-xs text-slate-700 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">Point clé V45 :</strong>{' '}
              L&apos;exclusion ne touche pas seulement <span className="font-mono">μ2D</span> :{' '}
              <span className="font-mono">RAR / McGaugh</span> donne <span className="font-mono">Q2 = 3,39 × 10⁻²⁶ s⁻²</span> et les contrôles{' '}
              <span className="font-mono">a0 = 0,89</span>, <span className="font-mono">1,20</span> et{' '}
              <span className="font-mono">1,22</span> sont tous également <strong className="text-rose-700 dark:text-rose-400">EXCLU</strong> (de{' '}
              <span className="font-mono">13,7 σ</span> à <span className="font-mono">30 σ</span>).
            </div>
          </div>
        </div>
      </section>

      {/* Encadré : L'étau Cassini ↔ Gaia DR4 */}
      <section className="rounded-xl border border-amber-300 dark:border-amber-800/70 bg-amber-50/60 dark:bg-amber-950/20 p-5 sm:p-6">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          L&apos;étau Cassini ↔ Gaia DR4
        </h2>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-[#111b2e] p-4">
            <div className="font-mono text-xs font-bold text-rose-700 dark:text-rose-400">
              BRANCHE 1 · Sans écrantage supplémentaire
            </div>
            <p className="mt-2 text-slate-700 dark:text-slate-300">
              La transition MOND agit autour de <span className="font-mono font-semibold">~8 800 UA</span> : le quadrupôle{' '}
              <span className="font-mono font-semibold">Q2</span> tue immédiatement tout QUMOND universel face à Cassini (13,7 à 30 σ).
            </p>
          </div>
          <div className="rounded-lg border border-blue-200 dark:border-sky-900/60 bg-white dark:bg-[#111b2e] p-4">
            <div className="font-mono text-xs font-bold text-blue-700 dark:text-sky-400">
              BRANCHE 2 · Coupure sous ~10 000 UA pour sauver Cassini
            </div>
            <p className="mt-2 text-slate-700 dark:text-slate-300">
              Si l&apos;on ajoute un écrantage qui éteint l&apos;effet sous <span className="font-mono font-semibold">~10 000 UA</span>, Cassini est sauvé — mais le signal attendu dans les binaires larges de{' '}
              <strong className="text-slate-900 dark:text-white">Gaia DR4 (2 000–20 000 UA)</strong> s&apos;effondre du même coup.
            </p>
          </div>
        </div>
      </section>

      {/* Note de portée honnête & 4 briques manquantes pour le CMB */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-2.5">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-700 dark:text-sky-400" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Note de portée honnête : ce que V45 ne tranche pas encore
            </h2>
            <p className="mt-1 text-slate-700 dark:text-slate-300">
              Ce test mécanique ne recalcule pas le cadre filtré <span className="font-mono">V38.3 (ξ ≥ 5,2 kau)</span>. De plus, le spectre du fond diffus cosmologique (<strong className="text-slate-900 dark:text-white">CMB</strong>) n&apos;est{' '}
              <strong className="text-slate-900 dark:text-white">pas calculable en l&apos;état</strong> car 4 briques théoriques fondamentales manquent encore :
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CMB_MISSING_BRICKS.map((brick) => (
            <div
              key={brick.num}
              className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-3.5"
            >
              <div className="font-mono text-xs font-semibold text-blue-700 dark:text-sky-400">
                Brique manquante 0{brick.num}
              </div>
              <div className="mt-0.5 font-bold text-slate-900 dark:text-white">{brick.title}</div>
              <p className="vcg-scale-sm mt-1 text-sm text-slate-600 dark:text-slate-300">
                {mode === 'public' ? brick.publicDesc : brick.techDesc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
