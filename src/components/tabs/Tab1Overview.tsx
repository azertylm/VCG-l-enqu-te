import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp, ShieldAlert, AlertTriangle, Layers } from 'lucide-react';
import { FLYNN_LEVELS, ReadingMode, TabId } from '../../data/vcgData';

interface Tab1OverviewProps {
  mode: ReadingMode;
  onSelectTab: (tab: TabId) => void;
}

export const Tab1Overview: React.FC<Tab1OverviewProps> = ({ mode, onSelectTab }) => {
  const [selectedLevel, setSelectedLevel] = useState<number>(3);

  return (
    <div className="space-y-8">
      {/* En-tête de section : Comprendre en 30 secondes */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-7">
        <p className="vcg-scale-xs font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-sky-400">
          Étape 1 sur 7 · Comprendre en 30 secondes
        </p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
          De l&apos;hypothèse théorique à l&apos;arbitre pré-enregistré
        </h1>

        <div className="mt-4 space-y-3 text-slate-700 dark:text-slate-300">
          {mode === 'public' ? (
            <>
              <p>
                L&apos;astrophysique moderne fait face à deux grandes énigmes : la{' '}
                <strong className="text-slate-900 dark:text-white">matière noire</strong> (les étoiles au bord des galaxies tournent bien trop vite pour la seule matière visible) et l&apos;
                <strong className="text-slate-900 dark:text-white">énergie noire</strong> (l&apos;expansion de l&apos;Univers accélère).
              </p>
              <p>
                Deux grandes familles s&apos;opposent historiquement pour expliquer les galaxies : ajouter des{' '}
                <strong className="text-slate-900 dark:text-white">halos invisibles de particules (ΛCDM)</strong>, ou{' '}
                <strong className="text-slate-900 dark:text-white">modifier la loi de la gravité (MOND)</strong> lorsque l&apos;accélération devient très faible.
              </p>
              <p>
                Né comme une tentative théorique indépendante (<em>Gravité Khronométrique Variable</em>), le projet{' '}
                <strong className="text-slate-900 dark:text-white">VCG</strong> a progressivement basculé vers un rôle plus utile et plus exigeant : devenir un{' '}
                <strong className="text-slate-900 dark:text-white">arbitre pré-enregistré sur GitHub (sans horodatage externe ni DOI)</strong>, qui publie aussi bien ses réfutations et ses retraits que ses pistes ouvertes.
              </p>
            </>
          ) : (
            <>
              <p>
                Le débat galactique oppose les profils de halos de matière noire froide ou auto-interactive (ΛCDM :{' '}
                <span className="font-mono text-sm">NFW, coreNFW, core-Einasto, DC14, SIDM</span>) aux lois de gravité modifiée à échelle d&apos;accélération{' '}
                <span className="font-mono text-sm">a0</span> (MOND / QUMOND / RAR). À l&apos;échelle cosmologique s&apos;ajoute la nature de l&apos;accélération tardive (constante{' '}
                <span className="font-mono text-sm">Λ</span> vs énergie noire dynamique sondée par DESI DR2 et Euclid).
              </p>
              <p>
                Entre les versions <span className="font-mono text-sm">V37</span> et <span className="font-mono text-sm">V45</span> (jusqu&apos;au 20 décembre 2026), VCG a abandonné ses affirmations mécaniques réfutées (Branche B, mécanisme{' '}
                <span className="font-mono text-sm">φ = 1</span>) pour se recentrer sur des audits reproductibles en code ouvert (
                <span className="font-mono text-sm">115/115 pytest</span> sur <span className="font-mono text-sm">main</span>), un benchmark bayésien sous bruit corrélé (V44), un protocole en aveugle hors-SPARC (V41 / Amendement B) et un test mécanique Cassini <span className="font-mono text-sm">Q2</span> (V45).
              </p>
            </>
          )}
        </div>
      </section>

      {/* Tableau de bord des 4 chiffres clés actuels */}
      <section aria-label="Quatre repères clés du journal des preuves">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            État factuel au 20 décembre 2026
          </h2>
          <span className="vcg-scale-xs font-mono text-xs text-slate-500 dark:text-slate-400">
            Dépôt public main · zéro chiffre extrapolé
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-4 flex flex-col justify-between">
            <div className="vcg-scale-xs text-xs font-medium text-slate-500 dark:text-slate-400">
              Suite reproductible GitHub
            </div>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
              115 / 115
            </div>
            <p className="vcg-scale-sm mt-2 text-sm text-slate-600 dark:text-slate-300">
              Tests <span className="font-mono">pytest</span> verts sur <span className="font-mono">main</span> (2 CI vertes, tests gelés V41 intacts).
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectTab('cassini')}
            className="text-left rounded-xl border border-rose-200 dark:border-rose-900/70 bg-white dark:bg-[#111b2e] p-4 flex flex-col justify-between transition-colors hover:border-rose-400 dark:hover:border-rose-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <div className="vcg-scale-xs flex items-center justify-between text-xs font-medium text-rose-700 dark:text-rose-400">
              <span>Verdict Note V45 (Cassini Q2)</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </div>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-rose-700 dark:text-rose-400">
              EXCLU (19,3 σ)
            </div>
            <p className="vcg-scale-sm mt-2 text-sm text-slate-600 dark:text-slate-300">
              QUMOND universel non filtré exclu face à Park (2026) à <span className="font-mono">g_ext</span> nominal.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('amendment')}
            className="text-left rounded-xl border border-amber-200 dark:border-amber-900/70 bg-white dark:bg-[#111b2e] p-4 flex flex-col justify-between transition-colors hover:border-amber-400 dark:hover:border-amber-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <div className="vcg-scale-xs flex items-center justify-between text-xs font-medium text-amber-700 dark:text-amber-400">
              <span>Verdict hors SPARC (Amendement B)</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </div>
            <div className="mt-2 font-mono text-xl font-bold text-amber-700 dark:text-amber-400">
              NON CONCLUANT
            </div>
            <p className="vcg-scale-sm mt-2 text-sm text-slate-600 dark:text-slate-300">
              Critères V41 non relâchés ; en attente des tables natives indépendantes.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('retractions')}
            className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-4 flex flex-col justify-between transition-colors hover:border-blue-400 dark:hover:border-sky-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <div className="vcg-scale-xs flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>Autocorrection documentée</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </div>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-blue-700 dark:text-sky-400">
              3 retraits publics
            </div>
            <p className="vcg-scale-sm mt-2 text-sm text-slate-600 dark:text-slate-300">
              V37.0 (Branche B), V38.4 (<span className="font-mono">φ = 1</span>) et V40.2 (revendication SPARC V39).
            </p>
          </button>
        </div>
      </section>

      {/* Composant interactif : L'Escalier des 3 Questions (David C. Flynn) */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <p className="vcg-scale-xs font-mono text-xs text-blue-700 dark:text-sky-400">
              Cadre méthodologique · David C. Flynn
            </p>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              L&apos;Escalier des 3 Questions (jamais équivalentes)
            </h2>
          </div>
          <span className="vcg-scale-xs text-xs text-slate-500 dark:text-slate-400">
            Cliquez sur chaque niveau pour inspecter son verdict
          </span>
        </div>

        <p className="mt-4 text-slate-700 dark:text-slate-300">
          {mode === 'public'
            ? "Une erreur fréquente en physique consiste à confondre trois questions très différentes. Réussir le premier palier ne valide jamais le deuxième, et réussir le deuxième ne valide jamais le troisième."
            : "Distinction stricte rappelée par David C. Flynn : l'adéquation empirique rétrospective (Niveau 1), la généralisation hors échantillon à paramètres gelés (Niveau 2) et l'identification univoque du mécanisme physique sous-jacent (Niveau 3) sont logiquement indépendantes."}
        </p>

        {/* Visual staircase selector */}
        <div className="mt-6 space-y-3">
          {FLYNN_LEVELS.map((item) => {
            const isOpen = selectedLevel === item.level;
            const toneStyle =
              item.statusTone === 'danger'
                ? 'text-rose-700 dark:text-rose-400'
                : item.statusTone === 'warn'
                ? 'text-amber-700 dark:text-amber-400'
                : 'text-blue-700 dark:text-sky-400';

            const StatusIcon =
              item.statusTone === 'danger'
                ? ShieldAlert
                : item.statusTone === 'warn'
                ? AlertTriangle
                : Layers;

            return (
              <div
                key={item.level}
                className={`rounded-xl border transition-colors ${
                  isOpen
                    ? 'border-blue-600 dark:border-sky-400 bg-slate-50 dark:bg-slate-900/60'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedLevel(isOpen ? 0 : item.level)}
                  aria-expanded={isOpen}
                  className="flex min-h-[56px] w-full items-start sm:items-center justify-between gap-3 p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 dark:bg-slate-100 font-mono text-sm font-bold text-white dark:text-slate-900">
                      {item.level}
                    </span>
                    <div className="min-w-0">
                      <div className="font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </div>
                      <div className="vcg-scale-sm mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                        {mode === 'public' ? item.questionPublic : item.questionTech}
                      </div>
                      <div className={`vcg-scale-xs mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold ${toneStyle}`}>
                        <StatusIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.statusLabel}</span>
                      </div>
                    </div>
                  </div>
                  <span className="mt-1 shrink-0 text-slate-500 dark:text-slate-400">
                    {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-200 dark:border-slate-800 px-4 py-4 sm:pl-15 space-y-3">
                    <div className="text-slate-800 dark:text-slate-200">
                      <span className="font-semibold text-slate-900 dark:text-white">Bilan vérifié : </span>
                      {mode === 'public' ? item.answerPublic : item.answerTech}
                    </div>
                    <div className="vcg-scale-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111b2e] p-3 text-sm text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        Pourquoi ce niveau ne suffit pas pour le suivant :{' '}
                      </span>
                      {item.whyDistinct}
                    </div>
                    <div className="flex flex-wrap gap-3 pt-1">
                      {item.level === 1 && (
                        <button
                          type="button"
                          onClick={() => onSelectTab('sparc')}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 dark:bg-sky-500 px-4 py-2 text-sm font-semibold text-white dark:text-slate-950 hover:bg-blue-800 dark:hover:bg-sky-400"
                        >
                          <span>Voir le Match SPARC (Note V44)</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                      {item.level === 2 && (
                        <button
                          type="button"
                          onClick={() => onSelectTab('amendment')}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 dark:bg-sky-500 px-4 py-2 text-sm font-semibold text-white dark:text-slate-950 hover:bg-blue-800 dark:hover:bg-sky-400"
                        >
                          <span>Inspecter le Protocole Amendement B</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                      {item.level === 3 && (
                        <button
                          type="button"
                          onClick={() => onSelectTab('cassini')}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 dark:bg-sky-500 px-4 py-2 text-sm font-semibold text-white dark:text-slate-950 hover:bg-blue-800 dark:hover:bg-sky-400"
                        >
                          <span>Comprendre le Mur de Cassini (Note V45)</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Ce qui a été retiré (rappel de discipline) */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/50 p-5">
        <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <CheckCircle2 className="h-5 w-5 text-blue-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
          <h3>Éléments définitivement retirés (jamais présentés comme valides)</h3>
        </div>
        <div className="vcg-scale-sm mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700 dark:text-slate-300">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-3">
            <span className="font-mono font-semibold text-rose-700 dark:text-rose-400">RETIRÉ · </span>
            Ancienne Branche B (<span className="font-mono">ξ = 3,1 kau</span>), exclue par Cassini.
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-3">
            <span className="font-mono font-semibold text-rose-700 dark:text-rose-400">RÉFUTÉ · </span>
            Mécanisme de bascule <span className="font-mono">φ = 1</span> (<span className="font-mono">0 / 145</span> galaxies SPARC).
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-3">
            <span className="font-mono font-semibold text-rose-700 dark:text-rose-400">RETIRÉ · </span>
            Facteurs de Bayes annoncés avant calcul d&apos;évidence complète (V37.0).
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-3">
            <span className="font-mono font-semibold text-rose-700 dark:text-rose-400">CORRIGÉ · </span>
            Revendication SPARC V39 retirée (effectif audité à <span className="font-mono">139</span> en V40.2).
          </div>
        </div>
      </section>
    </div>
  );
};
