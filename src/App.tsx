import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ExternalLink,
  FlaskConical,
  Info,
  List,
  X,
} from 'lucide-react';
import { AlphabetteHeader } from './components/AlphabetteHeader';
import { Tab1Overview } from './components/tabs/Tab1Overview';
import { Tab2Cassini } from './components/tabs/Tab2Cassini';
import { Tab3Sparc } from './components/tabs/Tab3Sparc';
import { Tab4Retractions } from './components/tabs/Tab4Retractions';
import { Tab5AmendmentB } from './components/tabs/Tab5AmendmentB';
import { Tab6Pathways } from './components/tabs/Tab6Pathways';
import { Tab7BayesianGlossary } from './components/tabs/Tab7BayesianGlossary';
import { ReadingMode, TABS, TabId } from './data/vcgData';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('vcg_enquete_theme');
      if (saved === 'nuit') return true;
      if (saved === 'jour') return false;
      return false;
    } catch {
      return false;
    }
  });

  const [bigMode, setBigMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('vcg_enquete_big') === 'true';
    } catch {
      return false;
    }
  });

  const [readingMode, setReadingMode] = useState<ReadingMode>(() => {
    try {
      const saved = localStorage.getItem('vcg_enquete_reading_mode');
      return saved === 'tech' ? 'tech' : 'public';
    } catch {
      return 'public';
    }
  });

  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [compactMenuOpen, setCompactMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('vcg_enquete_theme', darkMode ? 'nuit' : 'jour');
    } catch {
      // ignore
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('vcg_enquete_big', String(bigMode));
    } catch {
      // ignore
    }
  }, [bigMode]);

  useEffect(() => {
    try {
      localStorage.setItem('vcg_enquete_reading_mode', readingMode);
    } catch {
      // ignore
    }
  }, [readingMode]);

  const activeIndex = TABS.findIndex((t) => t.id === activeTab);
  const prevTab = activeIndex > 0 ? TABS[activeIndex - 1] : null;
  const nextTab = activeIndex < TABS.length - 1 ? TABS[activeIndex + 1] : null;

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    setCompactMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      id="top"
      className={`min-h-screen flex flex-col bg-slate-50 dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 transition-colors ${
        bigMode ? 'vcg-big-mode' : ''
      }`}
    >
      {/* DOUBLE BARRE ALPHABETTE FIXE (PX FIXES, ISOLÉE DU MODE BIG) */}
      <AlphabetteHeader
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        bigMode={bigMode}
        onToggleBigMode={() => setBigMode((b) => !b)}
        onEnableSimpleMode={() => {
          setBigMode(true);
          setReadingMode('public');
        }}
        onGoHome={() => handleSelectTab('overview')}
      />

      {/* CONTENEUR PRINCIPAL */}
      <div className="vcg-main-content flex-1 w-full max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-5">
        {/* Bandeau de transparence discret mais visible dès l'ouverture */}
        <aside
          aria-label="Transparence et statut du projet"
          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] px-4 py-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-sky-400" aria-hidden="true" />
              <p className="vcg-scale-xs leading-relaxed">
                <strong className="text-slate-900 dark:text-white">Valentin Richaud</strong> (amateur indépendant, hors académie) · travail exploratoire assisté par IA,{' '}
                <strong className="text-slate-900 dark:text-white">non relu par les pairs</strong>,{' '}
                <strong className="text-slate-900 dark:text-white">aucun résultat nouveau revendiqué</strong>. Compagnon visuel et pédagogique distinct des scripts d&apos;audit Python/C reproductibles (
                <span className="font-mono">115/115 pytest</span>, 2 CI vertes sur <span className="font-mono">main</span>, tests gelés V41 intacts).
              </p>
            </div>
            <a
              href="https://github.com/azertylm/vcg-theory"
              target="_blank"
              rel="noopener noreferrer"
              className="vcg-scale-xs inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline"
            >
              <span>github.com/azertylm/vcg-theory</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </aside>

        {/* Barre de contrôle permanente : Double niveau de lecture + Sommaire compact */}
        <div className="no-print rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111b2e] p-3 sm:p-4 space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Bascule permanente Grand Public / Technique & Chercheurs */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="vcg-scale-xs font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Niveau de lecture :
              </span>
              <div
                role="group"
                aria-label="Choisir le niveau de lecture"
                className="inline-grid grid-cols-2 rounded-lg bg-slate-100 dark:bg-slate-900 p-1 w-full sm:w-auto"
              >
                <button
                  type="button"
                  onClick={() => setReadingMode('public')}
                  aria-pressed={readingMode === 'public'}
                  className={`min-h-[44px] flex items-center justify-center gap-1.5 rounded-md px-3 text-xs sm:text-sm font-semibold transition-colors ${
                    readingMode === 'public'
                      ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-sky-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="whitespace-nowrap">Grand Public</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReadingMode('tech')}
                  aria-pressed={readingMode === 'tech'}
                  className={`min-h-[44px] flex items-center justify-center gap-1.5 rounded-md px-3 text-xs sm:text-sm font-semibold transition-colors ${
                    readingMode === 'tech'
                      ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-sky-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <FlaskConical className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="whitespace-nowrap">Technique &amp; Chercheurs</span>
                </button>
              </div>
            </div>

            {/* Menu compact des 7 étapes (pratique sur smartphone) */}
            <div className="flex items-center justify-between md:justify-end gap-2">
              <span className="vcg-scale-xs font-mono text-xs text-slate-500 dark:text-slate-400">
                Section {activeIndex + 1} / {TABS.length}
              </span>
              <button
                type="button"
                onClick={() => setCompactMenuOpen((o) => !o)}
                aria-expanded={compactMenuOpen}
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {compactMenuOpen ? (
                  <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <List className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>Sommaire (7 étapes)</span>
              </button>
            </div>
          </div>

          {/* Sommaire compact déroulant */}
          {compactMenuOpen && (
            <nav
              aria-label="Sommaire complet des 7 sections"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 border-t border-slate-200 dark:border-slate-800 pt-3"
            >
              {TABS.map((t) => {
                const isCurrent = t.id === activeTab;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectTab(t.id)}
                    className={`min-h-[48px] rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                      isCurrent
                        ? 'border-blue-600 dark:border-sky-400 bg-blue-50 dark:bg-sky-950/60 font-bold text-blue-900 dark:text-sky-100'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
                    }`}
                  >
                    <span className="font-mono text-xs text-blue-700 dark:text-sky-400 mr-2">
                      0{t.stepNumber}.
                    </span>
                    {t.fullTitle}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Barre d'onglets horizontale défilable */}
          <nav
            aria-label="Navigation par onglets"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-slate-200 dark:border-slate-800 pt-3"
          >
            {TABS.map((tab) => {
              const isCurrent = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectTab(tab.id)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`min-h-[48px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    isCurrent
                      ? 'bg-blue-700 dark:bg-sky-400 text-white dark:text-slate-950'
                      : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="font-mono text-xs opacity-80 mr-1.5">{tab.stepNumber}.</span>
                  {tab.shortLabel}
                </button>
              );
            })}
          </nav>
        </div>

        {/* CONTENU DE L'ONGLET ACTIF */}
        <main id="vcg-main-reader" className="min-w-0">
          {activeTab === 'overview' && (
            <Tab1Overview mode={readingMode} onSelectTab={handleSelectTab} />
          )}
          {activeTab === 'cassini' && <Tab2Cassini mode={readingMode} />}
          {activeTab === 'sparc' && <Tab3Sparc mode={readingMode} />}
          {activeTab === 'retractions' && <Tab4Retractions mode={readingMode} />}
          {activeTab === 'amendment' && <Tab5AmendmentB mode={readingMode} />}
          {activeTab === 'pathways' && <Tab6Pathways mode={readingMode} />}
          {activeTab === 'bayesian' && <Tab7BayesianGlossary mode={readingMode} />}
        </main>

        {/* Navigation séquentielle Étape précédente / Étape suivante */}
        <nav
          aria-label="Navigation séquentielle de l'enquête"
          className="no-print flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800 pt-5"
        >
          {prevTab ? (
            <button
              type="button"
              onClick={() => handleSelectTab(prevTab.id)}
              className="min-h-[52px] inline-flex items-center justify-center sm:justify-start gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111b2e] px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500 dark:hover:border-sky-400"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Étape précédente : {prevTab.stepNumber}. {prevTab.shortLabel}
              </span>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextTab ? (
            <button
              type="button"
              onClick={() => handleSelectTab(nextTab.id)}
              className="min-h-[52px] inline-flex items-center justify-center sm:justify-end gap-2 rounded-xl bg-blue-700 dark:bg-sky-400 px-5 py-2.5 text-sm font-bold text-white dark:text-slate-950 hover:bg-blue-800 dark:hover:bg-sky-300"
            >
              <span>
                Étape suivante : {nextTab.stepNumber}. {nextTab.shortLabel}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleSelectTab('overview')}
              className="min-h-[52px] inline-flex items-center justify-center gap-2 rounded-xl border border-blue-600 dark:border-sky-400 bg-blue-50 dark:bg-sky-950/60 px-5 py-2.5 text-sm font-bold text-blue-900 dark:text-sky-100 hover:bg-blue-100 dark:hover:bg-sky-900/60"
            >
              <span>Revenir à l&apos;étape 1 : Vue d&apos;ensemble</span>
            </button>
          )}
        </nav>
      </div>

      {/* PIED DE PAGE SOBRE (STRICTEMENT LES 3 ÉLÉMENTS DEMANDÉS) */}
      <footer className="mt-8 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] px-4 py-5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href="https://github.com/azertylm/vcg-theory"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-blue-700 dark:text-sky-400 hover:underline"
            >
              <span>Dépôt GitHub (vcg-theory)</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <a
              href="https://vcg-vide-coh-rence-gravitationnelle.ai.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-blue-700 dark:text-sky-400 hover:underline"
            >
              <span>Première application compagnon VCG</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <p className="text-slate-500 dark:text-slate-400">
            Travail exploratoire indépendant, non relu par les pairs.
          </p>
        </div>
      </footer>
    </div>
  );
}
