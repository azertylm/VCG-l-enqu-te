import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, FileCode2, Lock, ShieldCheck } from 'lucide-react';
import { AMENDMENT_STEPS, ReadingMode } from '../../data/vcgData';

interface Tab5AmendmentBProps {
  mode: ReadingMode;
}

export const Tab5AmendmentB: React.FC<Tab5AmendmentBProps> = ({ mode }) => {
  const [activeStep, setActiveStep] = useState<number>(4);
  const current = AMENDMENT_STEPS.find((s) => s.step === activeStep) || AMENDMENT_STEPS[0];

  return (
    <div className="space-y-8">
      {/* En-tête + Statut officiel en grand */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-7">
        <p className="vcg-scale-xs font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-sky-400">
          Étape 5 sur 7 · docs/REGISTRE_AMENDEMENT_B.md
        </p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
          Le Protocole en Aveugle hors-SPARC (Amendement B)
        </h1>
        <p className="mt-3 text-slate-700 dark:text-slate-300">
          {mode === 'public'
            ? "Quand un chercheur connaît déjà le résultat avant de choisir ses filtres, il risque de favoriser inconsciemment sa théorie préférée. L'Amendement B met en place un « verrou en 2 commits » pré-enregistré sur GitHub (sans horodatage externe ni DOI) pour rendre cette triche involontaire impossible."
            : "Protocole de test hors échantillon en aveugle pré-enregistré sur GitHub (sans horodatage externe ni DOI) visant à neutraliser le sur-ajustement, le cherry-picking et le débogage asymétrique sur des galaxies indépendantes de SPARC."}
        </p>

        {/* Statut actuel en grand */}
        <div className="mt-5 rounded-xl border border-amber-300 dark:border-amber-800/80 bg-amber-50 dark:bg-amber-950/30 p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-lg sm:text-xl font-bold text-amber-800 dark:text-amber-300">
              <AlertTriangle className="h-6 w-6 shrink-0" aria-hidden="true" />
              <span>STATUT OFFICIEL ACTUEL : NON CONCLUANT</span>
            </div>
            <span className="vcg-scale-xs font-mono text-xs text-amber-900/80 dark:text-amber-200/80">
              Critères V41 non relâchés
            </span>
          </div>
          <p className="mt-2 text-slate-800 dark:text-slate-200">
            En attente de réception des <strong>tables natives complètes</strong> (zéro numérisation de figure). Demandes envoyées aux auteurs pour :
          </p>
          <ul className="vcg-scale-sm mt-2 list-disc pl-5 space-y-1 text-sm text-slate-800 dark:text-slate-200">
            <li>
              Les <strong>15 spirales super-massives</strong> de <strong>Di Teodoro et al. (2023)</strong>.
            </li>
            <li>
              L&apos;échantillon <strong>MIGHTEE-HI / 3,6 µm</strong> de <strong>Ponomareva</strong>.
            </li>
          </ul>
        </div>
      </section>

      {/* Diagramme interactif en 5 étapes du Verrou en 2 Commits */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            Le Verrou en 2 Commits : 5 étapes séquentielles
          </h2>
          <span className="vcg-scale-xs text-xs text-slate-500 dark:text-slate-400">
            Touchez une étape pour inspecter son garde-fou
          </span>
        </div>

        {/* 5-step interactive horizontal/grid pipeline */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
          {AMENDMENT_STEPS.map((s) => {
            const active = activeStep === s.step;
            return (
              <button
                key={s.step}
                type="button"
                onClick={() => setActiveStep(s.step)}
                className={`min-h-[68px] rounded-xl border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  active
                    ? 'border-blue-600 dark:border-sky-400 bg-blue-50 dark:bg-sky-950/60'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-blue-700 dark:text-sky-400">
                    Étape 0{s.step}
                  </span>
                  {s.step >= 4 && (
                    <Lock className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  )}
                </div>
                <div className="mt-1 text-sm font-bold leading-snug text-slate-900 dark:text-white">
                  {s.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Step Detail Panel */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              0{current.step}. {current.title}
            </h3>
            <span className="font-mono text-xs font-semibold text-blue-700 dark:text-sky-400">
              {current.tag}
            </span>
          </div>
          <p className="text-slate-700 dark:text-slate-300">
            {mode === 'public' ? current.publicDesc : current.techDesc}
          </p>
          <div className="vcg-scale-sm flex items-start gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-3 text-sm text-slate-700 dark:text-slate-300">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            <span>
              <strong className="text-slate-900 dark:text-white">Garde-fou : </strong>
              {current.guardrail}
            </span>
          </div>
        </div>
      </section>

      {/* Grille des seuils mécaniques gelés (Commit 1) & paramètres V41 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 space-y-3">
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
            <FileCode2 className="h-5 w-5 text-blue-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
            <h2>Paramètres V41 gelés (Commit 1)</h2>
          </div>
          <div className="grid grid-cols-2 gap-3 font-mono text-sm">
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-3">
              <div className="text-xs text-slate-500 dark:text-slate-400">Accélération a0</div>
              <div className="mt-0.5 font-bold tabular-nums text-slate-900 dark:text-white">
                0,77 × 10⁻¹⁰ m/s²
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-3">
              <div className="text-xs text-slate-500 dark:text-slate-400">Modèle M1 (M/L)</div>
              <div className="mt-0.5 font-bold tabular-nums text-slate-900 dark:text-white">
                Υ_disk = 0,50 · Υ_bul = 0,70
              </div>
            </div>
          </div>
          <p className="vcg-scale-sm text-sm text-slate-600 dark:text-slate-300">
            Séparation étanche entre critères de qualité neutres <strong>3A</strong> (profils natifs{' '}
            <span className="font-mono">V_gas, V_disk, V_bulge</span>, drapeau cinématique propre, incertitudes,{' '}
            <span className="font-mono">≥ 5</span> points) et exclusions de régime <span className="font-mono">ω</span> (ex.{' '}
            <span className="font-mono">30° ≤ i &lt; 80°</span>), avec sensibilité obligatoire sur l&apos;ensemble 3A.
          </p>
        </section>

        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 space-y-3">
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
            <CheckCircle2 className="h-5 w-5 text-blue-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
            <h2>Règles mécaniques de verdict (zéro négociation)</h2>
          </div>
          <div className="space-y-2 text-sm">
            <div className="rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/20 p-3">
              <span className="font-mono font-bold text-emerald-800 dark:text-emerald-300">RÉUSSITE · </span>
              <span className="font-mono font-semibold">Δ ≥ +30</span> (avec IC95 strictement &gt; 0, robuste sans la galaxie #1 et sans <span className="font-mono">ω</span>).
            </div>
            <div className="rounded-lg border border-rose-200 dark:border-rose-900/60 bg-rose-50/60 dark:bg-rose-950/20 p-3">
              <span className="font-mono font-bold text-rose-800 dark:text-rose-300">ÉCHEC · </span>
              <span className="font-mono font-semibold">Δ ≤ -30</span> (avec robustesse équivalente).
            </div>
            <div className="rounded-lg border border-amber-200 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/20 p-3">
              <span className="font-mono font-bold text-amber-800 dark:text-amber-300">NON CONCLUANT · </span>
              Si <span className="font-mono">&lt; 5</span> galaxies, si l&apos;IC95 coupe <span className="font-mono">0</span>, si la galaxie #1 porte le signal, ou si le signe s&apos;inverse sans <span className="font-mono">ω</span>. Toute retouche après le 1er score passe en <span className="font-mono font-semibold">EXPLORATOIRE — HORS PROTOCOLE</span>.
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
