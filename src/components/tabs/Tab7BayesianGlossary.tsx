import React, { useMemo, useState } from 'react';
import { BookOpen, RotateCcw, Search, Sliders } from 'lucide-react';
import {
  BAYESIAN_SCENARIOS,
  GLOSSARY_ITEMS,
  GlossaryItem,
  ReadingMode,
} from '../../data/vcgData';

interface Tab7BayesianGlossaryProps {
  mode: ReadingMode;
}

interface Weights {
  particles: number;
  hybrid: number;
  pbh: number;
  mond: number;
}

const DEFAULT_WEIGHTS: Weights = {
  particles: 76,
  hybrid: 15,
  pbh: 6,
  mond: 3,
};

function normalizeWeights(w: Weights): Weights {
  const sum = w.particles + w.hybrid + w.pbh + w.mond;
  if (sum <= 0) return { particles: 25, hybrid: 25, pbh: 25, mond: 25 };
  const raw = {
    particles: (w.particles / sum) * 100,
    hybrid: (w.hybrid / sum) * 100,
    pbh: (w.pbh / sum) * 100,
    mond: (w.mond / sum) * 100,
  };
  const p = Math.round(raw.particles);
  const h = Math.round(raw.hybrid);
  const b = Math.round(raw.pbh);
  const m = Math.max(0, 100 - p - h - b);
  return { particles: p, hybrid: h, pbh: b, mond: m };
}

export const Tab7BayesianGlossary: React.FC<Tab7BayesianGlossaryProps> = ({ mode }) => {
  const [priors, setPriors] = useState<Weights>(DEFAULT_WEIGHTS);
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(null);
  const [query, setQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('Toutes');

  const handleSliderChange = (key: keyof Weights, newVal: number) => {
    const clamped = Math.max(0, Math.min(100, newVal));
    const otherKeys = (['particles', 'hybrid', 'pbh', 'mond'] as (keyof Weights)[]).filter(
      (k) => k !== key,
    );
    const remaining = 100 - clamped;
    const otherSum = otherKeys.reduce((acc, k) => acc + priors[k], 0);

    const updated: Weights = { ...priors, [key]: clamped };
    if (otherSum <= 0) {
      const share = Math.floor(remaining / 3);
      updated[otherKeys[0]] = share;
      updated[otherKeys[1]] = share;
      updated[otherKeys[2]] = remaining - share * 2;
    } else {
      let running = 0;
      otherKeys.forEach((k, idx) => {
        if (idx === otherKeys.length - 1) {
          updated[k] = Math.max(0, remaining - running);
        } else {
          const val = Math.round((priors[k] / otherSum) * remaining);
          updated[k] = val;
          running += val;
        }
      });
    }
    setPriors(normalizeWeights(updated));
  };

  const activeScenario = useMemo(
    () => BAYESIAN_SCENARIOS.find((s) => s.id === selectedScenarioId) || null,
    [selectedScenarioId],
  );

  const posteriors = useMemo(() => {
    if (!activeScenario) return priors;
    const m = activeScenario.multipliers;
    return normalizeWeights({
      particles: Math.max(0.2, priors.particles) * m.particles,
      hybrid: Math.max(0.2, priors.hybrid) * m.hybrid,
      pbh: Math.max(0.2, priors.pbh) * m.pbh,
      mond: Math.max(0.2, priors.mond) * m.mond,
    });
  }, [priors, activeScenario]);

  const categories = ['Toutes', 'Galaxies & Données', 'Gravité & VCG', 'Statistiques & Méthode', 'Cosmologie & Halos'];

  const filteredGlossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ITEMS.filter((item: GlossaryItem) => {
      const matchCat = categoryFilter === 'Toutes' || item.category === categoryFilter;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.publicDef.toLowerCase().includes(q) ||
        item.techDef.toLowerCase().includes(q)
      );
    });
  }, [query, categoryFilter]);

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-7">
        <p className="vcg-scale-xs font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-sky-400">
          Étape 7 sur 7 · Synthèse probabiliste &amp; lexique
        </p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
          Comparateur Bayésien (Débat des Paris) &amp; Glossaire Express
        </h1>
        <p className="mt-3 text-slate-700 dark:text-slate-300">
          {mode === 'public'
            ? "Un raisonnement scientifique honnête ne dit pas « j'ai 100 % raison », mais « voici comment je répartis mes paris au vu des preuves actuelles, et comment je changerai d'avis si de nouvelles mesures tombent »."
            : "Synthèse des estimations a posteriori issues du débat contradictoire après V44 et V45, simulateur pédagogique de mise à jour bayésienne (sous règle anti-double-comptage) et glossaire de 17 notions clés."}
        </p>
      </section>

      {/* Barres empilées du débat contradictoire après V44 & V45 */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-6 space-y-6">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          Estimations bayésiennes issues du débat contradictoire (après V44 et V45)
        </h2>

        {/* Matière noire */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-bold text-slate-900 dark:text-white">1. Nature de la matière noire</h3>
            <span className="vcg-scale-xs font-mono text-xs text-slate-500 dark:text-slate-400">
              Glissement hybride → émergent/écranté après V45
            </span>
          </div>

          <div className="flex h-8 w-full overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700 font-mono text-xs font-bold text-white">
            <div style={{ width: '76%' }} className="flex items-center justify-center bg-blue-700 dark:bg-sky-600 px-1 truncate">
              Particules 75–78 %
            </div>
            <div style={{ width: '15%' }} className="flex items-center justify-center bg-teal-600 px-1 truncate">
              15 %
            </div>
            <div style={{ width: '6%' }} className="flex items-center justify-center bg-slate-600 px-0.5 truncate">
              5–6%
            </div>
            <div style={{ width: '3%' }} className="flex items-center justify-center bg-amber-600 px-0.5 truncate">
              1–5
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-sm">
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3">
              <div className="font-mono font-bold text-blue-700 dark:text-sky-400">75 % à 78 %</div>
              <div className="font-semibold text-slate-900 dark:text-white">Particule(s) nouvelle(s)</div>
              <p className="vcg-scale-xs text-xs text-slate-600 dark:text-slate-400">
                Secteur caché / SIDM, axion, WIMP lourd.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3">
              <div className="font-mono font-bold text-teal-700 dark:text-teal-400">15 %</div>
              <div className="font-semibold text-slate-900 dark:text-white">Famille hybride / VCG</div>
              <p className="vcg-scale-xs text-xs text-slate-600 dark:text-slate-400">
                En glissement vers l&apos;émergent / superfluide / écranté après V45.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3">
              <div className="font-mono font-bold text-slate-700 dark:text-slate-300">5 – 6 %</div>
              <div className="font-semibold text-slate-900 dark:text-white">Trous noirs primordiaux</div>
              <p className="vcg-scale-xs text-xs text-slate-600 dark:text-slate-400">
                Fenêtre astéroïdale non entièrement fermée.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3">
              <div className="font-mono font-bold text-amber-700 dark:text-amber-400">1 – 5 %</div>
              <div className="font-semibold text-slate-900 dark:text-white">MOND pur</div>
              <p className="vcg-scale-xs text-xs text-slate-600 dark:text-slate-400">
                Sous forte contrainte (CMB 3e pic, amas, Cassini V45).
              </p>
            </div>
          </div>
        </div>

        {/* Énergie noire + Argument anthropique de Weinberg */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2">
          <div className="space-y-2.5">
            <h3 className="font-bold text-slate-900 dark:text-white">2. Nature de l&apos;énergie noire</h3>
            <div className="flex h-8 w-full overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700 font-mono text-xs font-bold text-white">
              <div style={{ width: '58%' }} className="flex items-center justify-center bg-slate-800 dark:bg-slate-600 px-2 truncate">
                Constante Λ pure : 55–60 %
              </div>
              <div style={{ width: '42%' }} className="flex items-center justify-center bg-blue-700 dark:bg-sky-600 px-2 truncate">
                Dynamique : 40–45 %
              </div>
            </div>
            <p className="vcg-scale-sm text-sm text-slate-600 dark:text-slate-300">
              <strong>Constante Λ pure (55–60 %)</strong> face à <strong>couplage sombre / gravité IR / champ lent (40–45 %)</strong>, avec la nuance du franchissement potentiel de la ligne fantôme (<span className="font-mono">w = -1</span>) face à la quintessence simple.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-4 space-y-2">
            <div className="font-mono text-xs font-bold text-blue-700 dark:text-sky-400">
              CALCUL V44 · ARGUMENT ANTHROPIQUE DE WEINBERG
            </div>
            <div className="flex items-baseline gap-3 font-mono">
              <span className="text-xl font-bold tabular-nums text-slate-500 line-through">6,6 % (1D)</span>
              <span className="text-slate-400">→</span>
              <span className="text-2xl font-bold tabular-nums text-rose-700 dark:text-rose-400">0,46 % (2D)</span>
            </div>
            <p className="vcg-scale-sm text-sm text-slate-600 dark:text-slate-300">
              La probabilité anthropique de Weinberg chute de <span className="font-mono font-semibold">6,6 %</span> (à 1 dimension) à <span className="font-mono font-semibold">0,46 %</span> dès que l&apos;amplitude des fluctuations primordiales <span className="font-mono">Q</span> varie en 2D.
            </p>
          </div>
        </div>
      </section>

      {/* Widget interactif : Simule ton propre avis bayésien */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sliders className="h-5 w-5 text-blue-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Simule ton propre avis bayésien
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold uppercase text-blue-700 dark:text-sky-400 border border-blue-300 dark:border-sky-700 rounded px-2 py-0.5">
              Illustration pédagogique
            </span>
            <button
              type="button"
              onClick={() => {
                setPriors(DEFAULT_WEIGHTS);
                setSelectedScenarioId(null);
              }}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Réinitialiser
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 4 Sliders auto-normalisés à 100 % */}
          <div className="space-y-3.5">
            <div className="vcg-scale-xs font-mono text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
              1. Tes paris initiaux (somme auto-normalisée = 100 %)
            </div>
            {(
              [
                { key: 'particles', label: 'Particules (CDM / Axion / SIDM)', color: 'accent-blue-700 dark:accent-sky-400' },
                { key: 'hybrid', label: 'Hybride / Fluide émergent', color: 'accent-teal-600 dark:accent-teal-400' },
                { key: 'pbh', label: 'Trous noirs primordiaux', color: 'accent-slate-600 dark:accent-slate-400' },
                { key: 'mond', label: 'MOND pur', color: 'accent-amber-600 dark:accent-amber-400' },
              ] as const
            ).map((item) => {
              const priorVal = priors[item.key];
              const postVal = posteriors[item.key];
              const diff = postVal - priorVal;
              return (
                <div
                  key={item.key}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 p-3 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <label htmlFor={`bayes-${item.key}`} className="font-semibold text-slate-900 dark:text-white">
                      {item.label}
                    </label>
                    <div className="font-mono tabular-nums text-right">
                      <span className="font-bold text-slate-900 dark:text-white">{priorVal} %</span>
                      {activeScenario && (
                        <span
                          className={`ml-2 text-xs font-bold ${
                            diff > 0
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : diff < 0
                              ? 'text-rose-700 dark:text-rose-400'
                              : 'text-slate-500'
                          }`}
                        >
                          → {postVal} % ({diff > 0 ? `+${diff}` : diff})
                        </span>
                      )}
                    </div>
                  </div>
                  <input
                    id={`bayes-${item.key}`}
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={priorVal}
                    onChange={(e) => handleSliderChange(item.key, parseInt(e.target.value, 10))}
                    className={`w-full h-3 cursor-pointer ${item.color}`}
                  />
                </div>
              );
            })}
          </div>

          {/* 4 Scénarios futurs 2027 */}
          <div className="space-y-3.5">
            <div className="vcg-scale-xs font-mono text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
              2. Clique sur un scénario futur 2027 pour mettre à jour tes paris
            </div>
            <div className="space-y-2">
              {BAYESIAN_SCENARIOS.map((sc) => {
                const active = selectedScenarioId === sc.id;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setSelectedScenarioId(active ? null : sc.id)}
                    aria-pressed={active}
                    className={`w-full min-h-[56px] rounded-xl border p-3.5 text-left transition-colors ${
                      active
                        ? 'border-blue-600 dark:border-sky-400 bg-blue-50 dark:bg-sky-950/60'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 hover:border-slate-300'
                    }`}
                  >
                    <div className="font-bold text-slate-900 dark:text-white">{sc.label}</div>
                    <div className="vcg-scale-xs mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                      {sc.shortDesc}
                    </div>
                  </button>
                );
              })}
            </div>

            {activeScenario ? (
              <div className="rounded-xl border border-blue-200 dark:border-sky-800 bg-blue-50/60 dark:bg-sky-950/30 p-4 space-y-2.5">
                <div className="font-mono text-xs font-bold text-blue-800 dark:text-sky-300">
                  MISE À JOUR APRÈS SCÉNARIO
                </div>
                {/* Posterior stacked bar */}
                <div className="flex h-7 w-full overflow-hidden rounded-md font-mono text-[11px] font-bold text-white">
                  {posteriors.particles > 0 && (
                    <div style={{ width: `${posteriors.particles}%` }} className="flex items-center justify-center bg-blue-700 dark:bg-sky-600">
                      {posteriors.particles >= 10 ? `${posteriors.particles}%` : ''}
                    </div>
                  )}
                  {posteriors.hybrid > 0 && (
                    <div style={{ width: `${posteriors.hybrid}%` }} className="flex items-center justify-center bg-teal-600">
                      {posteriors.hybrid >= 10 ? `${posteriors.hybrid}%` : ''}
                    </div>
                  )}
                  {posteriors.pbh > 0 && (
                    <div style={{ width: `${posteriors.pbh}%` }} className="flex items-center justify-center bg-slate-600">
                      {posteriors.pbh >= 10 ? `${posteriors.pbh}%` : ''}
                    </div>
                  )}
                  {posteriors.mond > 0 && (
                    <div style={{ width: `${posteriors.mond}%` }} className="flex items-center justify-center bg-amber-600">
                      {posteriors.mond >= 10 ? `${posteriors.mond}%` : ''}
                    </div>
                  )}
                </div>
                <p className="vcg-scale-sm text-sm text-slate-800 dark:text-slate-200">
                  {mode === 'public' ? activeScenario.explanationPublic : activeScenario.explanationTech}
                </p>
              </div>
            ) : (
              <div className="vcg-scale-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 p-4 text-sm text-slate-600 dark:text-slate-400">
                Sélectionnez un scénario ci-dessus pour observer la règle de Bayes en action. <strong>Règle anti-double-comptage :</strong> on ne met à jour ses probabilités que sur une information vraiment nouvelle — jamais en recomptant un résultat déjà intégré dans ses paris initiaux.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Glossaire express filtrable (17 termes) */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-blue-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Glossaire express ({filteredGlossary.length} / {GLOSSARY_ITEMS.length} notions)
            </h2>
          </div>
          <span className="vcg-scale-xs font-mono text-xs text-slate-500 dark:text-slate-400">
            Affichage : {mode === 'public' ? 'Grand Public' : 'Technique & Chercheurs'}
          </span>
        </div>

        {/* Search + Category filter */}
        <div className="space-y-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un terme (ex. QUMOND, Cassini, SPARC, DC14, fantôme)..."
              aria-label="Filtrer le glossaire"
              className="min-h-[48px] w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 pl-10 pr-4 text-sm text-slate-900 dark:text-slate-100 focus:border-blue-600 dark:focus:border-sky-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`min-h-[40px] rounded-lg border px-3 text-xs font-semibold transition-colors ${
                  categoryFilter === cat
                    ? 'border-blue-600 dark:border-sky-400 bg-blue-50 dark:bg-sky-950/60 text-blue-900 dark:text-sky-100'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Glossary entries */}
        {filteredGlossary.length === 0 ? (
          <p className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 text-sm text-slate-600 dark:text-slate-400">
            Aucun terme ne correspond à « {query} ». Essayez un autre mot-clé ou réinitialisez le filtre.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredGlossary.map((item) => (
              <div
                key={item.term}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-mono text-base font-bold text-slate-900 dark:text-white">
                    {item.term}
                  </h3>
                  <span className="vcg-scale-xs text-xs text-slate-500 dark:text-slate-400">
                    {item.category}
                  </span>
                </div>
                <p className="vcg-scale-sm mt-2 text-sm text-slate-700 dark:text-slate-300">
                  {mode === 'public' ? item.publicDef : item.techDef}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
