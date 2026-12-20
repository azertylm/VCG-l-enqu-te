import React, { useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Info,
  RotateCcw,
  ShieldX,
} from 'lucide-react';
import { ReadingMode, TIMELINE_ENTRIES } from '../../data/vcgData';

interface Tab4RetractionsProps {
  mode: ReadingMode;
}

export const Tab4Retractions: React.FC<Tab4RetractionsProps> = ({ mode }) => {
  const [openIds, setOpenIds] = useState<string[]>(['v38-4', 'v45']);

  const toggleId = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const expandAll = () => setOpenIds(TIMELINE_ENTRIES.map((e) => e.id));
  const collapseAll = () => setOpenIds([]);

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-7">
        <p className="vcg-scale-xs font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-sky-400">
          Étape 4 sur 7 · Histoire complète de l&apos;autocorrection
        </p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
          Le Musée des Retraits &amp; de l&apos;Autocorrection (V37 → V45)
        </h1>
        <p className="mt-3 text-slate-700 dark:text-slate-300">
          {mode === 'public'
            ? "La science progresse surtout en éliminant ce qui ne résiste pas aux faits. Cette frise expose sans fard chaque piste retirée, réfutée ou corrigée dans l'historique du projet VCG."
            : "Journal chronologique des retraits publics, réfutations numériques et audits méthodologiques enregistrés sur le dépôt public entre V37.0 et V45 (jusqu'au 20 décembre 2026)."}
        </p>
      </section>

      {/* Frise chronologique cliquable */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            Chronologie des 6 jalons vérifiés
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={expandAll}
              className="min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111b2e] px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Tout déplier
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111b2e] px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Tout replier
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {TIMELINE_ENTRIES.map((entry) => {
            const isOpen = openIds.includes(entry.id);

            const badgeClass =
              entry.badgeTone === 'danger'
                ? 'text-rose-700 dark:text-rose-400 border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40'
                : entry.badgeTone === 'warn'
                ? 'text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40'
                : entry.badgeTone === 'info'
                ? 'text-blue-800 dark:text-sky-300 border-blue-300 dark:border-sky-800 bg-blue-50 dark:bg-sky-950/40'
                : 'text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800';

            const BadgeIcon =
              entry.badgeTone === 'danger'
                ? entry.badge === 'EXCLU'
                  ? AlertOctagon
                  : ShieldX
                : entry.badgeTone === 'warn'
                ? AlertTriangle
                : entry.badgeTone === 'info'
                ? RotateCcw
                : Info;

            return (
              <article
                key={entry.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleId(entry.id)}
                  aria-expanded={isOpen}
                  className="flex min-h-[64px] w-full items-start sm:items-center justify-between gap-3 p-4 sm:p-5 text-left hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                        {entry.version}
                      </span>
                      <span className="text-slate-400" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white">{entry.title}</span>
                      <span
                        className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[11px] font-bold ${badgeClass}`}
                      >
                        <BadgeIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {entry.badge}
                      </span>
                    </div>
                    <p className="vcg-scale-sm text-sm text-slate-600 dark:text-slate-300">
                      {entry.shortPublic}
                    </p>
                  </div>
                  <span className="mt-1 shrink-0 text-slate-500 dark:text-slate-400">
                    {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-4 sm:p-5 space-y-3">
                    <p className="text-slate-800 dark:text-slate-200">
                      {mode === 'public' ? entry.detailPublic : entry.detailTech}
                    </p>
                    <div className="vcg-scale-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111b2e] p-3 text-sm text-slate-700 dark:text-slate-300">
                      <strong className="text-slate-900 dark:text-white">Leçon méthodologique : </strong>
                      {entry.lesson}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Clarification explicite des trois effectifs SPARC (145 / 139 / 62) */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-6">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          Repère anti-confusion : pourquoi voit-on trois nombres de galaxies SPARC ?
        </h2>
        <p className="mt-2 text-slate-700 dark:text-slate-300">
          Le catalogue SPARC complet compte 175 galaxies, mais chaque test du journal a travaillé sur un sous-ensemble précisément défini et documenté :
        </p>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-4">
            <div className="font-mono text-2xl font-bold tabular-nums text-rose-700 dark:text-rose-400">
              145 galaxies
            </div>
            <div className="mt-1 font-bold text-slate-900 dark:text-white">Note V38.4</div>
            <p className="vcg-scale-sm mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              Effectif utilisé pour tester le mécanisme de bascule <span className="font-mono">φ = 1</span>. Résultat : <span className="font-mono font-semibold">0 / 145</span> galaxies basculent.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-4">
            <div className="font-mono text-2xl font-bold tabular-nums text-blue-700 dark:text-sky-400">
              139 galaxies
            </div>
            <div className="mt-1 font-bold text-slate-900 dark:text-white">Audit V40.2</div>
            <p className="vcg-scale-sm mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              Effectif audité et corrigé après retrait de la revendication SPARC V39.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-4">
            <div className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
              62 galaxies
            </div>
            <div className="mt-1 font-bold text-slate-900 dark:text-white">Note V44 (référence)</div>
            <p className="vcg-scale-sm mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              Sous-échantillon de référence du benchmark bayésien complet (bruit corrélé <span className="font-mono">k = 2 R_d</span>, priors disque/bulbe, <span className="font-mono">57</span> sans les 5 extrêmes, <span className="font-mono">53</span> propres <span className="font-mono">i &lt; 80°</span>).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
