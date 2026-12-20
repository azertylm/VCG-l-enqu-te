import React, { useEffect, useRef, useState } from 'react';
import {
  BarChart2,
  Crown,
  Heart,
  LayoutGrid,
  Moon,
  MoreHorizontal,
  Star,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

interface AlphabetteHeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  bigMode: boolean;
  onToggleBigMode: () => void;
  onEnableSimpleMode: () => void;
  onGoHome: () => void;
}

interface SuiteApp {
  id: string;
  name: string;
  desc: string;
  url: string;
  isNew?: boolean;
}

const SUITE_APPS: SuiteApp[] = [
  {
    id: 'vcg-enquete',
    name: "VCG — L'Enquête en Clair",
    desc: 'Journal des preuves V37 à V45, Cassini Q2 et benchmark SPARC.',
    url: '#top',
    isNew: true,
  },
  {
    id: 'vcg-compagnon',
    name: 'VCG — Vide & Cohérence',
    desc: 'Première application compagnon de simulation et exploration VCG.',
    url: 'https://vcg-vide-coh-rence-gravitationnelle.ai.studio/',
    isNew: true,
  },
  {
    id: 'info-perso',
    name: 'Info Perso',
    desc: 'Fiche personnelle de secours, contacts utiles et repères quotidiens.',
    url: 'https://alphabette.fr',
  },
  {
    id: 'clarte-sante',
    name: 'Repères Santé',
    desc: 'Suivi clair de ses rendez-vous et mémos médicaux locaux.',
    url: 'https://alphabette.fr',
  },
  {
    id: 'labo-eu',
    name: 'Laboratoire alphabette.eu',
    desc: 'Prototypes ouverts, outils pédagogiques et dossiers de recherche.',
    url: 'https://alphabette.eu',
    isNew: true,
  },
];

type ActiveModal =
  | null
  | 'apps'
  | 'new'
  | 'subscription'
  | 'donate'
  | 'install'
  | 'feedback'
  | 'language';

export const AlphabetteHeader: React.FC<AlphabetteHeaderProps> = ({
  darkMode,
  onToggleDarkMode,
  bigMode,
  onToggleBigMode,
  onEnableSimpleMode,
  onGoHome,
}) => {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [simpleNotice, setSimpleNotice] = useState<string | null>(null);
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [language, setLanguage] = useState<'FR' | 'EN'>('FR');

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('alphabette_favorites');
      return saved ? JSON.parse(saved) : ['vcg-enquete'];
    } catch {
      return ['vcg-enquete'];
    }
  });

  const [pinned, setPinned] = useState<boolean>(() => {
    try {
      return localStorage.getItem('alphabette_pinned_vcg_enquete') === 'true';
    } catch {
      return false;
    }
  });

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem('alphabette_favorites', JSON.stringify(favorites));
    } catch {
      // ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem('alphabette_pinned_vcg_enquete', String(pinned));
    } catch {
      // ignore
    }
  }, [pinned]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setActiveModal(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSimpleNotice('La synthèse vocale n’est pas disponible sur ce navigateur.');
      setTimeout(() => setSimpleNotice(null), 3500);
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const mainEl = document.getElementById('vcg-main-reader');
    const text = (mainEl?.innerText || document.body.innerText || '').trim().slice(0, 4500);
    if (!text) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    utterance.rate = 0.98;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleSimpleModeClick = () => {
    setMenuOpen(false);
    onEnableSimpleMode();
    setSimpleNotice('Mode simple activé : lecture agrandie et interface apaisée.');
    setTimeout(() => setSimpleNotice(null), 3500);
  };

  const handlePrint = () => {
    setMenuOpen(false);
    window.print();
  };

  const newApps = SUITE_APPS.filter((a) => a.isNew);

  return (
    <>
      <header className="no-print sticky top-0 z-40 w-full select-none">
        {/* 1. BARRE SUPÉRIEURE (Top Bar Écosystème) — Dimensions 100 % en px fixes */}
        <div className="flex h-[46px] sm:h-[50px] w-full flex-nowrap items-center justify-between gap-[6px] bg-[#182334] dark:bg-[#0b1220] px-[10px] sm:px-[16px] text-white">
          {/* Bloc gauche */}
          <div className="flex min-w-0 items-center gap-[6px] sm:gap-[10px]">
            {/* 1. Logo + Nom alphabette */}
            <a
              href="https://alphabette.fr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="alphabette.fr — Accueil de l'écosystème"
              className="flex shrink-0 items-center gap-[6px] rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              <span className="flex h-[26px] w-[26px] sm:h-[28px] sm:w-[28px] shrink-0 items-center justify-center rounded-full bg-[#3355d1] text-[15px] sm:text-[16px] font-bold leading-none text-white">
                a
              </span>
              <span className="whitespace-nowrap text-[15px] sm:text-[17px] font-bold tracking-tight text-white">
                alphabette
              </span>
            </a>

            {/* 2. Bouton .eu */}
            <a
              href="https://alphabette.eu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Laboratoire alphabette.eu"
              className="flex h-[34px] w-[34px] sm:h-[36px] sm:w-[36px] shrink-0 items-center justify-center rounded-full bg-white/10 text-[12px] sm:text-[13px] font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              .eu
            </a>

            {/* 3. Bouton Toutes les applis */}
            <button
              type="button"
              onClick={() => setActiveModal('apps')}
              aria-label="Toutes les applis de la suite Alphabette"
              className="flex h-[34px] w-[34px] sm:h-[36px] sm:w-auto sm:px-[10px] shrink-0 items-center justify-center gap-[6px] rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              <LayoutGrid className="h-[17px] w-[17px] shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline whitespace-nowrap text-[12.5px] font-medium">
                Toutes les applis
              </span>
            </button>

            {/* 4. Bouton NEW */}
            <button
              type="button"
              onClick={() => setActiveModal('new')}
              aria-label="Nouveautés de la suite Alphabette"
              className="flex h-[34px] w-[34px] sm:h-[36px] sm:w-[36px] shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              <span className="rounded-[4px] bg-gradient-to-b from-sky-200 to-sky-400 px-[4px] py-[1px] text-[9px] font-extrabold uppercase leading-tight tracking-tight text-[#0f172a]">
                NEW
              </span>
            </button>
          </div>

          {/* Bloc droite : 5. Abonnement */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setActiveModal('subscription')}
              aria-label="Informations sur l'abonnement Alphabette"
              className="flex h-[34px] sm:h-[36px] items-center gap-[5px] whitespace-nowrap rounded-full border-[1.5px] border-[#f59e0b] bg-white/10 px-[10px] sm:px-[14px] text-[12.5px] sm:text-[13.5px] font-bold text-[#fbbf24] transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <Crown className="h-[14px] w-[14px] shrink-0 text-[#f59e0b]" aria-hidden="true" />
              <span>Abonnement</span>
            </button>
          </div>
        </div>

        {/* 2. BARRE INFÉRIEURE (Barre d'Application & Accessibilité) — Dimensions 100 % en px fixes */}
        <div className="flex h-[54px] sm:h-[58px] w-full flex-nowrap items-center justify-between gap-[6px] border-b border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#0f172a] px-[10px] sm:px-[16px]">
          {/* Bloc gauche : Titre + sous-titre */}
          <div className="min-w-0 flex-1">
            <button
              type="button"
              onClick={onGoHome}
              className="block max-w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              aria-label="Retour à la vue d'ensemble VCG — L'Enquête en Clair"
            >
              <div className="flex items-center gap-[5px] min-w-0">
                <span className="truncate text-[14.5px] sm:text-[20px] font-bold leading-tight tracking-tight text-[#3f51b5] dark:text-white">
                  VCG — L&apos;Enquête
                </span>
                {pinned && (
                  <Star
                    className="h-[13px] w-[13px] shrink-0 fill-amber-400 text-amber-500"
                    aria-label="Application épinglée"
                  />
                )}
              </div>
              <div className="truncate text-[9px] sm:text-[10.5px] font-medium uppercase leading-tight tracking-[0.04em] text-[#64748b] dark:text-slate-400">
                PREUVES V37–V45 EN CLAIR
              </div>
            </button>
          </div>

          {/* Bloc droite : exactement 5 boutons d'action */}
          <div className="flex shrink-0 items-center gap-[4px] sm:gap-[7px]">
            {/* 1. Bouton Don */}
            <button
              type="button"
              onClick={() => setActiveModal('donate')}
              aria-label="Soutenir le projet par un don"
              className="flex h-[34px] w-[34px] sm:h-[38px] sm:w-[38px] shrink-0 items-center justify-center rounded-[10px] sm:rounded-[11px] bg-[#db2777] text-white transition-colors hover:bg-[#be185d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500"
            >
              <Heart className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px] fill-white text-white" aria-hidden="true" />
            </button>

            {/* 2. Bouton BIG */}
            <button
              type="button"
              onClick={onToggleBigMode}
              aria-pressed={bigMode}
              aria-label={bigMode ? 'Désactiver le mode grand texte BIG' : 'Activer le mode grand texte BIG'}
              className={`flex h-[34px] sm:h-[38px] shrink-0 items-center justify-center gap-[4px] rounded-[10px] sm:rounded-[11px] px-[8px] sm:px-[11px] text-[12px] sm:text-[14px] font-bold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${
                bigMode
                  ? 'bg-[#312e81] ring-2 ring-indigo-300 dark:ring-indigo-400'
                  : 'bg-[#4338ca] hover:bg-[#3730a3]'
              }`}
            >
              <span>BIG</span>
              <BarChart2 className="h-[14px] w-[14px] sm:h-[15px] sm:w-[15px]" aria-hidden="true" />
            </button>

            {/* 3. Bouton Mode Nuit / Jour */}
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Passer en mode jour' : 'Passer en mode nuit'}
              className="flex h-[34px] w-[34px] sm:h-[38px] sm:w-[38px] shrink-0 items-center justify-center rounded-full border border-[#e2e8f0] dark:border-[#334155] bg-[#f1f5f9] dark:bg-[#1e293b] transition-colors hover:bg-slate-200 dark:hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {darkMode ? (
                <Sun className="h-[17px] w-[17px] text-[#fbbf24]" aria-hidden="true" />
              ) : (
                <Moon className="h-[17px] w-[17px] text-[#334155]" aria-hidden="true" />
              )}
            </button>

            {/* 4. Bouton Lecture à haute voix */}
            <button
              type="button"
              onClick={handleToggleSpeech}
              aria-pressed={speaking}
              aria-label={speaking ? 'Arrêter la lecture à haute voix' : 'Lire la page à haute voix'}
              className={`flex h-[34px] w-[34px] sm:h-[38px] sm:w-[38px] shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                speaking
                  ? 'border-[#047857] bg-[#047857] text-white'
                  : 'border-[#e2e8f0] dark:border-[#334155] bg-[#f1f5f9] dark:bg-[#1e293b] text-[#334155] dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {speaking ? (
                <VolumeX className="h-[17px] w-[17px]" aria-hidden="true" />
              ) : (
                <Volume2 className="h-[17px] w-[17px]" aria-hidden="true" />
              )}
            </button>

            {/* 5. Bouton Plus d'options (...) */}
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                aria-label="Plus d'options"
                className="flex h-[34px] w-[34px] sm:h-[38px] sm:w-[38px] shrink-0 items-center justify-center rounded-full border border-[#e2e8f0] dark:border-[#334155] bg-[#f1f5f9] dark:bg-[#1e293b] text-[#334155] dark:text-slate-200 transition-colors hover:bg-slate-200 dark:hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <MoreHorizontal className="h-[17px] w-[17px]" aria-hidden="true" />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  aria-label="Menu d'options"
                  className="absolute right-0 mt-[8px] w-[260px] rounded-[12px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111b2e] py-[6px] shadow-xl z-50"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setPinned((p) => !p);
                      setMenuOpen(false);
                    }}
                    className="flex w-full items-center justify-between px-[14px] py-[10px] text-left text-[14px] text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <span>⭐ Épingler cette appli</span>
                    {pinned && (
                      <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                        Épinglée
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setActiveModal('subscription');
                    }}
                    className="flex w-full items-center px-[14px] py-[10px] text-left text-[14px] text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <span>👤 Mon inscription</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleSimpleModeClick}
                    className="flex w-full items-center px-[14px] py-[10px] text-left text-[14px] text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <span>🧘 Mode simple</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setActiveModal('install');
                    }}
                    className="flex w-full items-center px-[14px] py-[10px] text-left text-[14px] text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <span>📱 Installer sur mon téléphone</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setFeedbackSent(false);
                      setActiveModal('feedback');
                    }}
                    className="flex w-full items-center px-[14px] py-[10px] text-left text-[14px] text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <span>💬 Donner mon avis</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={handlePrint}
                    className="flex w-full items-center px-[14px] py-[10px] text-left text-[14px] text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <span>🖨️ Imprimer</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setActiveModal('language');
                    }}
                    className="flex w-full items-center justify-between px-[14px] py-[10px] text-left text-[14px] text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <span>🌐 Langue</span>
                    <span className="font-mono text-[12px] font-semibold text-blue-700 dark:text-sky-400">
                      {language}
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Notification douce (Mode simple ou TTS) */}
        {simpleNotice && (
          <div
            role="status"
            className="border-b border-blue-200 dark:border-sky-800 bg-blue-50 dark:bg-sky-950/90 px-[14px] py-[8px] text-[13px] font-medium text-blue-900 dark:text-sky-100 text-center"
          >
            {simpleNotice}
          </div>
        )}
      </header>

      {/* MODALES AUTONOMES DE LA DOUBLE BARRE */}
      {activeModal && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px]"
          onClick={() => setActiveModal(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="alphabette-modal-title"
            className="w-full max-w-[480px] rounded-[14px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111b2e] p-5 text-slate-900 dark:text-slate-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <h2 id="alphabette-modal-title" className="text-[18px] font-bold">
                {activeModal === 'apps' && 'Toutes les applis Alphabette'}
                {activeModal === 'new' && 'Nouveautés Alphabette'}
                {activeModal === 'subscription' && 'Abonnement Alphabette'}
                {activeModal === 'donate' && 'Soutenir le projet'}
                {activeModal === 'install' && 'Installer sur mon téléphone'}
                {activeModal === 'feedback' && 'Donner mon avis'}
                {activeModal === 'language' && 'Langue de lecture'}
              </h2>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Fermer la fenêtre"
                className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                <X className="h-[18px] w-[18px]" />
              </button>
            </div>

            {/* Modale Toutes les applis */}
            {activeModal === 'apps' && (
              <div className="space-y-2.5">
                {SUITE_APPS.map((app) => {
                  const isFav = favorites.includes(app.id);
                  return (
                    <div
                      key={app.id}
                      className="flex items-center justify-between gap-3 rounded-[10px] border border-slate-200 dark:border-slate-800 p-3"
                    >
                      <div className="min-w-0">
                        <a
                          href={app.url}
                          target={app.url.startsWith('http') ? '_blank' : undefined}
                          rel={app.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                          onClick={app.url === '#top' ? () => setActiveModal(null) : undefined}
                          className="block font-semibold text-[15px] text-blue-700 dark:text-sky-400 hover:underline"
                        >
                          {app.name}
                        </a>
                        <p className="text-[13px] text-slate-600 dark:text-slate-400">{app.desc}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(app.id)}
                        aria-label={isFav ? `Retirer ${app.name} des favoris` : `Ajouter ${app.name} aux favoris`}
                        className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-[18px] hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        {isFav ? '⭐' : '☆'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Modale Nouveautés */}
            {activeModal === 'new' && (
              <div className="space-y-2.5">
                {newApps.map((app) => {
                  const isFav = favorites.includes(app.id);
                  return (
                    <div
                      key={app.id}
                      className="flex items-center justify-between gap-3 rounded-[10px] border border-slate-200 dark:border-slate-800 p-3"
                    >
                      <div className="min-w-0">
                        <a
                          href={app.url}
                          target={app.url.startsWith('http') ? '_blank' : undefined}
                          rel={app.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                          onClick={app.url === '#top' ? () => setActiveModal(null) : undefined}
                          className="block font-semibold text-[15px] text-blue-700 dark:text-sky-400 hover:underline"
                        >
                          {app.name}
                        </a>
                        <p className="text-[13px] text-slate-600 dark:text-slate-400">{app.desc}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(app.id)}
                        aria-label={isFav ? `Retirer ${app.name} des favoris` : `Ajouter ${app.name} aux favoris`}
                        className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-[18px] hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        {isFav ? '⭐' : '☆'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Modale Abonnement */}
            {activeModal === 'subscription' && (
              <div className="space-y-3 text-[15px] leading-relaxed">
                <p className="rounded-[10px] border border-amber-300 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/30 p-3.5 text-slate-900 dark:text-amber-100">
                  <strong>Lancement de l&apos;abonnement payant le 7 mai :</strong>
                </p>
                <ul className="space-y-2 pl-4 list-disc text-slate-700 dark:text-slate-300">
                  <li>
                    <strong>15 € / an</strong> pour une application au choix.
                  </li>
                  <li>
                    <strong>40 € / an</strong> pour l&apos;ensemble de toutes les applications de la suite Alphabette.
                  </li>
                </ul>
                <p className="text-[13.5px] text-slate-600 dark:text-slate-400">
                  Sans publicité, sans revente de données et avec un compte unifié sur l&apos;écosystème{' '}
                  <a
                    href="https://alphabette.fr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 dark:text-sky-400 underline"
                  >
                    alphabette.fr
                  </a>
                  .
                </p>
              </div>
            )}

            {/* Modale Don */}
            {activeModal === 'donate' && (
              <div className="space-y-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                <p>
                  Cette application de vulgarisation scientifique est 100 % autonome, sans publicité ni traceur.
                </p>
                <p>
                  Vous pouvez soutenir l&apos;écosystème indépendant Alphabette et ses outils ouverts sur{' '}
                  <a
                    href="https://alphabette.fr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue-700 dark:text-sky-400 underline"
                  >
                    alphabette.fr
                  </a>
                  .
                </p>
              </div>
            )}

            {/* Modale Installer */}
            {activeModal === 'install' && (
              <div className="space-y-3 text-[14.5px] leading-relaxed text-slate-700 dark:text-slate-300">
                <p>Pour ajouter cette application sur l&apos;écran d&apos;accueil de votre téléphone :</p>
                <div className="rounded-[10px] border border-slate-200 dark:border-slate-800 p-3 space-y-1.5">
                  <p className="font-semibold text-slate-900 dark:text-white">Android (Chrome)</p>
                  <p>Ouvrez le menu ⋮ en haut à droite, puis touchez « Ajouter à l&apos;écran d&apos;accueil » ou « Installer l&apos;application ».</p>
                </div>
                <div className="rounded-[10px] border border-slate-200 dark:border-slate-800 p-3 space-y-1.5">
                  <p className="font-semibold text-slate-900 dark:text-white">iPhone / iPad (Safari)</p>
                  <p>Touchez l&apos;icône Partager en bas de l&apos;écran, puis choisissez « Sur l&apos;écran d&apos;accueil ».</p>
                </div>
              </div>
            )}

            {/* Modale Avis */}
            {activeModal === 'feedback' && (
              <div className="space-y-3">
                {feedbackSent ? (
                  <p className="rounded-[10px] border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-3 text-[14.5px] text-emerald-900 dark:text-emerald-200">
                    Merci pour votre retour. Pour signaler une erreur numérique ou méthodologique sur les preuves V37–V45, vous pouvez aussi ouvrir une issue sur le dépôt public GitHub.
                  </p>
                ) : (
                  <>
                    <p className="text-[14px] text-slate-600 dark:text-slate-400">
                      Un point vous semble flou ou mérite une meilleure analogie ? Notez-le ici (stockage local uniquement, zéro envoi caché).
                    </p>
                    <textarea
                      rows={3}
                      value={feedbackText}
                      onChange={(e) => setFeedbackText(e.target.value)}
                      placeholder="Votre remarque pédagogique ou technique..."
                      className="w-full rounded-[10px] border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3 text-[14px] text-slate-900 dark:text-slate-100 focus:border-blue-600 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (feedbackText.trim()) {
                          try {
                            localStorage.setItem('vcg_local_feedback_note', feedbackText.trim());
                          } catch {
                            // ignore
                          }
                        }
                        setFeedbackSent(true);
                        setFeedbackText('');
                      }}
                      className="h-[44px] w-full rounded-[10px] bg-blue-700 dark:bg-sky-500 px-4 font-semibold text-white dark:text-slate-950 hover:bg-blue-800 dark:hover:bg-sky-400"
                    >
                      Enregistrer mon retour localement
                    </button>
                  </>
                )}
              </div>
            )}

            {/* Modale Langue */}
            {activeModal === 'language' && (
              <div className="space-y-3 text-[14.5px]">
                <p className="text-slate-600 dark:text-slate-400">
                  L&apos;édition actuelle du Journal des Preuves V37–V45 est rédigée en français pour une vulgarisation fidèle aux notes originales.
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setLanguage('FR')}
                    className={`flex-1 h-[44px] rounded-[10px] border font-semibold ${
                      language === 'FR'
                        ? 'border-blue-600 bg-blue-50 dark:bg-sky-950 text-blue-800 dark:text-sky-200'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    Français (FR) — Actif
                  </button>
                </div>
              </div>
            )}

            <div className="mt-5 flex justify-end border-t border-slate-200 dark:border-slate-800 pt-3">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="h-[42px] rounded-[10px] bg-slate-900 dark:bg-slate-100 px-5 text-[14px] font-semibold text-white dark:text-slate-900 hover:opacity-90"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
