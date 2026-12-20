import React from 'react';
import { CheckCircle2, Compass, HelpCircle, Lock, ShieldAlert } from 'lucide-react';
import { ReadingMode, THREE_PATHWAYS } from '../../data/vcgData';

interface Tab6PathwaysProps {
  mode: ReadingMode;
}

export const Tab6Pathways: React.FC<Tab6PathwaysProps> = ({ mode }) => {
  return (
    <div className="space-y-8">
      {/* En-tête */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-7">
        <p className="vcg-scale-xs font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-sky-400">
          Étape 6 sur 7 · Après φ = 1 et Cassini V45
        </p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
          Les 3 Voies Théoriques, la Piste URC &amp; la Cosmologie 2026–2027
        </h1>
        <p className="mt-3 text-slate-700 dark:text-slate-300">
          {mode === 'public'
            ? "Fermer les impasses permet de voir clairement ce qui reste debout. Voici les trois familles physiques encore honnêtes après Cassini V45, la démarche pragmatique de Paolo Salucci, et l'état réel des grands verrous cosmologiques."
            : "Cartographie des trois classes théoriques non immédiatement exclues après V38.4 et V45, articulation avec la Courbe de Rotation Universelle (Salucci) et synthèse factuelle des contraintes CMB / amas / neutrinos / DESI DR2 / Gaia DR4."}
        </p>
      </section>

      {/* Les 3 Voies physiquement honnêtes */}
      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          Les 3 voies physiquement honnêtes après Cassini V45
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {THREE_PATHWAYS.map((way) => (
            <article
              key={way.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase text-blue-700 dark:text-sky-400">
                    {way.number}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-mono text-[11px] font-semibold ${
                      way.cassiniTone === 'ok'
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-amber-700 dark:text-amber-400'
                    }`}
                  >
                    {way.cassiniTone === 'ok' ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    {way.cassiniStatus}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold leading-snug text-slate-900 dark:text-white">
                  {way.title}
                </h3>

                <p className="vcg-scale-sm text-sm text-slate-700 dark:text-slate-300">
                  {mode === 'public' ? way.publicDesc : way.techDesc}
                </p>
              </div>

              <div className="space-y-2.5 border-t border-slate-200 dark:border-slate-800 pt-3">
                <div className="vcg-scale-xs text-xs font-semibold text-slate-900 dark:text-white">
                  Test décisif : <span className="font-normal text-slate-600 dark:text-slate-300">{way.gaiaTest}</span>
                </div>
                <ul className="vcg-scale-xs space-y-1 text-xs text-slate-600 dark:text-slate-400 list-disc pl-4">
                  {way.hurdles.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section dédiée : Paolo Salucci & la Courbe de Rotation Universelle (URC) */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-blue-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            La piste de Paolo Salucci : partir des données (URC)
          </h2>
        </div>

        <p className="text-slate-700 dark:text-slate-300">
          {mode === 'public'
            ? "Plutôt que de s'enfermer dans une guerre idéologique MOND contre ΛCDM, l'astrophysicien Paolo Salucci propose de partir directement de la Courbe de Rotation Universelle (URC) observée dans les galaxies réelles."
            : "L'approche URC (Universal Rotation Curve) privilégie la reconstruction empirique des profils de masse galactiques avant toute interprétation microphysique. Elle souligne que la constance approchée de la densité de surface centrale ρ0 · r_c constitue un bon test de cohérence interne, mais demeure insuffisamment discriminante seule."}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-4">
            <div className="font-mono text-xs font-bold text-slate-600 dark:text-slate-400">
              TEST DE COHÉRENCE (PEU DISCRIMINANT SEUL)
            </div>
            <div className="mt-1 font-bold text-slate-900 dark:text-white">
              Constance de <span className="font-mono">ρ0 · r_c</span>
            </div>
            <p className="vcg-scale-sm mt-1 text-sm text-slate-600 dark:text-slate-300">
              Le produit de la densité centrale par le rayon de cœur reste remarquablement constant d&apos;une galaxie à l&apos;autre — un repère utile, mais reproductible par plusieurs familles de modèles.
            </p>
          </div>

          <div className="rounded-lg border border-blue-200 dark:border-sky-900/60 bg-blue-50/50 dark:bg-sky-950/20 p-4">
            <div className="font-mono text-xs font-bold text-blue-700 dark:text-sky-400">
              LES 3 VRAIS ARBITRES OBSERVATIONNELS
            </div>
            <ul className="vcg-scale-sm mt-2 space-y-1.5 text-sm text-slate-800 dark:text-slate-200 list-disc pl-4">
              <li>
                Les <strong>rayons externes des spirales super-massives</strong> (ex. Di Teodoro et al. 2023).
              </li>
              <li>
                Les <strong>naines ultra-diffuses (UDG) riches en HI</strong>.
              </li>
              <li>
                Les <strong>courbes de rotation par lentillage faible jusqu&apos;à ~1 Mpc</strong> (Mistele et al. 2024).
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Frise : Verrous forts de ΛCDM vs Vraies questions ouvertes 2026–2027 */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Verrous forts */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-slate-700 dark:text-slate-300 shrink-0" aria-hidden="true" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Verrous forts en faveur de ΛCDM
            </h2>
          </div>

          <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
            <li className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 p-3">
              <strong className="text-slate-900 dark:text-white">3e pic du CMB :</strong> impose une composante de matière sans pression dès <span className="font-mono">380 000 ans</span> après le Big Bang.
            </li>
            <li className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 p-3">
              <strong className="text-slate-900 dark:text-white">Amas du Boulet :</strong> décalage entre lentillage gravitationnel et gaz chaud à <span className="font-mono">~8 σ</span> (un déficit d&apos;un facteur <span className="font-mono">~2</span> subsiste même en MOND).
            </li>
            <li className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 p-3">
              <strong className="text-slate-900 dark:text-white">Neutrinos bornés :</strong> <span className="font-mono">KATRIN (&lt; 0,45 eV)</span> et <span className="font-mono">DESI DR2 (&lt; 0,064 eV)</span> éliminent l&apos;hypothèse de neutrinos actifs à <span className="font-mono">2 eV</span> pour sauver MOND dans les amas.
            </li>
            <li className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 p-3">
              <strong className="text-slate-900 dark:text-white">Apaisement de la tension S8 :</strong> les résultats <span className="font-mono">KiDS-Legacy (2025)</span> réduisent fortement l&apos;écart antérieur sur la grumeauté de la matière.
            </li>
          </ul>
        </div>

        {/* Vraies questions ouvertes 2026–2027 */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-5 space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-blue-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Vraies questions ouvertes 2026–2027
            </h2>
          </div>

          <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
            <li className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 p-3">
              <strong className="text-slate-900 dark:text-white">Particule toujours introuvable :</strong> aucune détection directe dans <span className="font-mono">LZ</span>, <span className="font-mono">XENONnT</span> ni les recherches d&apos;axions à ce jour.
            </li>
            <li className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 p-3">
              <strong className="text-slate-900 dark:text-white">Tension de Hubble :</strong> <span className="font-mono">SH0ES (~73)</span> face à <span className="font-mono">Planck (67,4)</span> et <span className="font-mono">CCHP (~70 km/s/Mpc)</span>.
            </li>
            <li className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 p-3">
              <strong className="text-slate-900 dark:text-white">Énergie noire (DESI DR2) :</strong> signal à <span className="font-mono">2,8 à 4,2 σ</span> selon les supernovas, franchissement potentiel de la ligne fantôme <span className="font-mono">w = -1</span> (attente de DESI final + CMB seul et d&apos;<strong>Euclid 2027</strong>).
            </li>
            <li className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 p-3">
              <strong className="text-slate-900 dark:text-white">Binaires larges Gaia DR4 &amp; gaz à z ~ 1 :</strong> nettoyage critique des étoiles triples cachées dans Gaia DR4 ; incertitude <span className="font-mono">~0,2 dex</span> sur le gaz moléculaire à <span className="font-mono">z ~ 1</span> (<span className="font-mono">JWST + ALMA</span>).
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};
