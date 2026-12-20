import React, { useMemo, useState } from 'react';
import { AlertTriangle, SlidersHorizontal } from 'lucide-react';
import {
  FIVE_EXTREME_GALAXIES,
  ReadingMode,
  SPARC_VIEWS,
  SparcViewKey,
} from '../../data/vcgData';

interface Tab3SparcProps {
  mode: ReadingMode;
}

export const Tab3Sparc: React.FC<Tab3SparcProps> = ({ mode }) => {
  const [viewKey, setViewKey] = useState<SparcViewKey>('corr62');
  const [selectedExtreme, setSelectedExtreme] = useState<string>(FIVE_EXTREME_GALAXIES[0].name);
  const [corrK, setCorrK] = useState<number>(2.0); // 0.0 to 2.0 R_d

  const activeView = SPARC_VIEWS[viewKey];

  // Dynamic SVG axis range for current view
  const chartDomain = useMemo(() => {
    if (viewKey === 'white') return { min: -1650, max: 250 };
    if (viewKey === 'corr62') return { min: -650, max: 350 };
    if (viewKey === 'no5_57') return { min: -300, max: 400 };
    return { min: -320, max: 120 };
  }, [viewKey]);

  const toX = (val: number) => {
    const { min, max } = chartDomain;
    return 140 + ((val - min) / (max - min)) * 450;
  };
  const zeroX = toX(0);

  // Pedagogical correlated-noise simulator calculations
  // 10 radial points spaced by 0.4 R_d shifted coherently by a bar/warp
  const simData = useMemo(() => {
    const nPoints = 10;
    const baseDeltaPerPoint = 12; // illustrative contribution per independent point
    // Effective independent points drop smoothly as correlation length k increases from 0 to 2 R_d
    const effPoints = nPoints / (1 + 1.05 * corrK);
    const inflatedScore = -(nPoints * baseDeltaPerPoint); // -120 naive
    const honestScore = -(effPoints * baseDeltaPerPoint);
    const inflationFactor = nPoints / effPoints;
    return {
      nPoints,
      effPoints: Number(effPoints.toFixed(1)),
      inflatedScore: Math.round(inflatedScore),
      honestScore: Math.round(honestScore),
      inflationFactor: Number(inflationFactor.toFixed(1)),
    };
  }, [corrK]);

  const activeGalaxyObj =
    FIVE_EXTREME_GALAXIES.find((g) => g.name === selectedExtreme) || FIVE_EXTREME_GALAXIES[0];

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-7">
        <p className="vcg-scale-xs font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-sky-400">
          Étape 3 sur 7 · Note V44 (62 galaxies SPARC de référence)
        </p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
          Le Match SPARC : Halos vs MOND sous Bruit Corrélé
        </h1>
        <p className="mt-3 text-slate-700 dark:text-slate-300">
          {mode === 'public'
            ? "Leçon statistique majeure de l'enquête : un score qui semblait écraser la concurrence de plus de 1 000 points s'effondre d'un facteur 3 dès que l'on cesse de supposer que les points voisins d'une même galaxie sont indépendants."
            : "Benchmark bayésien Δ(-2 ln Z) face à μ2D sur 62 galaxies SPARC de référence, priors M/L disque et bulbe séparés, bruit radial corrélé (k = 2 R_d), contrôlé par échantillonnage emboîté dynesty et échantillonnage d'importance."}
        </p>
      </section>

      {/* Graphique interactif 4 vues */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Score Δ(-2 ln Z) et intervalles de confiance à 95 %
            </h2>
            <span className="vcg-scale-xs font-mono text-xs text-slate-500 dark:text-slate-400">
              {activeView.sampleSize}
            </span>
          </div>

          {/* 4-view filter buttons */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            {(['white', 'corr62', 'no5_57', 'clean53'] as SparcViewKey[]).map((k) => {
              const active = viewKey === k;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => setViewKey(k)}
                  className={`min-h-[48px] rounded-lg border px-3 py-2 text-left text-xs sm:text-sm font-semibold transition-colors ${
                    active
                      ? 'border-blue-600 dark:border-sky-400 bg-blue-50 dark:bg-sky-950/60 text-blue-900 dark:text-sky-100'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                  }`}
                >
                  {SPARC_VIEWS[k].shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        <p className="vcg-scale-sm rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-3.5 text-sm text-slate-700 dark:text-slate-300">
          {mode === 'public' ? activeView.summaryPublic : activeView.summaryTech}
        </p>

        {/* Legend for direction */}
        <div className="vcg-scale-xs flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="text-amber-700 dark:text-amber-400 font-semibold">
            ← Négatif : faveur Halos (ΛCDM / SIDM)
          </span>
          <span className="text-rose-700 dark:text-rose-400 font-bold">
            Ligne rouge = 0 (égalité)
          </span>
          <span className="text-blue-700 dark:text-sky-400 font-semibold">
            Positif : faveur μ2D →
          </span>
        </div>

        {/* SVG Forest / Bar Chart with 95% CI */}
        <div className="w-full overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-2 sm:p-4">
          <svg
            viewBox={`0 0 640 ${activeView.rows.length * 64 + 46}`}
            className="w-full h-auto"
            role="img"
            aria-label={`Graphique des scores Delta(-2 ln Z) pour ${activeView.label}`}
          >
            {/* Axis baseline ticks */}
            {[chartDomain.min, Math.round(chartDomain.min / 2), 0, Math.round(chartDomain.max / 2), chartDomain.max]
              .filter((v, idx, arr) => arr.indexOf(v) === idx)
              .map((tick) => {
                const x = toX(tick);
                return (
                  <g key={tick}>
                    <line
                      x1={x}
                      y1="14"
                      x2={x}
                      y2={activeView.rows.length * 64 + 14}
                      className={
                        tick === 0
                          ? 'stroke-rose-600 dark:stroke-rose-400'
                          : 'stroke-slate-200 dark:stroke-slate-800'
                      }
                      strokeWidth={tick === 0 ? 2 : 1}
                      strokeDasharray={tick === 0 ? '4 3' : undefined}
                    />
                    <text
                      x={x}
                      y={activeView.rows.length * 64 + 34}
                      textAnchor="middle"
                      className={`text-[10.5px] font-mono ${
                        tick === 0
                          ? 'fill-rose-700 dark:fill-rose-400 font-bold'
                          : 'fill-slate-500 dark:fill-slate-400'
                      }`}
                    >
                      {tick > 0 ? `+${tick}` : tick}
                    </text>
                  </g>
                );
              })}

            {/* Data rows */}
            {activeView.rows.map((row, i) => {
              const cy = 44 + i * 64;
              const xDelta = toX(row.delta);
              const xLow = toX(row.ciLow);
              const xHigh = toX(row.ciHigh);
              const barLeft = Math.min(zeroX, xDelta);
              const barWidth = Math.max(3, Math.abs(xDelta - zeroX));

              const barColor = row.crossesZero
                ? 'fill-slate-400/75 dark:fill-slate-500/70'
                : row.delta < 0
                ? 'fill-amber-600/80 dark:fill-amber-500/80'
                : 'fill-blue-600/80 dark:fill-sky-400/80';

              return (
                <g key={row.model}>
                  {/* Label */}
                  <text
                    x="8"
                    y={cy - 4}
                    className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold"
                  >
                    {row.model}
                  </text>
                  <text
                    x="8"
                    y={cy + 12}
                    className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-mono"
                  >
                    {row.delta > 0 ? `+${row.delta.toFixed(1).replace('.', ',')}` : row.delta.toFixed(1).replace('.', ',')} [{row.ciLow} ; {row.ciHigh > 0 ? `+${row.ciHigh}` : row.ciHigh}]
                  </text>

                  {/* Bar from 0 to delta */}
                  <rect x={barLeft} y={cy - 9} width={barWidth} height="18" rx="3" className={barColor} />

                  {/* 95% CI Whisker */}
                  <line
                    x1={xLow}
                    y1={cy}
                    x2={xHigh}
                    y2={cy}
                    className="stroke-slate-900 dark:stroke-slate-100"
                    strokeWidth="2"
                  />
                  <line x1={xLow} y1={cy - 6} x2={xLow} y2={cy + 6} className="stroke-slate-900 dark:stroke-slate-100" strokeWidth="2" />
                  <line x1={xHigh} y1={cy - 6} x2={xHigh} y2={cy + 6} className="stroke-slate-900 dark:stroke-slate-100" strokeWidth="2" />

                  {/* Central point */}
                  <circle
                    cx={xDelta}
                    cy={cy}
                    r="4.5"
                    className="fill-white dark:fill-slate-950 stroke-slate-900 dark:stroke-white"
                    strokeWidth="2"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Detailed numeric rows (ultra-legible on 360px mobile) */}
        <div className="space-y-2">
          {activeView.rows.map((row) => (
            <div
              key={row.model}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-slate-200 dark:border-slate-800 px-3.5 py-2.5"
            >
              <div>
                <div className="font-bold text-slate-900 dark:text-white">
                  {row.model}{' '}
                  <span className="vcg-scale-xs font-normal text-xs text-slate-500 dark:text-slate-400">
                    · {row.subtitle}
                  </span>
                </div>
                {row.note && (
                  <div className="vcg-scale-xs text-xs text-slate-600 dark:text-slate-400">
                    {row.note}
                    {row.winsMu2d ? ` · ${row.winsMu2d}` : ''}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-3 font-mono text-sm tabular-nums shrink-0">
                <span className="font-bold text-slate-900 dark:text-white">
                  {row.delta > 0 ? `+${row.delta.toFixed(1).replace('.', ',')}` : row.delta.toFixed(1).replace('.', ',')}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  [{row.ciLow} ; {row.ciHigh > 0 ? `+${row.ciHigh}` : row.ciHigh}]
                </span>
                <span
                  className={`text-xs font-bold ${
                    row.crossesZero
                      ? 'text-slate-600 dark:text-slate-300'
                      : 'text-amber-700 dark:text-amber-400'
                  }`}
                >
                  {row.crossesZero ? '≈ 0' : '< 0'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {activeView.extraRef && (
          <p className="vcg-scale-xs font-mono text-xs text-slate-600 dark:text-slate-400">
            {activeView.extraRef}
          </p>
        )}
      </section>

      {/* Les 5 galaxies extrêmes */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            Les 5 galaxies extrêmes qui portent deux tiers de l&apos;écart
          </h2>
          <span className="vcg-scale-xs font-mono text-xs font-bold text-amber-700 dark:text-amber-400">
            Total : -211,4 sur -318,7
          </span>
        </div>

        <p className="mt-2 text-slate-700 dark:text-slate-300">
          {mode === 'public'
            ? "Sur 62 galaxies, seulement 5 objets particuliers concentrent les deux tiers de l'avantage de DC14. Touchez chaque galaxie pour voir pourquoi elle pèse si lourd."
            : "Contribution individuelle des 5 outliers au score DC14 vs μ2D (bruit corrélé k = 2 R_d). Leur retrait ramène DC14 de -318,7 à -107,2 [-251 ; +64]."}
        </p>

        <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2">
          {FIVE_EXTREME_GALAXIES.map((g) => {
            const active = selectedExtreme === g.name;
            return (
              <button
                key={g.name}
                type="button"
                onClick={() => setSelectedExtreme(g.name)}
                className={`min-h-[54px] rounded-lg border p-2.5 text-left transition-colors ${
                  active
                    ? 'border-blue-600 dark:border-sky-400 bg-blue-50 dark:bg-sky-950/60'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 hover:border-slate-300'
                }`}
              >
                <div className="font-mono text-sm font-bold text-slate-900 dark:text-white">{g.name}</div>
                <div className="font-mono text-xs font-semibold tabular-nums text-amber-700 dark:text-amber-400">
                  {g.contribution.toFixed(1).replace('.', ',')}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono font-bold text-slate-900 dark:text-white">
              {activeGalaxyObj.name}
            </span>
            <span className="font-mono text-sm font-bold text-amber-700 dark:text-amber-400">
              Contribution : {activeGalaxyObj.contribution.toFixed(1).replace('.', ',')}
            </span>
          </div>
          <p className="mt-1.5 text-slate-700 dark:text-slate-300">
            {mode === 'public' ? activeGalaxyObj.detailPublic : activeGalaxyObj.detailTech}
          </p>
        </div>
      </section>

      {/* Mini-simulateur pédagogique : Pourquoi le bruit corrélé change tout */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-5 w-5 text-blue-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Pourquoi le bruit corrélé change tout
            </h2>
          </div>
          <span className="font-mono text-xs font-bold uppercase text-blue-700 dark:text-sky-400 border border-blue-300 dark:border-sky-700 rounded px-2 py-0.5">
            Illustration pédagogique
          </span>
        </div>

        <p className="text-slate-700 dark:text-slate-300">
          Une barre stellaire ou un gauchissement du disque décale <strong>10 points voisins dans le même sens</strong>. Les compter comme 10 mesures indépendantes revient à écouter 10 fois le même témoin en croyant en entendre dix différents.
        </p>

        {/* Slider control */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="corr-slider"
              className="font-semibold text-slate-900 dark:text-white"
            >
              Corrélation radiale : <span className="font-mono text-blue-700 dark:text-sky-400">k = {corrK.toFixed(1).replace('.', ',')} R_d</span>
            </label>
            <span className="vcg-scale-xs font-mono text-xs text-slate-500 dark:text-slate-400">
              {corrK === 0 ? 'Bruit blanc naïf (piège)' : corrK >= 1.8 ? 'Régime réaliste V44 (2 R_d)' : 'Corrélation intermédiaire'}
            </span>
          </div>

          <input
            id="corr-slider"
            type="range"
            min="0"
            max="2"
            step="0.1"
            value={corrK}
            onChange={(e) => setCorrK(parseFloat(e.target.value))}
            className="w-full h-3 accent-blue-700 dark:accent-sky-400 cursor-pointer"
          />

          {/* SVG illustrating 10 correlated points shifted together */}
          <svg
            viewBox="0 0 600 140"
            className="w-full h-auto rounded-lg bg-white dark:bg-[#111b2e] border border-slate-200 dark:border-slate-800"
            role="img"
            aria-label="Illustration pédagogique de 10 points radiaux corrélés sur une courbe de rotation galactique"
          >
            {/* Model smooth curve */}
            <path
              d="M 40 105 Q 150 48 560 46"
              fill="none"
              className="stroke-slate-400 dark:stroke-slate-500"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <text x="48" y="24" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
              Courbe modèle théorique (tirets) vs 10 points décalés par une même perturbation
            </text>

            {/* Correlation envelope showing grouping */}
            {corrK > 0.1 && (
              <rect
                x="130"
                y="54"
                width={Math.min(410, 80 + corrK * 165)}
                height="48"
                rx="10"
                className="fill-blue-500/10 dark:fill-sky-400/15 stroke-blue-500/40 dark:stroke-sky-400/40"
                strokeWidth="1.5"
              />
            )}

            {/* 10 points shifted coherently below the curve */}
            {Array.from({ length: 10 }).map((_, idx) => {
              const px = 148 + idx * 42;
              const py = 78 + Math.sin(idx * 0.5) * 4;
              return (
                <g key={idx}>
                  <line
                    x1={px}
                    y1={50}
                    x2={px}
                    y2={py}
                    className="stroke-amber-600/60 dark:stroke-amber-400/60"
                    strokeWidth={corrK === 0 ? 1.8 : 1.2}
                  />
                  <circle cx={px} cy={py} r="4.5" className="fill-blue-700 dark:fill-sky-400" />
                </g>
              );
            })}
            <text x="148" y="124" className="fill-slate-600 dark:fill-slate-400 text-[10.5px] font-mono">
              10 points observés → équivalent à {simData.effPoints.toString().replace('.', ',')} mesures vraiment indépendantes
            </text>
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-3">
              <div className="vcg-scale-xs text-xs text-slate-500 dark:text-slate-400">Points effectifs indépendants</div>
              <div className="mt-1 font-mono text-xl font-bold tabular-nums text-slate-900 dark:text-white">
                {simData.effPoints.toString().replace('.', ',')} / 10
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-3">
              <div className="vcg-scale-xs text-xs text-slate-500 dark:text-slate-400">Score corrigé (illustratif)</div>
              <div className="mt-1 font-mono text-xl font-bold tabular-nums text-blue-700 dark:text-sky-400">
                {simData.honestScore} <span className="text-xs font-normal text-slate-400">(vs {simData.inflatedScore} naïf)</span>
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-3">
              <div className="vcg-scale-xs text-xs text-slate-500 dark:text-slate-400">Gonflement artificiel évité</div>
              <div className="mt-1 font-mono text-xl font-bold tabular-nums text-amber-700 dark:text-amber-400">
                × {simData.inflationFactor.toString().replace('.', ',')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pièges techniques découverts en cours de route */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/50 p-5 sm:p-6">
        <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
          <h2>Pièges techniques découverts et corrigés en cours de route</h2>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-4">
            <h3 className="font-bold text-slate-900 dark:text-white">
              EFE 1D dégénéré avec <span className="font-mono">a0</span>
            </h3>
            <p className="vcg-scale-sm mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              Laisser libre l&apos;effet de champ externe 1D fait glisser <span className="font-mono">a0</span> :{' '}
              <span className="font-mono">μ2D</span> passe de <span className="font-mono">0,89</span> à{' '}
              <span className="font-mono">1,22 × 10⁻¹⁰ m/s²</span>, et <span className="font-mono">McGaugh</span> monte à{' '}
              <span className="font-mono">1,71</span>.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-4">
            <h3 className="font-bold text-slate-900 dark:text-white">
              Échec de Laplace sur SIDM
            </h3>
            <p className="vcg-scale-sm mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              L&apos;approximation gaussienne de Laplace échoue sur la vraisemblance non gaussienne de{' '}
              <span className="font-mono">SIDM</span> (23 % tirages hors raccord gravothermique), corrigée par échantillonnage d&apos;importance.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-4">
            <h3 className="font-bold text-slate-900 dark:text-white">
              Règle anti-double-comptage
            </h3>
            <p className="vcg-scale-sm mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              En inférence bayésienne, un fait déjà connu (ex. une galaxie déjà vue dans SPARC ou un verrou cosmologique) ne doit jamais être recompté une deuxième fois.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
