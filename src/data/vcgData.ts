export type ReadingMode = 'public' | 'tech';

export type TabId =
  | 'overview'
  | 'cassini'
  | 'sparc'
  | 'retractions'
  | 'amendment'
  | 'pathways'
  | 'bayesian';

export interface TabDefinition {
  id: TabId;
  shortLabel: string;
  fullTitle: string;
  stepNumber: number;
}

export const TABS: TabDefinition[] = [
  {
    id: 'overview',
    shortLabel: "Vue d'ensemble",
    fullTitle: "Vue d'ensemble & La Grille des 3 Niveaux",
    stepNumber: 1,
  },
  {
    id: 'cassini',
    shortLabel: 'Cassini V45',
    fullTitle: "Le Mur de Cassini & l'Étau des 8 800 UA (Note V45)",
    stepNumber: 2,
  },
  {
    id: 'sparc',
    shortLabel: 'Match SPARC V44',
    fullTitle: 'Le Match SPARC : Halos vs MOND sous Bruit Corrélé (Note V44)',
    stepNumber: 3,
  },
  {
    id: 'retractions',
    shortLabel: 'Retraits V37–V45',
    fullTitle: "Le Musée des Retraits & de l'Autocorrection (V37 → V45)",
    stepNumber: 4,
  },
  {
    id: 'amendment',
    shortLabel: 'Amendement B',
    fullTitle: 'Le Protocole en Aveugle hors-SPARC (Amendement B)',
    stepNumber: 5,
  },
  {
    id: 'pathways',
    shortLabel: 'Voies & Cosmos',
    fullTitle: 'Les 3 Voies Théoriques, URC & Paysage Cosmologique 2026–2027',
    stepNumber: 6,
  },
  {
    id: 'bayesian',
    shortLabel: 'Bayésien & Glossaire',
    fullTitle: 'Comparateur Bayésien & Glossaire Express',
    stepNumber: 7,
  },
];

/* ============================================================================
   ONGLET 1 — GRILLE DES 3 NIVEAUX (DAVID C. FLYNN)
============================================================================ */
export interface FlynnLevel {
  level: number;
  title: string;
  questionPublic: string;
  questionTech: string;
  statusLabel: string;
  statusTone: 'neutral' | 'warn' | 'danger';
  answerPublic: string;
  answerTech: string;
  whyDistinct: string;
}

export const FLYNN_LEVELS: FlynnLevel[] = [
  {
    level: 1,
    title: 'Niveau 1 — Ajustement rétrospectif',
    questionPublic:
      'La formule reproduit-elle bien les courbes de rotation des galaxies SPARC déjà connues ?',
    questionTech:
      'Performance bayésienne intra-SPARC (Δ(-2 ln Z) sur 62 galaxies de référence sous bruit radial corrélé k = 2 R_d, priors M/L disque/bulbe séparés).',
    statusLabel: 'Égalité ou retard selon les halos (Note V44)',
    statusTone: 'neutral',
    answerPublic:
      "Avec un modèle statistique réaliste (bruit corrélé), μ2D fait jeu égal avec NFW, coreNFW, core-Einasto et SIDM. Seul le profil DC14 (rétroaction MaGICC) garde un avantage global, largement porté par 5 galaxies extrêmes.",
    answerTech:
      'Note V44 (62 gal., k = 2 R_d) : DC14 = -318,7 [-592 ; -72] ; SIDM = -186,1 [-471 ; +64] ; core-Einasto = -123,5 [-396 ; +98] ; coreNFW = -22,2 [-305 ; +194] ; NFW = +11,0 [-232 ; +277]. Sans les 5 extrêmes (57 gal.), DC14 recoupe 0 : -107,2 [-251 ; +64].',
    whyDistinct:
      'Bien reproduire un jeu de données déjà observé peut venir de la souplesse mathématique de la courbe et ne garantit pas qu’elle prédira de nouvelles galaxies.',
  },
  {
    level: 2,
    title: 'Niveau 2 — Prédiction à paramètres gelés hors SPARC',
    questionPublic:
      'Avec ses réglages verrouillés à l’avance, la formule prédit-elle correctement des galaxies totalement indépendantes hors SPARC ?',
    questionTech:
      'Test hors échantillon en aveugle pré-enregistré sur GitHub (sans horodatage externe ni DOI) : Protocole V41 (a0 = 0,77 × 10⁻¹⁰ m/s², M1 : Υ_disk = 0,50, Υ_bul = 0,70) + Amendement B (verrou 2 commits).',
    statusLabel: 'NON CONCLUANT (Protocole V41 / Amendement B)',
    statusTone: 'warn',
    answerPublic:
      "Les critères d'évaluation n'ont pas été relâchés : tant que des tables natives complètes hors SPARC ne sont pas reçues et passées en un seul tir, le verdict reste officiellement NON CONCLUANT.",
    answerTech:
      "Amendement B (docs/REGISTRE_AMENDEMENT_B.md) : exigences strictes (tables natives V_gas, V_disk, V_bulge, ≥ 5 galaxies, IC95 ne coupant pas 0, robustesse sans galaxie #1 et sans filtre ω). En attente des tables natives Di Teodoro et al. (2023) et MIGHTEE-HI / 3,6 µm (Ponomareva).",
    whyDistinct:
      'Seule une prédiction gelée avant de voir les données évite le sur-ajustement inconscient et la sélection biaisée des exemples favorables.',
  },
  {
    level: 3,
    title: 'Niveau 3 — Mécanisme physique fondamental',
    questionPublic:
      'Même si une formule décrit bien les galaxies, valide-t-elle pour autant le mécanisme physique imaginé au départ ?',
    questionTech:
      'Cohérence microphysique, limite PPN solaire, effet de champ externe QUMOND (quadrupôle Cassini Q2) et perturbations linéaires CMB.',
    statusLabel: 'NON — φ = 1 réfuté (V38.4) · QUMOND universel EXCLU (V45)',
    statusTone: 'danger',
    answerPublic:
      "Non. Une bonne formule empirique ne dit pas quelle physique se cache dessous. Le mécanisme de bascule φ = 1 a échoué sur 100 % des galaxies testées (V38.4), et la version QUMOND universelle non filtrée est exclue à 19,3 σ par la sonde Cassini (V45).",
    answerTech:
      'V38.4 : mécanisme φ = 1 ~5× trop faible (0 / 145 galaxies SPARC basculent) → μ2D reclassée comme loi empirique. V45 (commits 49ee429 / b3af346, merge 48e8e74) : Q2(μ2D, g_ext = 2,32) = 3,64 × 10⁻²⁶ s⁻² → 19,3 σ vs Park (2026) et 11,1 σ vs Hees et al. (2014).',
    whyDistinct:
      'Des physiques radicalement différentes (gravité modifiée écrantée, superfluide sombre, matière noire auto-interactive) peuvent produire des courbes galactiques presque indiscernables.',
  },
];

/* ============================================================================
   ONGLET 2 — CASSINI V45 & ÉTAU DES 8 800 UA
============================================================================ */
export type GExtKey = 'low' | 'nominal' | 'high';
export type CassiniBoundKey = 'park2026' | 'hees2014';
export type LawKey = 'mu2d' | 'rar' | 'mu1' | 'mu2';

export interface GExtConfig {
  key: GExtKey;
  label: string;
  shortLabel: string;
  value: number; // in 10^-10 m/s^2
  mu2dQ2: number; // in 10^-26 s^-2
  sigmaPark: number;
  sigmaHees: number;
  rarQ2: number; // nominal = 3.39, scaled proportionally for low/high display note
}

export const G_EXT_OPTIONS: Record<GExtKey, GExtConfig> = {
  low: {
    key: 'low',
    label: '-25 % (1,74 × 10⁻¹⁰ m/s²)',
    shortLabel: '-25 % (1,74)',
    value: 1.74,
    mu2dQ2: 2.63,
    sigmaPark: 13.7,
    sigmaHees: 7.8,
    rarQ2: 2.54,
  },
  nominal: {
    key: 'nominal',
    label: 'Gaia nominal (2,32 × 10⁻¹⁰ m/s²)',
    shortLabel: 'Gaia nominal (2,32)',
    value: 2.32,
    mu2dQ2: 3.64,
    sigmaPark: 19.3,
    sigmaHees: 11.1,
    rarQ2: 3.39,
  },
  high: {
    key: 'high',
    label: '+25 % (2,90 × 10⁻¹⁰ m/s²)',
    shortLabel: '+25 % (2,90)',
    value: 2.9,
    mu2dQ2: 4.54,
    sigmaPark: 24.3,
    sigmaHees: 14.1,
    rarQ2: 4.24,
  },
};

export interface CassiniBoundConfig {
  key: CassiniBoundKey;
  label: string;
  shortLabel: string;
  mean: number; // in 10^-27 s^-2
  err: number; // in 10^-27 s^-2
  citation: string;
}

export const CASSINI_BOUNDS: Record<CassiniBoundKey, CassiniBoundConfig> = {
  park2026: {
    key: 'park2026',
    label: 'Park (2026) : (1,6 ± 1,8) × 10⁻²⁷ s⁻²',
    shortLabel: 'Park (2026)',
    mean: 1.6,
    err: 1.8,
    citation: 'Park et al. (2026) — radio-science Cassini (borne principale V45)',
  },
  hees2014: {
    key: 'hees2014',
    label: 'Hees et al. (2014) : (3 ± 3) × 10⁻²⁷ s⁻²',
    shortLabel: 'Hees et al. (2014)',
    mean: 3.0,
    err: 3.0,
    citation: 'Hees et al. (2014), Phys. Rev. D 89 — analyse historique Cassini',
  },
};

export interface LawConfig {
  key: LawKey;
  name: string;
  shortName: string;
  formulaStrong: string;
  asymptoticDesc: string;
  colorLight: string;
  colorDark: string;
  saturnStatus: string;
  q2Note: string;
}

export const LAW_OPTIONS: Record<LawKey, LawConfig> = {
  mu2d: {
    key: 'mu2d',
    name: 'μ2D (VCG, a0 = 0,77 gelé)',
    shortName: 'μ2D (VCG)',
    formulaStrong: '1 - μ2D(x) = (1 + √(2x)) · exp(-√(2x))',
    asymptoticDesc: 'Décroissance exponentielle ultra-rapide en champ fort',
    colorLight: '#1d4ed8',
    colorDark: '#38bdf8',
    saturnStatus: 'ν - 1 ≈ 0 en double précision (protégé localement à 9,54 UA)',
    q2Note: 'Q2 = 3,64 × 10⁻²⁶ s⁻² à g_ext nominal → EXCLU à 19,3 σ (Park 2026) / 11,1 σ (Hees 2014).',
  },
  rar: {
    key: 'rar',
    name: 'RAR / McGaugh (standard)',
    shortName: 'RAR / McGaugh',
    formulaStrong: '1 - μ_RAR(x) ≈ exp(-√x)',
    asymptoticDesc: 'Décroissance exponentielle en √x (référence MOND moderne)',
    colorLight: '#0f766e',
    colorDark: '#2dd4bf',
    saturnStatus: 'Compatible localement avec les orbites planétaires',
    q2Note:
      "Q2 = 3,39 × 10⁻²⁶ s⁻² au nominal Gaia : l'exclusion V45 frappe tout QUMOND universel non écranté, pas seulement μ2D.",
  },
  mu1: {
    key: 'mu1',
    name: 'μ1 (simple : x / (1 + x))',
    shortName: 'μ1 (simple)',
    formulaStrong: '1 - μ1(x) ~ 1 / x',
    asymptoticDesc: 'Queue lente en loi de puissance 1/x (déjà exclue à Saturne seul)',
    colorLight: '#b45309',
    colorDark: '#fbbf24',
    saturnStatus: 'Déviation radiale trop forte dès l’orbite de Saturne',
    q2Note: 'Déjà exclue localement par les éphémérides planétaires sans même invoquer Q2.',
  },
  mu2: {
    key: 'mu2',
    name: 'μ2 (standard : x / √(1 + x²))',
    shortName: 'μ2 (standard)',
    formulaStrong: '1 - μ2(x) ~ 1 / (2x²)',
    asymptoticDesc: 'Queue en 1/(2x²), bien moins rapide que l’exponentielle de μ2D',
    colorLight: '#7c3aed',
    colorDark: '#c084fc',
    saturnStatus: 'Forte contrainte locale et quadrupolaire en QUMOND',
    q2Note: 'Soumise au même mur quadrupolaire Q2 vers ~8 800 UA en QUMOND non filtré.',
  },
};

export interface RadialLandmark {
  id: string;
  label: string;
  distanceAU: number;
  distanceText: string;
  regime: string;
  publicDesc: string;
  techDesc: string;
}

export const RADIAL_LANDMARKS: RadialLandmark[] = [
  {
    id: 'earth',
    label: 'Terre',
    distanceAU: 1,
    distanceText: '1 UA',
    regime: 'Champ très fort (x ≫ 1)',
    publicDesc:
      "À l'orbite de la Terre, la gravité du Soleil écrase totalement l'échelle MOND. La loi μ2D y est indiscernable de Newton.",
    techDesc: 'g_N(1 UA) ≈ 5,93 × 10⁻³ m/s² → x = g_N/a0 ≈ 7,7 × 10⁷. Queue 1 - μ2D(x) ≈ 0 en IEEE 754 float64.',
  },
  {
    id: 'saturn',
    label: 'Saturne / Cassini',
    distanceAU: 9.54,
    distanceText: '9,54 UA',
    regime: 'Zone protégée localement, mais sonde de Q2',
    publicDesc:
      "La sonde Cassini a mesuré l'orbite de Saturne avec une précision extrême. Localement, μ2D passe sans aucune déviation radiale. Mais Cassini détecte aussi la force de marée Q2 qui provient de 8 800 UA !",
    techDesc:
      'À 9,54 UA : ν - 1 ≈ 0 en double précision (éphémérides locales OK). En revanche, le potentiel fantôme QUMOND créé à r_M ~ 8 800 UA induit à l’intérieur un quadrupôle δΦ = -(1/2) Q2 r² P2(cos θ) contraint à (1,6 ± 1,8) × 10⁻²⁷ s⁻² (Park 2026).',
  },
  {
    id: 'mond_zone',
    label: 'Transition MOND',
    distanceAU: 8800,
    distanceText: '~8 800 UA',
    regime: 'Source du quadrupôle Q2 (g_N ~ a0)',
    publicDesc:
      "C'est ici que la gravité du Soleil devient aussi faible que le tiraillement global de la Voie lactée. La bulle gravitationnelle se déforme, créant un « champ fantôme » asymétrique qui résonne jusqu'à Saturne.",
    techDesc:
      'Rayon de transition r_M = √(G M_☉ / a0) ≈ 8 800 UA (pour a0 = 0,77 × 10⁻¹⁰ m/s²). Le champ externe galactique g_ext = 2,32 × 10⁻¹⁰ m/s² brise la symétrie sphérique de l’équation de Poisson QUMOND et génère Q2 = 3,64 × 10⁻²⁶ s⁻² (19,3 σ).',
  },
  {
    id: 'gaia_binaries',
    label: 'Binaires larges Gaia DR4',
    distanceAU: 10000,
    distanceText: '2 000 – 20 000 UA',
    regime: 'Fenêtre d’arbitrage 2026–2027',
    publicDesc:
      "Les paires d'étoiles très écartées observées par le satellite Gaia habitent exactement la même zone de distance ! Si l'on coupe l'effet MOND sous ~10 000 UA pour sauver Cassini, le signal attendu dans Gaia DR4 s'effondre.",
    techDesc:
      'Fenêtre s ∈ [2 000 ; 20 000] UA : recouvre directement r_M ≈ 8 800 UA. Un écrantage de portée ξ ≥ 10 kau pour échapper à Q2 (Cassini) éteint simultanément l’excès de vitesse relative prévu pour les binaires larges dans Gaia DR4.',
  },
];

export const CMB_MISSING_BRICKS = [
  {
    num: 1,
    title: 'Action covariante dérivant μ',
    publicDesc:
      "Écrire une équation relativiste complète (à la manière d'Einstein) d'où la loi μ2D découle naturellement, au lieu de la poser à la main.",
    techDesc: 'Action covariante S[g_μν, φ, …] reproduisant μ2D dans la limite quasi-statique sans ajustement ad hoc.',
  },
  {
    num: 2,
    title: 'Signe de σ sans fantôme cinétique',
    publicDesc:
      "Vérifier que la théorie ne produit pas d'instabilité explosive (énergie négative ou « fantôme » qui déstabiliserait le vide).",
    techDesc: 'Condition d’absence de fantôme cinétique (no-ghost) et de stabilité de gradient (c_s² > 0) pour le signe de σ.',
  },
  {
    num: 3,
    title: 'Limite PPN et vitesse des ondes gravitationnelles',
    publicDesc:
      "Garantir que la lumière et les planètes suivent Einstein dans le Système solaire, et que les ondes gravitationnelles voyagent exactement à la vitesse de la lumière.",
    techDesc: 'Paramètres PPN (γ, β, α1, α2) compatibles Cassini/LLR et vitesse tensorielle |c_T/c - 1| < 10⁻¹⁵ (GW170817).',
  },
  {
    num: 4,
    title: 'Perturbations linéaires pour solveurs CMB',
    publicDesc:
      "Traduire la théorie en équations capables de calculer le rayonnement fossile de l'Univers primordial dans les logiciels standards.",
    techDesc: 'Implémentation des équations de perturbations cosmologiques linéaires dans CLASS / hi_class / AeST pour calculer C_ℓ (notamment le 3e pic acoustique).',
  },
];

/* ============================================================================
   ONGLET 3 — MATCH SPARC V44 (BRUIT CORRÉLÉ)
============================================================================ */
export type SparcViewKey = 'white' | 'corr62' | 'no5_57' | 'clean53';

export interface SparcModelRow {
  model: string;
  subtitle: string;
  delta: number;
  ciLow: number;
  ciHigh: number;
  winsMu2d?: string;
  note?: string;
  crossesZero: boolean;
}

export interface SparcViewConfig {
  key: SparcViewKey;
  label: string;
  shortLabel: string;
  sampleSize: string;
  summaryPublic: string;
  summaryTech: string;
  rows: SparcModelRow[];
  extraRef?: string;
}

export const SPARC_VIEWS: Record<SparcViewKey, SparcViewConfig> = {
  white: {
    key: 'white',
    label: 'Vue 1 — Bruit blanc naïf (piège méthodologique)',
    shortLabel: '1. Bruit blanc (piège)',
    sampleSize: '62 galaxies · points supposés indépendants',
    summaryPublic:
      "Piège classique : si l'on suppose que chaque point mesuré le long d'une galaxie est indépendant du voisin, l'écart semble colossal (-1 033,6). En réalité, ce score est artificiellement gonflé d'un facteur 2 à 3.",
    summaryTech:
      'Échantillonnage emboîté dynesty sous matrice de covariance diagonale (bruit blanc). Ignorer la corrélation radiale sur-compte l’information d’un facteur 2 à 3.',
    rows: [
      {
        model: 'DC14 (bruit blanc)',
        subtitle: 'Di Cintio 2014 · dynesty naïf',
        delta: -1033.6,
        ciLow: -1575,
        ciHigh: -582,
        note: 'Gonflé d’un facteur 2 à 3 par indépendance supposée des points',
        crossesZero: false,
      },
    ],
  },
  corr62: {
    key: 'corr62',
    label: 'Vue 2 — Bruit corrélé k = 2 R_d (62 galaxies)',
    shortLabel: '2. Corrélé (62 gal.)',
    sampleSize: '62 galaxies SPARC · bulbe, a0 libre et EFE',
    summaryPublic:
      "Dès qu'on modélise honnêtement les erreurs corrélées entre points voisins, l'écart fond d'un facteur 3. Quatre familles de halos sur cinq (SIDM, core-Einasto, coreNFW, NFW) sont en égalité statistique avec μ2D (leur marge d'incertitude recoupe zéro). Seul DC14 reste entièrement sous zéro.",
    summaryTech:
      '62 galaxies SPARC de référence, bruit radial corrélé k = 2 R_d, priors M/L disque/bulbe séparés, a0 libre et EFE. Contrôles dynesty et échantillonnage d’importance (SIDM : 23 % tirages hors raccord gravothermique).',
    rows: [
      {
        model: 'DC14',
        subtitle: 'Di Cintio 2014 (rétroaction MaGICC)',
        delta: -318.7,
        ciLow: -592,
        ciHigh: -72,
        winsMu2d: '18 / 62 pour μ2D',
        note: 'Seul modèle entièrement sous 0 sur les 62 galaxies',
        crossesZero: false,
      },
      {
        model: 'SIDM',
        subtitle: 'Ren 2019 (3 cm²/g, éch. importance)',
        delta: -186.1,
        ciLow: -471,
        ciHigh: 64,
        winsMu2d: '26 / 62 pour μ2D',
        note: 'Recoupe 0 · 23 % tirages hors raccord gravothermique',
        crossesZero: true,
      },
      {
        model: 'core-Einasto',
        subtitle: 'FIRE-2, Lazar 2020',
        delta: -123.5,
        ciLow: -396,
        ciHigh: 98,
        winsMu2d: '25 / 62 pour μ2D',
        note: 'Recoupe 0 (non significatif à 95 %)',
        crossesZero: true,
      },
      {
        model: 'coreNFW',
        subtitle: 'Read 2016',
        delta: -22.2,
        ciLow: -305,
        ciHigh: 194,
        note: 'Égalité statistique',
        crossesZero: true,
      },
      {
        model: 'NFW',
        subtitle: 'Sans rétroaction baryonique',
        delta: 11.0,
        ciLow: -232,
        ciHigh: 277,
        note: 'Égalité statistique',
        crossesZero: true,
      },
    ],
    extraRef: 'Repères internes : McGaugh vs μ2D = -11,1 [-26 ; +1] (égalité) · DC14 vs McGaugh = -307,6 [-574 ; -67].',
  },
  no5_57: {
    key: 'no5_57',
    label: 'Vue 3 — Sans les 5 galaxies extrêmes (57 galaxies)',
    shortLabel: '3. Sans 5 extrêmes (57)',
    sampleSize: '57 galaxies · retrait des 5 extrêmes (-211,4 / -318,7)',
    summaryPublic:
      "En retirant seulement 5 galaxies extrêmes qui portaient les deux tiers de l'avantage de DC14 (-211,4 sur -318,7), TOUS les modèles — y compris DC14 — recoupent zéro ! Aucun vainqueur statistique net à 95 %.",
    summaryTech:
      'Retrait des 5 outliers (F571-8, D631-7, UGC 731, NGC 5371, NGC 5985) contribuant à -211,4 sur -318,7. Tous les intervalles de confiance à 95 % englobent 0.',
    rows: [
      {
        model: 'DC14',
        subtitle: 'Di Cintio 2014',
        delta: -107.2,
        ciLow: -251,
        ciHigh: 64,
        note: 'Recoupe 0 !',
        crossesZero: true,
      },
      {
        model: 'SIDM',
        subtitle: 'Ren 2019 (3 cm²/g)',
        delta: -9.4,
        ciLow: -186,
        ciHigh: 167,
        note: 'Égalité statistique',
        crossesZero: true,
      },
      {
        model: 'core-Einasto',
        subtitle: 'FIRE-2, Lazar 2020',
        delta: 41.4,
        ciLow: -87,
        ciHigh: 173,
        note: 'Recoupe 0',
        crossesZero: true,
      },
      {
        model: 'coreNFW',
        subtitle: 'Read 2016',
        delta: 96.5,
        ciLow: -18,
        ciHigh: 211,
        note: 'Recoupe 0',
        crossesZero: true,
      },
      {
        model: 'NFW',
        subtitle: 'Sans rétroaction',
        delta: 135.5,
        ciLow: -30,
        ciHigh: 366,
        note: 'Recoupe 0',
        crossesZero: true,
      },
    ],
  },
  clean53: {
    key: 'clean53',
    label: 'Vue 4 — 53 galaxies les plus propres (i < 80°, sans 5 extrêmes)',
    shortLabel: '4. 53 propres (i < 80°)',
    sampleSize: '53 galaxies · inclinaison i < 80° sans les 5 extrêmes',
    summaryPublic:
      "Sur les 53 galaxies les mieux inclinées (évitant les galaxies vues presque par la tranche), seul DC14 conserve un intervalle sous zéro (-151,7). Question ouverte du Tour 6 : vraie physique des cœurs galactiques MaGICC ou simple souplesse géométrique de sa pente externe ?",
    summaryTech:
      'Sous-échantillon i < 80° excluant les 5 outliers (N = 53). Seul DC14 reste sous 0 : -151,7 [-266 ; -33]. Question ouverte du Tour 6 : physique réelle des cœurs MaGICC vs degré de liberté géométrique de la pente externe γ_ext.',
    rows: [
      {
        model: 'DC14 (i < 80°)',
        subtitle: 'Seul profil sous zéro sur les 53 propres',
        delta: -151.7,
        ciLow: -266,
        ciHigh: -33,
        note: 'Question ouverte Tour 6 : cœurs MaGICC ou pente externe ?',
        crossesZero: false,
      },
    ],
  },
};

export interface ExtremeGalaxy {
  name: string;
  contribution: number;
  detailPublic: string;
  detailTech: string;
}

export const FIVE_EXTREME_GALAXIES: ExtremeGalaxy[] = [
  {
    name: 'F571-8',
    contribution: -81.0,
    detailPublic: 'Vue presque parfaitement par la tranche (inclinaison 85°), ce qui rend la mesure interne très délicate.',
    detailTech: 'Inclinaison extrême i = 85° (edge-on) : effets d’épaisseur de disque et de projection importants.',
  },
  {
    name: 'D631-7',
    contribution: -55.4,
    detailPublic: 'Galaxie naine riche en gaz où la forme du cœur central sépare fortement les profils.',
    detailTech: 'Naine irrégulière à cœur plat prononcé, forte contribution au contraste DC14 vs μ2D.',
  },
  {
    name: 'UGC 731',
    contribution: -46.1,
    detailPublic: 'Galaxie à faible brillance de surface sensible à la pente du potentiel interne.',
    detailTech: 'LSB riche en HI ; pente interne favorisant la flexibilité du profil à cœur DC14.',
  },
  {
    name: 'NGC 5371',
    contribution: -15.5,
    detailPublic: 'Présente une courbe de vitesse qui redescend dans les régions externes.',
    detailTech: 'Courbe de rotation externe descendante (décroissance képlérienne/externe délicate pour MOND sans EFE fort).',
  },
  {
    name: 'NGC 5985',
    contribution: -13.4,
    detailPublic: 'Grande spirale dont la région externe contribue à l’écart cumulé.',
    detailTech: 'Spirale massive à structure de disque/bulbe complexe, -13,4 au bilan Δ(-2 ln Z).',
  },
];

/* ============================================================================
   ONGLET 4 — MUSÉE DES RETRAITS V37 → V45
============================================================================ */
export type VerdictBadge =
  | 'RETIRÉ'
  | 'RÉFUTÉ'
  | 'CORRIGÉ'
  | 'NON CONCLUANT'
  | 'MITIGÉ / EN COURS'
  | 'EXCLU';

export interface TimelineEntry {
  id: string;
  version: string;
  title: string;
  badge: VerdictBadge;
  badgeTone: 'danger' | 'warn' | 'neutral' | 'info';
  shortPublic: string;
  detailPublic: string;
  detailTech: string;
  lesson: string;
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'v37',
    version: 'Audit V37.0',
    title: 'Retraits fondateurs',
    badge: 'RETIRÉ',
    badgeTone: 'danger',
    shortPublic: 'Abandon définitif de l’ancienne Branche B (ξ = 3,1 kau) et des facteurs de Bayes non calculés.',
    detailPublic:
      "Deux éléments majeurs sont retirés publiquement : l'ancienne Branche B (qui ne survivait pas aux mesures de Cassini) ainsi que des scores statistiques (facteurs de Bayes) qui avaient été avancés sans calcul complet de vraisemblance.",
    detailTech:
      'Retrait définitif de Branche B (échelle de coupure ξ = 3,1 kau, incompatible avec Cassini) et purge de tous les facteurs de Bayes estimés sans intégrale d’évidence bayésienne complète.',
    lesson: 'Retirer une affirmation fragile vaut toujours mieux que de la défendre par inertie.',
  },
  {
    id: 'v38-4',
    version: 'Note V38.4',
    title: 'Chute du mécanisme φ = 1',
    badge: 'RÉFUTÉ',
    badgeTone: 'danger',
    shortPublic: 'Le mécanisme physique de bascule est ~5 fois trop faible : 0 / 145 galaxies SPARC basculent.',
    detailPublic:
      "Le mécanisme physique censé déclencher la transition gravitationnelle dans les galaxies échoue totalement lors du calcul numérique : il est environ 5 fois trop faible. Sur 145 galaxies SPARC testées, pas une seule ne bascule. La courbe μ2D est reclassée comme simple formule empirique.",
    detailTech:
      'Test direct du seuil de bascule φ = 1 sur 145 galaxies SPARC : taux de déclenchement = 0 / 145 (déficit d’un facteur ~5). μ2D perd son statut de dérivation mécanique et devient une loi phénoménologique.',
    lesson: 'Une formule qui s’ajuste aux données ne valide pas automatiquement le scénario physique qui l’a inspirée.',
  },
  {
    id: 'v40-2',
    version: 'Audit V40.2',
    title: 'Correction SPARC',
    badge: 'CORRIGÉ',
    badgeTone: 'info',
    shortPublic: 'Retrait de la revendication SPARC V39 et correction rigoureuse du comptage à 139 galaxies.',
    detailPublic:
      "Une vérification indépendante de l'échantillon montre que la revendication de la version V39 reposait sur un décompte imparfait. Elle est retirée et l'échantillon propre est recadré à 139 galaxies.",
    detailTech:
      'Retrait complet de la revendication SPARC V39 ; audit de qualité et dédoublonnage recalant l’effectif SPARC à 139 galaxies (contre 145 utilisées dans le test de bascule V38.4).',
    lesson: 'Avant de comparer des théories, il faut auditer chaque ligne du tableau de données.',
  },
  {
    id: 'v41',
    version: 'Protocole V41',
    title: 'Pré-enregistrement gelé',
    badge: 'NON CONCLUANT',
    badgeTone: 'warn',
    shortPublic: 'Verrouillage des paramètres (a0 = 0,77, M1) avant tout regard sur les galaxies hors SPARC.',
    detailPublic:
      "Le projet bascule d'une tentative théorique vers un rôle d'arbitre discipliné : tous les paramètres sont gelés et pré-enregistrés sur GitHub (sans horodatage externe ni DOI) avant d'inspecter les futures galaxies hors SPARC.",
    detailTech:
      'Paramètres gelés V41 : a0 = 0,77 × 10⁻¹⁰ m/s², modèle M1 (Υ_disk = 0,50, Υ_bul = 0,70). Tests gelés V41 intacts dans la suite pytest (115/115 verts sur main). Verdict hors SPARC : NON CONCLUANT.',
    lesson: 'La vraie discipline scientifique consiste à fixer les règles du jeu avant de regarder les résultats.',
  },
  {
    id: 'v44',
    version: 'Note V44',
    title: 'Débat contradictoire SPARC',
    badge: 'MITIGÉ / EN COURS',
    badgeTone: 'neutral',
    shortPublic: 'Benchmark sur 62 galaxies sous bruit corrélé : chute d’un facteur 3 de l’écart, rôle isolé de DC14 et de 5 extrêmes.',
    detailPublic:
      "Un benchmark rigoureux sur 62 galaxies de référence démontre que le bruit corrélé réduit l'écart apparent par 3. Quatre modèles de halos font égalité avec μ2D ; seul DC14 se détache, essentiellement grâce à 5 galaxies extrêmes.",
    detailTech:
      '62 galaxies SPARC, k = 2 R_d, priors M/L séparés, vérification dynesty + échantillonnage d’importance (corrigeant l’échec de Laplace sur SIDM). DC14 = -318,7 [-592 ; -72] (62 gal.) → -107,2 [-251 ; +64] sans les 5 extrêmes (57 gal.).',
    lesson: 'Une statistique naïve peut fabriquer de fausses certitudes à 1 000 points d’écart.',
  },
  {
    id: 'v45',
    version: 'Note V45',
    title: 'Test Cassini Q2',
    badge: 'EXCLU',
    badgeTone: 'danger',
    shortPublic: 'Protocole en 2 commits (115/115 tests verts) : QUMOND universel non filtré EXCLU à 19,3 σ.',
    detailPublic:
      "Même si μ2D passe parfaitement à l'orbite de Saturne, l'effet de la Voie lactée vers 8 800 UA génère une marée quadrupolaire Q2 incompatible à 19,3 σ avec la sonde Cassini. Le verdict est mécanique : EXCLU pour tout QUMOND universel non filtré.",
    detailTech:
      'Protocole en 2 commits (49ee429 puis b3af346, merge 48e8e74), 115/115 tests pytest verts. Q2(μ2D, g_ext = 2,32) = 3,64 × 10⁻²⁶ s⁻² → 19,3 σ vs Park (2026) et 11,1 σ vs Hees et al. (2014). RAR/McGaugh également exclu (Q2 = 3,39 × 10⁻²⁶ s⁻²).',
    lesson: 'Un test négatif propre à 19,3 σ est un résultat solide : il ferme une impasse et éclaire les voies restantes.',
  },
];

/* ============================================================================
   ONGLET 5 — PROTOCOLE AMENDEMENT B (5 ÉTAPES)
============================================================================ */
export interface AmendmentStep {
  step: number;
  title: string;
  tag: string;
  publicDesc: string;
  techDesc: string;
  guardrail: string;
}

export const AMENDMENT_STEPS: AmendmentStep[] = [
  {
    step: 1,
    title: 'Réception sans ouvrir les courbes',
    tag: 'Intégrité & confidentialité',
    publicDesc:
      "Les fichiers reçus des chercheurs sont placés dans un dossier privé ignoré par Git (pour respecter leur propriété) et scellés par une empreinte numérique unique avant toute lecture.",
    techDesc:
      'Stockage local dans data_private/ (.gitignore, clause de non-redistribution auteur) + calcul et consignation de l’empreinte SHA-256 sur l’archive brute non modifiée.',
    guardrail: 'Empêche toute retouche silencieuse des fichiers bruts.',
  },
  {
    step: 2,
    title: "Résolution d'alias SPARC",
    tag: 'Zéro doublon caché',
    publicDesc:
      "Une même galaxie porte souvent plusieurs noms dans les catalogues astronomiques. Un script vérifie automatiquement tous les noms et coordonnées pour garantir qu'aucune galaxie SPARC ne se cache dans le nouveau lot.",
    techDesc:
      'Résolution croisée automatique des identifiants NGC / UGC / IC / DDO / ESO / PGC et filtrage astrométrique par séparation angulaire < 30" contre le catalogue SPARC.',
    guardrail: 'Garantit que l’échantillon est 100 % indépendant de SPARC.',
  },
  {
    step: 3,
    title: 'Séparation étanche des filtres (3A vs ω)',
    tag: 'Anti-cherry-picking',
    publicDesc:
      "On sépare strictement la qualité technique minimale (données complètes fournies par les auteurs, jamais redessinées à la main) des filtres de régime (comme l'inclinaison), avec vérification obligatoire sans ce filtre.",
    techDesc:
      'Critères neutres 3A : profils natifs V_gas, V_disk, V_bulge présents (zéro numérisation de figure, zéro reconstruction maison), drapeau cinématique propre, incertitudes présentes, ≥ 5 points. Exclusions de régime ω (ex. 30° ≤ i < 80°) tracées séparément avec contrôle de sensibilité obligatoire sur tout 3A.',
    guardrail: 'Empêche d’exclure après coup les galaxies qui dérangent.',
  },
  {
    step: 4,
    title: 'Commit 1 — Prédictions en aveugle',
    tag: 'Verrou avant résultat',
    publicDesc:
      "Avant de comparer aux vitesses observées, on publie sur GitHub les paramètres gelés V41, les prédictions pour chaque galaxie et les règles automatiques qui décideront du succès, de l'échec ou du verdict non concluant.",
    techDesc:
      'Pré-enregistré sur GitHub (sans horodatage externe ni DOI) dans docs/REGISTRE_AMENDEMENT_B.md : paramètres V41 gelés, prédictions par galaxie, seuils mécaniques : NON CONCLUANT si < 5 galaxies, si IC95 coupe 0, si la galaxie #1 porte le signal, ou si le signe s’inverse sans ω ; RÉUSSITE à Δ ≥ +30 ; ÉCHEC à Δ ≤ -30.',
    guardrail: 'Les critères de verdict ne peuvent plus être déplacés après coup.',
  },
  {
    step: 5,
    title: 'Commit 2 — Passage unique (One-Shot)',
    tag: 'Un seul tir officiel',
    publicDesc:
      "Le script verrouillé est lancé une seule et unique fois. Dès que le premier résultat apparaît à l'écran, le verdict officiel est figé : toute amélioration ultérieure est étiquetée « hors protocole ».",
    techDesc:
      'Exécution unique du pipeline gelé puis commit des résultats bruts. Dès l’affichage du premier score, toute modification de code, de filtre ou de modèle est automatiquement classée EXPLORATOIRE — HORS PROTOCOLE.',
    guardrail: 'Élimine le débogage asymétrique et la pêche au résultat.',
  },
];

/* ============================================================================
   ONGLET 6 — 3 VOIES, URC SALUCCI & COSMOLOGIE 2026–2027
============================================================================ */
export interface PathwayItem {
  id: string;
  number: string;
  title: string;
  cassiniStatus: string;
  cassiniTone: 'warn' | 'ok';
  gaiaTest: string;
  publicDesc: string;
  techDesc: string;
  hurdles: string[];
}

export const THREE_PATHWAYS: PathwayItem[] = [
  {
    id: 'way1',
    number: 'Voie 1',
    title: 'Gravité khronométrique / Cuscuton / AeST avec écrantage covariant',
    cassiniStatus: 'Doit être écrantée (touchée par V45 sinon)',
    cassiniTone: 'warn',
    gaiaTest: 'Si écrantage < 10 000 UA, signal Gaia DR4 étouffé',
    publicDesc:
      "Conserver une modification de la gravité, mais ajouter un mécanisme d'écrantage relativiste qui coupe l'effet dans le Système solaire tout en préservant les galaxies et le rayonnement fossile.",
    techDesc:
      'Théorie covariante (type khronométrique, Cuscuton étendu ou AeST) devant simultanément : résoudre le signe de σ sans fantôme, satisfaire Cassini (γ, α1, α2, Q2), respecter |c_T/c - 1| < 10⁻¹⁵ (GW170817) et reproduire le 3e pic du CMB.',
    hurdles: [
      'Signe de σ sans fantôme cinétique',
      'Survie à Cassini (γ, α1, α2, Q2)',
      'c_T = c à 10⁻¹⁵ (GW170817) + 3e pic du CMB',
    ],
  },
  {
    id: 'way2',
    number: 'Voie 2',
    title: 'Superfluide / condensat sombre galactique (Berezhiani & Khoury 2015)',
    cassiniStatus: 'Indemne de Cassini V45',
    cassiniTone: 'ok',
    gaiaTest: 'Serait réfutée par un signal MOND net dans Gaia DR4',
    publicDesc:
      "La gravité reste strictement celle d'Einstein. La matière noire existe sous forme de particules, mais à l'intérieur des galaxies froides elle forme un « superfluide » qui imite une loi de type MOND — sans jamais agir dans le Système solaire.",
    techDesc:
      'Condensat de matière noire superfluide (Berezhiani & Khoury 2015) : gravité einsteinienne préservée, aucun champ fantôme QUMOND solaire (indemne de V45). Un excès MOND propre dans les binaires larges Gaia DR4 exclurait ce scénario.',
    hurdles: [
      'Comportement gravitationnel dans les amas de galaxies',
      'Cohérence thermique du condensat aux grands rayons',
      'Test critique : Gaia DR4 (doit rester newtonien)',
    ],
  },
  {
    id: 'way3',
    number: 'Voie 3',
    title: 'Phénoménologie d’un secteur sombre auto-interactif (SIDM gravothermique) ou rétroaction',
    cassiniStatus: 'Indemne de Cassini V45',
    cassiniTone: 'ok',
    gaiaTest: 'Testée par le match hors-SPARC (Amendement B) et Gaia DR4',
    publicDesc:
      "Aucune nouvelle loi de gravité : la régularité des galaxies vient de la matière noire qui interagit légèrement avec elle-même (SIDM) ou qui réagit à la naissance des étoiles (rétroaction).",
    techDesc:
      'SIDM gravothermique continu (Yang 2024) ou rétroaction baryonique (DC14 / FIRE-2). Totalement indemne du test Cassini V45 ; arbitrée par la diversité des courbes hors SPARC (Amendement B), les UDG et les binaires larges Gaia DR4.',
    hurdles: [
      'Expliquer la finesse apparente de la relation RAR',
      'Reproduire à la fois cœurs plats et profils denses (évolution gravothermique)',
      'Succès requis sur le match hors SPARC (Amendement B)',
    ],
  },
];

/* ============================================================================
   ONGLET 7 — BAYÉSIEN & GLOSSAIRE EXPRESS
============================================================================ */
export interface BayesianScenario {
  id: string;
  label: string;
  shortDesc: string;
  multipliers: {
    particles: number;
    hybrid: number;
    pbh: number;
    mond: number;
  };
  explanationPublic: string;
  explanationTech: string;
}

export const BAYESIAN_SCENARIOS: BayesianScenario[] = [
  {
    id: 'gaia_newton',
    label: 'Gaia DR4 rejoint Newton à 5 σ',
    shortDesc: 'Aucun excès de vitesse dans les binaires larges (2 000–20 000 UA) après nettoyage des triples.',
    multipliers: {
      particles: 1.25,
      hybrid: 1.15,
      pbh: 1.1,
      mond: 0.12,
    },
    explanationPublic:
      "Si les étoiles doubles très écartées suivent exactement Newton, MOND pur sans écrantage subit un coup décisif. Les particules et les fluides galactiques (qui n'agissent pas sur les binaires locales) sortent renforcés.",
    explanationTech:
      'Likelihood ratio L(Newton 5σ | MOND non écranté) ≪ 1. Renforcement relatif des scénarios à gravité einsteinienne locale (CDM/Axion/SIDM, superfluide galactique).',
  },
  {
    id: 'gaia_excess',
    label: 'Gaia DR4 montre un excès propre de 20 %',
    shortDesc: 'Excès cinématique robuste après élimination complète des étoiles triples cachées.',
    multipliers: {
      particles: 0.25,
      hybrid: 1.6,
      pbh: 0.25,
      mond: 4.5,
    },
    explanationPublic:
      "Un signal propre de 20 % dans les binaires larges serait impossible pour la matière noire classique ou le superfluide galactique, et relancerait fortement MOND et les théories de gravité modifiée — tout en créant une tension frontale avec Cassini V45.",
    explanationTech:
      'Un excès de +20 % robuste aux triples cachées pénalise fortement CDM/SIDM/PBH et Berezhiani-Khoury, tout en ouvrant un paradoxe aigu avec la borne Q2 Cassini V45 (~8 800 UA).',
  },
  {
    id: 'amendment_b_win',
    label: 'Amendement B hors-SPARC : μ2D gagne (Δ ≥ +30)',
    shortDesc: 'Succès mécanique en aveugle sur tables natives hors SPARC, IC95 > 0, robuste sans outlier #1.',
    multipliers: {
      particles: 0.72,
      hybrid: 2.1,
      pbh: 0.6,
      mond: 1.85,
    },
    explanationPublic:
      "Si μ2D bat les halos à paramètres gelés sur de vraies galaxies neuves, l'intérêt pour une physique émergente ou hybride grimpe nettement. Mais cela ne suffirait pas seul à effacer les verrous du CMB et de Cassini V45.",
    explanationTech:
      'Gain bayésien réel hors échantillon (Niveau 2 de Flynn), redistribuant la masse vers les familles hybrides/émergentes et MOND écranté, sans violer les contraintes indépendantes (CMB 3e pic, Cassini Q2).',
  },
  {
    id: 'axion_direct',
    label: 'Détection directe (5 σ) d’un axion QCD',
    shortDesc: 'Signal reproductible en cavité haloscope concordant avec la densité galactique locale.',
    multipliers: {
      particles: 6.5,
      hybrid: 0.25,
      pbh: 0.2,
      mond: 0.08,
    },
    explanationPublic:
      "Observer directement en laboratoire une particule de matière noire comme l'axion trancherait l'essentiel du débat en faveur de la famille particules, ne laissant qu'une marge résiduelle aux effets collectifs.",
    explanationTech:
      'Facteur de Bayes massif en faveur du secteur particulaire (axion QCD), réduisant les probabilités a posteriori des alternatives gravitationnelles à quelques pourcents résiduels.',
  },
];

export interface GlossaryItem {
  term: string;
  category: 'Galaxies & Données' | 'Gravité & VCG' | 'Statistiques & Méthode' | 'Cosmologie & Halos';
  publicDef: string;
  techDef: string;
}

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'SPARC',
    category: 'Galaxies & Données',
    publicDef:
      "Catalogue de référence rassemblant les vitesses de rotation et la lumière infrarouge (3,6 µm) de 175 galaxies spirales et irrégulières. C'est le terrain de jeu historique où se comparent matière noire et gravité modifiée.",
    techDef:
      'Spitzer Photometry & Accurate Rotation Curves (Lelli, McGaugh & Schombert 2016) : 175 galaxies avec profils photométriques à 3,6 µm (V_disk, V_bulge) et cinématique HI/Hα (V_obs, V_gas). Sous-ensembles VCG : 145 (V38.4), 139 (V40.2), 62 de référence (V44).',
  },
  {
    term: 'RAR',
    category: 'Galaxies & Données',
    publicDef:
      "Relation d'Accélération Radiale : observation frappante montrant que la gravité totale mesurée dans les galaxies suit presque toujours une règle très serrée à partir de la seule matière visible.",
    techDef:
      'Radial Acceleration Relation (McGaugh et al. 2016) : g_obs = g_bar / (1 - exp(-√(g_bar / g_†))), avec g_† ≈ 1,20 × 10⁻¹⁰ m/s² et faible dispersion intrinsèque.',
  },
  {
    term: 'BTFR',
    category: 'Galaxies & Données',
    publicDef:
      "Relation de Tully-Fisher Baryonique : plus une galaxie contient d'étoiles et de gaz, plus elle tourne vite au bord, selon une loi de puissance très régulière (masse proportionnelle à la vitesse puissance 4).",
    techDef:
      'Baryonic Tully-Fisher Relation : M_bar ∝ V_flat^4. Conséquence directe de la limite profonde MOND (V_flat^4 = G M_bar a0) ou contrainte forte sur l’efficacité de rétention baryonique en ΛCDM.',
  },
  {
    term: 'URC',
    category: 'Galaxies & Données',
    publicDef:
      "Courbe de Rotation Universelle (Paolo Salucci) : approche qui part directement de la forme réelle observée des galaxies pour résumer les données, sans imposer au départ ni MOND ni un halo particulier.",
    techDef:
      'Universal Rotation Curve (Persic, Salucci & Stel 1996 ; Salucci 2019) : paramétrisation empirique continue V(r ; M_vir, R_d) incluant disque exponentiel + halo à cœur (Burkert), mettant l’accent sur la constance approchée de ρ0 · r_c.',
  },
  {
    term: 'μ2D',
    category: 'Gravité & VCG',
    publicDef:
      "La formule de transition gravitationnelle utilisée dans VCG. Après la réfutation du mécanisme φ = 1 (V38.4), elle est traitée uniquement comme une loi empirique testée face aux halos.",
    techDef:
      'Fonction d’interpolation testée dans VCG (a0 = 0,77 × 10⁻¹⁰ m/s² gelé V41), caractérisée en champ fort par une décroissance exponentielle 1 - μ2D(x) = (1 + √(2x)) · exp(-√(2x)).',
  },
  {
    term: 'QUMOND',
    category: 'Gravité & VCG',
    publicDef:
      "Version mathématiquement propre de MOND qui calcule la gravité en deux étapes : d'abord la gravité normale de Newton, puis un « champ fantôme » supplémentaire qui s'ajoute partout dans l'espace.",
    techDef:
      'Quasi-linear MOND (Milgrom 2010) : formulation lagrangienne à deux équations de Poisson linéaires successives, ∇²Φ = ∇·[ν(|∇Φ_N|/a0) ∇Φ_N]. Base mécanique du test Cassini V45.',
  },
  {
    term: 'Q2 (quadrupôle Cassini)',
    category: 'Gravité & VCG',
    publicDef:
      "Force de marée résiduelle exercée sur l'orbite de Saturne par la déformation du bord externe du Système solaire (~8 800 UA) sous l'effet de la Voie lactée. La sonde Cassini la borne si finement qu'elle exclut QUMOND non filtré à 19,3 σ.",
    techDef:
      'Moment quadrupolaire tidal induit dans le Système solaire interne par l’EFE QUMOND : δΦ = -(1/2) Q2 r² P2(cos θ). Mesuré à (1,6 ± 1,8) × 10⁻²⁷ s⁻² (Park 2026) et (3 ± 3) × 10⁻²⁷ s⁻² (Hees et al. 2014).',
  },
  {
    term: 'EFE (Effet de champ externe)',
    category: 'Gravité & VCG',
    publicDef:
      "En gravité modifiée, un système ne dépend pas seulement de sa propre gravité : la gravité ambiante des galaxies voisines ou de la Voie lactée modifie aussi son comportement interne.",
    techDef:
      'External Field Effect : brisure du principe d’équivalence fort propre aux théories non-linéaires de type MOND/QUMOND. En V44, l’EFE 1D est dégénéré avec a0 (glissement de 0,89 à 1,22 pour μ2D).',
  },
  {
    term: 'Δ(-2 ln Z)',
    category: 'Statistiques & Méthode',
    publicDef:
      "Score de comparaison bayésienne entre deux modèles qui pénalise automatiquement la complexité inutile. Dans la Note V44, un nombre négatif favorise le halo de matière noire, un nombre positif favorise μ2D.",
    techDef:
      'Différence de déviance d’évidence bayésienne marginale (-2 ln Z_modèle - (-2 ln Z_μ2D)), équivalent à -2 ln B où B est le facteur de Bayes. Convention V44 : < 0 faveur halo, > 0 faveur μ2D, IC95 issus de l’échantillonnage.',
  },
  {
    term: 'Bruit radial corrélé',
    category: 'Statistiques & Méthode',
    publicDef:
      "Fait que deux points voisins sur la courbe d'une galaxie partagent les mêmes petites perturbations (barre, bras spiral, gauchissement). Ne pas en tenir compte gonfle faussement les scores statistiques.",
    techDef:
      'Matrice de covariance non diagonale (noyau radial de portée k = 2 R_d en V44) modélisant la corrélation spatiale des résidus cinématiques. Réduit l’écart apparent DC14 vs μ2D de -1 033,6 à -318,7.',
  },
  {
    term: 'Échantillonnage emboîté (dynesty)',
    category: 'Statistiques & Méthode',
    publicDef:
      "Méthode de calcul numérique rigoureuse qui explore tout l'espace des paramètres d'un modèle pour mesurer son score global exact, sans recourir à des raccourcis approximatifs.",
    techDef:
      'Nested sampling (bibliothèque Python dynesty) calculant numériquement l’intégrale d’évidence Z = ∫ L(θ) π(θ) dθ. Utilisé en V44 avec échantillonnage d’importance pour corriger les échecs de l’approximation de Laplace (ex. SIDM).',
  },
  {
    term: 'Pré-enregistrement',
    category: 'Statistiques & Méthode',
    publicDef:
      "Discipline qui consiste à écrire et verrouiller publiquement les paramètres et les critères de réussite avant d'examiner de nouvelles données, pour éviter de déplacer les poteaux après coup.",
    techDef:
      'Dans VCG : pré-enregistré sur GitHub (sans horodatage externe ni DOI) via le Protocole V41 et le verrou en 2 commits de l’Amendement B (docs/REGISTRE_AMENDEMENT_B.md).',
  },
  {
    term: 'PPN',
    category: 'Gravité & VCG',
    publicDef:
      "Grille de tests ultra-précis dans le Système solaire (déviation de la lumière, orbite des planètes, horloges) permettant de vérifier si une théorie de gravité respecte Einstein à petite échelle.",
    techDef:
      'Formalisme Parametrized Post-Newtonian : paramètres γ, β, α1, α2 contraints au niveau 10⁻⁵–10⁻⁷ par Cassini, télémétrie laser-Lune (LLR) et pulsars binaires.',
  },
  {
    term: 'Fantôme cinétique (ghost)',
    category: 'Gravité & VCG',
    publicDef:
      "Défaut mathématique grave d'une théorie où un champ possède une énergie cinétique négative, rendant le vide physiquement instable.",
    techDef:
      'Degré de liberté à mauvais signe du terme cinétique dans le lagrangien quadratique (instabilité d’Ostrogradsky / vide instable). Condition bloquante sur le signe de σ pour toute action covariante VCG.',
  },
  {
    term: 'Ligne fantôme (w = -1)',
    category: 'Cosmologie & Halos',
    publicDef:
      "Frontière théorique de l'énergie noire : en dessous de w = -1, l'accélération cosmique deviendrait plus forte qu'une constante cosmologique fixe, ce que les champs scalaires simples ne savent pas traverser.",
    techDef:
      'Équation d’état w = P/ρ = -1 (constante Λ). Les indices DESI DR2 (2,8 à 4,2 σ selon SNe) suggèrent un franchissement possible de w = -1 (phantom crossing), difficile pour une quintessence canonique seule.',
  },
  {
    term: 'SIDM',
    category: 'Cosmologie & Halos',
    publicDef:
      "Matière noire auto-interactive : hypothèse où les particules de matière noire peuvent rebondir légèrement les unes sur les autres, ce qui façonne naturellement des cœurs plats ou denses dans les galaxies.",
    techDef:
      'Self-Interacting Dark Matter (ex. Ren 2019 à σ/m = 3 cm²/g ; modèle gravothermique continu Yang 2024). En V44 : -186,1 [-471 ; +64] (recoupe 0 ; 23 % tirages hors raccord gravothermique).',
  },
  {
    term: 'DC14',
    category: 'Cosmologie & Halos',
    publicDef:
      "Profil de halo de matière noire issu des simulations MaGICC (Di Cintio 2014), où les explosions d'étoiles massives creusent le centre du halo selon la masse de la galaxie.",
    techDef:
      'Profil de halo dépendant du rapport M_*/M_halo (Di Cintio et al. 2014). En V44 : seul profil entièrement sous 0 sur 62 galaxies (-318,7 [-592 ; -72]) et 53 propres (-151,7 [-266 ; -33]), mais recoupe 0 sans les 5 extrêmes (-107,2 [-251 ; +64]).',
  },
];
