// Same pattern as CrystalEdu Lab's lib/translations.js: a flat EN/FR string
// dictionary for static UI chrome, plus separate FR override maps (keyed by
// category/module id) for the outline-derived content in lib/modules.js.
// lib/modules.js itself stays English-only and untouched — these are lookup
// overlays, not a rewrite of the data model.

export const STRINGS = {
  en: {
    intro1:
      "Upload raw calculation files, pick a task, fill a short parameter form, and download a zip with the processed results. No terminal, no editing scripts required.",
    intro2:
      "Every module below takes the raw output from a calculation you've already run and turns it into ready-to-use plots, tables, and figures. Each one is built and working, though the app itself is still under active development, testing, and improvement, so double-check any result before using it in a thesis or publication.",
    footerNote: "post-processing only — no DFT calculation runs here",
    footerDevBy: "Developed by",
    headerBetaBadge: "Beta Phase - Developing and improving",
    breadcrumbAll: "All modules",
    sectionUpload: "1. Upload",
    sectionParameters: "2. Parameters",
    sectionProcess: "3. Process & download",
    submitButton: "Process & download zip",
    noticeCandidate:
      "This page previews the interface. The actual processing script isn't wired up yet — submitting will download a placeholder zip showing the expected output structure, not real results.",
    noticeReview:
      "Once implemented, this module's output will still need a human to sanity-check the result before treating it as final.",
    dropzoneText: "Drag and drop files here, or click to browse",
    removeButton: "remove",
    compareDefaultLabel: "Compare against (optional)",
    sampleLinkText: "Try it with sample data",
    sampleLinkTitle: "Fill every field below with example data so you can see what this module produces before using your own files",
    templateLabel: "Custom LaTeX template (optional, .tex): the generated axis replaces %%PGFPLOTS_AXIS%% in your file, or is added at the end. You get the finished .tex to compile yourself, for example in Overleaf; the PDF is only made with the standard template.",
    noParamsNote: "No parameters needed beyond file selection.",
    errorMessage: "Something went wrong building the result zip. Please try again.",
    sizeLimitError: "Selected files exceed the {limit} limit for this slot.",
    jobIdle: "Idle",
    jobProcessing: "Processing...",
    jobDone: "Done",
    jobFailed: "Failed",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    langToggle: "FR",
    modeUploadLabel: "Upload files (recommended)",
    modeManualLabel: "Enter data manually",
    manualEntryIntro:
      "Type or paste the raw content of each expected file below instead of uploading it. Nothing leaves your browser except the numbers you paste — use this if you'd rather not upload your actual calculation files or structure.",
    manualPdosAddButton: "+ Add another orbital/atom entry",
    manualPdosRemoveButton: "remove",
    manualDosForFermiLabel: "dos.x output (optional — paste it only to auto-detect the VBM/Fermi energy)",
    uploadDosForFermiLabel: "dos.x output (optional — only used to auto-detect the VBM/Fermi energy)",
    manualEntryRequiredNote: "Required in this mode.",
    pdosLabelTitle: "Label each uploaded file",
    pdosLabelDesc: 'For each pdos_atm file, confirm its species, orbital letter (s/p/d/f) and shell number (e.g. the "4" in "Zn-4s") so the plot legend is correct.',
    pdosColFile: "File",
    pdosColSpecies: "Species (e.g. Zn)",
    pdosColOrbital: "Orbital (s/p/d/f)",
    pdosColShell: "Shell number (e.g. 4)",
    pdosEntryTitle: "Entry {n}",
    pdosFileContentLabel: "pdos_atm file content",
    slotUpload: "Upload",
    slotPaste: "Paste instead",
    emSectionDirection: "1. This direction",
    emIntro: "One k-direction per run. Want more than one? Submit this form again for the next direction once this one's done: each run downloads its own zip with that direction's mass value and fit plot. The band file can be uploaded (default) or pasted.",
    emDirection: "Direction",
    emDirectionX: "X-direction",
    emDirectionY: "Y-direction",
    emDirectionZ: "Z-direction",
    emDirectionCustom: "Custom label…",
    emCustomLabel: "Custom direction label",
    emCustomPlaceholder: "e.g. Gamma-to-A",
    emBandFile: "Band-structure data file",
    emLattice: "Lattice constant a (Angstrom)",
    emHide: "Hide",
    emCelldmHelper: "Don't know it in Angstrom? Derive from celldm(1)",
    emCelldm: "celldm(1) (Bohr, from your scf/bands input file's &SYSTEM block)",
    emVbmIndex: "VBM band index",
    emNelecHelper: "Don't know the band index? Derive from electron count",
    emNelec: "Number of electrons (from your bands.out file)",
    emNoncolin: "Spin-orbit / noncolinear calculation (noncolin = .true.)",
    emSampleNote: "Sample: GaAs around Γ, computed from published masses (Vurgaftman et al., J. Appl. Phys. 89, 5815, 2001). You should find 0.067 for the electron, and 0.350 (heavy), 0.090 (light) and 0.172 (split-off) for the holes, shown with a minus sign.",
    emSectionParameters: "2. Shared parameters",
    emBandsBelow: "Bands below VBM to fit",
    emBandsAbove: "Bands above CBM to fit",
    emPoints: "Points around extremum",
    emPointsHelp: "Check the fit plot in the downloaded zip after a first run. If the fitted parabola doesn't follow the data well near the extremum, change this number and run again before trusting the mass value.",
    emMaterial: "Material label (optional, for the report)",
    emLineWidth: "Line width of the fit in pt (optional, 0.2 to 6; standard width if left blank)",
    emResultHelp: "The mass value (table/CSV) is the main result most students need. The fit plot is there to check that the fitting parameters above were a good choice before trusting the number.",
    footerFeedbackBtn: "✉ Feedback",
    fbTitle: "✉ Send feedback",
    fbDesc: "We'd love to hear your thoughts on QE Post-processing Lab. The name of the page you are on is sent with your message, so we know which tool it is about.",
    fbName: "Name",
    fbOptional: "(optional)",
    fbNamePlaceholder: "Your name",
    fbEmail: "Email",
    fbRating: "Rating",
    fbMessage: "Message",
    fbMessagePlaceholder: "A problem, an idea, a missing feature...",
    fbSend: "Send",
    fbSending: "Sending...",
    fbClose: "Close",
    fbSentTitle: "Sent!",
    fbThankYou: "Thank you for your feedback!",
    fbSendAnother: "Send another",
    fbErrEmpty: "Please write a message first.",
    fbErrServer: "The message could not be sent. Please check your email address and try again.",
    fbErrNetwork: "Connection problem. Please check your internet connection and try again.",
  },
  fr: {
    intro1:
      "Téléversez vos fichiers de calcul, choisissez une tâche, remplissez un court formulaire de paramètres, et téléchargez une archive zip avec les résultats traités. Pas de terminal, pas de script à modifier.",
    intro2:
      "Chaque module ci-dessous prend la sortie brute d'un calcul que vous avez déjà effectué et la transforme en graphiques, tableaux et figures prêts à l'emploi. Chacun est opérationnel, mais l'application elle-même est encore en développement actif, en test et en amélioration, alors vérifiez toujours un résultat avant de l'utiliser dans une thèse ou une publication.",
    footerNote: "post-traitement uniquement — aucun calcul DFT ne s'exécute ici",
    footerDevBy: "Développé par",
    headerBetaBadge: "Phase bêta - en développement et en amélioration",
    breadcrumbAll: "Tous les modules",
    sectionUpload: "1. Téléversement",
    sectionParameters: "2. Paramètres",
    sectionProcess: "3. Traitement et téléchargement",
    submitButton: "Traiter et télécharger le zip",
    noticeCandidate:
      "Cette page présente un aperçu de l'interface. Le script de traitement réel n'est pas encore intégré — la soumission téléchargera une archive zip montrant la structure de sortie attendue, pas de vrais résultats.",
    noticeReview:
      "Une fois implémenté, le résultat de ce module devra encore être vérifié par une personne avant d'être considéré comme définitif.",
    dropzoneText: "Glissez-déposez des fichiers ici, ou cliquez pour parcourir",
    removeButton: "retirer",
    compareDefaultLabel: "Comparer avec (optionnel)",
    sampleLinkText: "Essayer avec des données d'exemple",
    sampleLinkTitle: "Remplit chaque champ ci-dessous avec des données d'exemple pour voir ce que ce module produit avant d'utiliser vos propres fichiers",
    templateLabel: "Modèle LaTeX personnalisé (optionnel, .tex) : l'axe généré remplace %%PGFPLOTS_AXIS%% dans votre fichier, ou est ajouté à la fin. Vous recevez le fichier .tex complet à compiler vous-même, par exemple dans Overleaf ; le PDF n'est produit qu'avec le modèle standard.",
    noParamsNote: "Aucun paramètre nécessaire au-delà du choix des fichiers.",
    errorMessage: "Une erreur s'est produite lors de la création du zip. Veuillez réessayer.",
    sizeLimitError: "Les fichiers sélectionnés dépassent la limite de {limit} pour cet emplacement.",
    jobIdle: "En attente",
    jobProcessing: "Traitement en cours...",
    jobDone: "Terminé",
    jobFailed: "Échec",
    themeToLight: "Passer au thème clair",
    themeToDark: "Passer au thème sombre",
    langToggle: "EN",
    modeUploadLabel: "Téléverser des fichiers (recommandé)",
    modeManualLabel: "Saisir les données manuellement",
    manualEntryIntro:
      "Tapez ou collez le contenu brut de chaque fichier attendu ci-dessous plutôt que de le téléverser. Rien ne quitte votre navigateur à part les chiffres que vous collez — utilisez ceci si vous préférez ne pas téléverser vos vrais fichiers de calcul ou votre structure.",
    manualPdosAddButton: "+ Ajouter une autre entrée orbitale/atome",
    manualPdosRemoveButton: "retirer",
    manualDosForFermiLabel: "Sortie dos.x (optionnel — à coller seulement pour détecter automatiquement l'énergie VBM/Fermi)",
    uploadDosForFermiLabel: "Sortie dos.x (optionnel — utilisée uniquement pour détecter automatiquement l'énergie VBM/Fermi)",
    manualEntryRequiredNote: "Requis dans ce mode.",
    pdosLabelTitle: "Étiquetez chaque fichier téléversé",
    pdosLabelDesc: 'Pour chaque fichier pdos_atm, confirmez son espèce, sa lettre orbitale (s/p/d/f) et son numéro de couche (par ex. le « 4 » dans « Zn-4s ») pour que la légende du graphique soit correcte.',
    pdosColFile: "Fichier",
    pdosColSpecies: "Espèce (ex. Zn)",
    pdosColOrbital: "Orbitale (s/p/d/f)",
    pdosColShell: "Numéro de couche (ex. 4)",
    pdosEntryTitle: "Entrée {n}",
    pdosFileContentLabel: "Contenu du fichier pdos_atm",
    slotUpload: "Téléverser",
    slotPaste: "Coller le contenu",
    emSectionDirection: "1. Direction étudiée",
    emIntro: "Une seule direction k par exécution. Pour en étudier plusieurs, renvoyez ce formulaire pour chaque direction : chaque exécution télécharge son propre zip avec la masse et le graphique d'ajustement de cette direction. Le fichier de bandes peut être téléversé (par défaut) ou collé.",
    emDirection: "Direction",
    emDirectionX: "Direction X",
    emDirectionY: "Direction Y",
    emDirectionZ: "Direction Z",
    emDirectionCustom: "Autre nom…",
    emCustomLabel: "Nom de la direction",
    emCustomPlaceholder: "ex. Gamma-A",
    emBandFile: "Fichier de structure de bandes",
    emLattice: "Paramètre de maille a (angström)",
    emHide: "Masquer",
    emCelldmHelper: "Valeur en angström inconnue ? La calculer à partir de celldm(1)",
    emCelldm: "celldm(1) (en bohr, dans le bloc &SYSTEM de votre fichier d'entrée scf/bands)",
    emVbmIndex: "Indice de la bande VBM",
    emNelecHelper: "Indice de bande inconnu ? Le calculer à partir du nombre d'électrons",
    emNelec: "Nombre d'électrons (dans votre fichier bands.out)",
    emNoncolin: "Calcul avec couplage spin-orbite / non colinéaire (noncolin = .true.)",
    emSampleNote: "Exemple : GaAs autour de Γ, calculé à partir de masses publiées (Vurgaftman et al., J. Appl. Phys. 89, 5815, 2001). Vous devez trouver 0.067 pour l'électron, et 0.350 (lourd), 0.090 (léger) et 0.172 (spin-orbite) pour les trous, affichés avec un signe moins.",
    emSectionParameters: "2. Paramètres communs",
    emBandsBelow: "Nombre de bandes à ajuster à partir du VBM, vers le bas",
    emBandsAbove: "Nombre de bandes à ajuster à partir du CBM, vers le haut",
    emPoints: "Nombre de points de chaque côté de l'extremum",
    emPointsHelp: "Après une première exécution, regardez le graphique d'ajustement dans le zip. Si la parabole ne suit pas bien les points près de l'extremum, changez ce nombre et relancez avant de vous fier à la masse obtenue.",
    emMaterial: "Nom du matériau (optionnel, pour le rapport)",
    emLineWidth: "Épaisseur de la courbe d'ajustement en pt (optionnel, de 0.2 à 6 ; épaisseur standard si laissé vide)",
    emResultHelp: "La masse (tableau/CSV) est le résultat principal pour la plupart des étudiants. Le graphique d'ajustement sert à vérifier que les paramètres choisis ci-dessus conviennent avant de se fier à cette valeur.",
    footerFeedbackBtn: "✉ Avis",
    fbTitle: "✉ Envoyer un avis",
    fbDesc: "Nous aimerions connaître votre avis sur QE Post-processing Lab. Le nom de la page où vous êtes est envoyé avec votre message, pour savoir de quel outil il s'agit.",
    fbName: "Nom",
    fbOptional: "(optionnel)",
    fbNamePlaceholder: "Votre nom",
    fbEmail: "E-mail",
    fbRating: "Note",
    fbMessage: "Message",
    fbMessagePlaceholder: "Un problème, une idée, une fonction qui manque...",
    fbSend: "Envoyer",
    fbSending: "Envoi en cours...",
    fbClose: "Fermer",
    fbSentTitle: "Envoyé !",
    fbThankYou: "Merci pour votre avis !",
    fbSendAnother: "Envoyer un autre avis",
    fbErrEmpty: "Veuillez d'abord écrire un message.",
    fbErrServer: "Le message n'a pas pu être envoyé. Vérifiez votre adresse e-mail et réessayez.",
    fbErrNetwork: "Problème de connexion. Vérifiez votre connexion internet et réessayez.",
  },
}

export const STATUS_LABELS_FR = {
  candidate: "Candidat",
  'script-ready': "Script prêt",
  'gui-adopted': "Interface adoptée",
  'standalone-ready': "Version autonome prête",
}

export const CATEGORY_FR = {
  'electronic-structure': { name: "Structure électronique" },
  'optical-dielectric': { name: "Propriétés optiques / diélectriques" },
  'charge-bonding': { name: "Analyse de charge / liaison" },
}

const STYLE_LABELS_FR = {
  lineWidth: "Épaisseur des lignes en pt (optionnel, de 0.2 à 6 ; épaisseur standard si laissé vide)",
  legendPosition: "Position de la légende",
  markerStyle: "Symbole des points DFT",
}
const STYLE_OPTIONS_FR = {
  legendPosition: {
    Best: "Automatique", 'Upper right': "En haut à droite", 'Upper left': "En haut à gauche",
    'Lower right': "En bas à droite", 'Lower left': "En bas à gauche", Outside: "À l'extérieur",
  },
  markerStyle: { Circle: "Cercle", Square: "Carré", Triangle: "Triangle", Diamond: "Losange" },
}

const EPS_MANUAL_ENTRY_LABELS_FR = {
  epsr: "Sortie epsilon.x, partie réelle (epsr) — collez son contenu",
  epsi: "Sortie epsilon.x, partie imaginaire (epsi) — collez son contenu",
}

export const MODULE_FR = {
  'band-dos-plotter': {
    title: "Traceur de structure de bandes + DOS",
    outputDescription: "Figure de structure de bandes et figure de DOS séparées (une image chacune), CSV des deux courbes.",
    inputFiles: ["Fichier de sortie .dat.gnu de bands.x", "Fichier de sortie dos.x"],
    paramLabels: {
      ...STYLE_LABELS_FR,
      energyShift: "Énergie VBM/Fermi (eV) — optionnel, détectée automatiquement depuis l'en-tête du fichier dos.x si laissé vide",
      kPathTicks: "Points de haute symétrie sous forme de paires position:étiquette (ex. 0:Γ,0.577:M,0.911:K) — optionnel, selon votre propre chemin k",
      occupiedSplit: "Séparation occupé / inoccupé",
      figureFormat: "Format de figure",
      xRange: "Plage de l'axe X (optionnel — auto si laissé vide)",
      yRange: "Plage de l'axe Y (optionnel — auto si laissé vide)",
    },
    paramOptions: {
      ...STYLE_OPTIONS_FR,
      occupiedSplit: {
        'Show both': "Afficher les deux",
        'Occupied only': "Occupé seulement",
        'Unoccupied only': "Inoccupé seulement",
      },
      figureFormat: { PNG: "PNG", 'LaTeX (pgfplots)': "LaTeX (pgfplots)", Both: "Les deux" },
    },
    manualEntryLabels: {
      bandsGnu: "Sortie .dat.gnu de bands.x — collez son contenu",
      dos: "Sortie de dos.x — collez son contenu (gardez la ligne d'en-tête EFermi si présente)",
    },
  },
  'pdos-plotter': {
    title: "Traceur de DOS projetée (pDOS)",
    outputDescription: "Une figure par espèce (pas empilées dans un seul panneau), CSV combiné.",
    inputFiles: ["Fichiers de sortie projwfc.x pdos_atm (un par orbitale/atome) — à étiqueter après téléversement"],
    paramLabels: {
      ...STYLE_LABELS_FR,
      energyShift: "Énergie VBM/Fermi (eV) — optionnel si vous téléversez aussi le fichier dos.x ci-dessous, sinon requis",
      figureFormat: "Format de figure",
      xRange: "Plage de l'axe X (optionnel — auto si laissé vide)",
      yRange: "Plage de l'axe Y (optionnel — auto si laissé vide)",
    },
    paramOptions: {
      ...STYLE_OPTIONS_FR,
      figureFormat: { PNG: "PNG", 'LaTeX (pgfplots)': "LaTeX (pgfplots)", Both: "Les deux" },
    },
  },
  'effective-mass-extractor': {
    title: "Extracteur de masse effective",
    outputDescription:
      "Tableau de masse (par direction/type de porteur), graphique de qualité de l'ajustement.",
    inputFiles: ["Fichier(s) de structure de bandes selon une ou plusieurs directions k"],
    paramLabels: {
      ...STYLE_LABELS_FR,
      kDirection: "Direction(s) k (séparées par des virgules)",
      bandIndex: "Indice de bande",
      fitWindow: "Fenêtre d'ajustement parabolique (plage k)",
      figureFormat: "Format de figure",
      xRange: "Plage de l'axe X (optionnel — auto si laissé vide)",
      yRange: "Plage de l'axe Y (optionnel — auto si laissé vide)",
    },
    paramOptions: {
      ...STYLE_OPTIONS_FR,
      figureFormat: { PNG: "PNG", 'LaTeX (pgfplots)': "LaTeX (pgfplots)", Both: "Les deux" },
    },
  },
  'dielectric-function-plotter': {
    title: "Traceur de fonction diélectrique",
    outputDescription: "Figures séparées ε1(ω) et ε2(ω) (une image chacune).",
    inputFiles: [
      "Sortie de type epsilon.x, partie réelle",
      "Sortie de type epsilon.x, partie imaginaire",
    ],
    paramLabels: {
      ...STYLE_LABELS_FR,
      polarization: "Direction de polarisation",
      xAxis: "Grandeur de l'axe X",
      figureFormat: "Format de figure",
      xRange: "Plage de l'axe X (optionnel — auto si laissé vide ; 100,1000 par défaut pour la longueur d'onde)",
      yRange: "Plage de l'axe Y (optionnel — auto si laissé vide)",
    },
    paramOptions: {
      ...STYLE_OPTIONS_FR,
      polarization: { Ordinary: "Ordinaire", Extraordinary: "Extraordinaire" },
      xAxis: { 'Energy (eV)': "Énergie (eV)", 'Wavelength (nm)': "Longueur d'onde (nm)" },
      figureFormat: { PNG: "PNG", 'LaTeX (pgfplots)': "LaTeX (pgfplots)", Both: "Les deux" },
    },
    manualEntryLabels: EPS_MANUAL_ENTRY_LABELS_FR,
  },
  'optical-magnitudes-plotter': {
    title: "Traceur de grandeurs optiques",
    outputDescription: "Une figure par grandeur sélectionnée, plus un CSV combiné.",
    inputFiles: ["Sortie de type epsilon.x, partie réelle/imaginaire"],
    paramLabels: {
      ...STYLE_LABELS_FR,
      magnitudes: "Grandeur(s) à tracer",
      xAxis: "Grandeur de l'axe X",
      figureFormat: "Format de figure",
      xRange: "Plage de l'axe X (optionnel — auto si laissé vide ; 100,1000 par défaut pour la longueur d'onde)",
      yRange: "Plage de l'axe Y (optionnel — auto si laissé vide)",
    },
    paramOptions: {
      ...STYLE_OPTIONS_FR,
      magnitudes: {
        'Refractive index': "Indice de réfraction",
        'Extinction coefficient': "Coefficient d'extinction",
        'Reflectivity': "Réflectivité",
        'Absorption coefficient': "Coefficient d'absorption",
        'Energy-loss function': "Fonction de perte d'énergie",
        'Optical conductivity': "Conductivité optique",
      },
      xAxis: { 'Energy (eV)': "Énergie (eV)", 'Wavelength (nm)': "Longueur d'onde (nm)" },
      figureFormat: { PNG: "PNG", 'LaTeX (pgfplots)': "LaTeX (pgfplots)", Both: "Les deux" },
    },
    manualEntryLabels: EPS_MANUAL_ENTRY_LABELS_FR,
  },
  'tauc-plot-extractor': {
    title: "Extracteur de tracé de Tauc / bande interdite",
    outputDescription:
      "Tracé de Tauc avec la valeur de bande interdite ajustée indiquée, valeur et résumé de la fenêtre d'ajustement.",
    inputFiles: [
      "Sortie de type epsilon.x, partie réelle",
      "Sortie de type epsilon.x, partie imaginaire",
    ],
    paramLabels: {
      approach: "Méthode de coupure du pic : les deux peuvent donner des résultats différents (la coupure peut se fixer sur une structure de basse énergie au lieu du vrai seuil), donc les deux sont lancées séparément par défaut",
      transitionType: "Type de transition",
      materialLabel: "Nom du matériau (optionnel, affiché sur la figure)",
      fitWindow: "Fenêtre d'ajustement (plage d'énergie, optionnel — détectée automatiquement si laissée vide)",
      electronicGap: "Bande interdite électronique DFT propre au matériau, en eV (optionnel, mais recommandé — ancre la recherche automatique pour éviter qu'elle ne se verrouille sur la mauvaise caractéristique d'absorption)",
      figureFormat: "Format de figure",
      xRange: "Plage de l'axe X (optionnel — auto si laissé vide)",
      yRange: "Plage de l'axe Y (optionnel — auto si laissé vide)",
    },
    paramOptions: {
      approach: {
        'Both approaches (recommended)': "Les deux méthodes (recommandé)",
        'First approach (no peak-trim)': "Première méthode (sans coupure du pic)",
        'Second approach (peak-trimmed)': "Deuxième méthode (avec coupure du pic)",
      },
      transitionType: { Direct: "Directe", Indirect: "Indirecte" },
      figureFormat: { PNG: "PNG", 'LaTeX (pgfplots)': "LaTeX (pgfplots)", Both: "Les deux" },
    },
    manualEntryLabels: EPS_MANUAL_ENTRY_LABELS_FR,
  },
  'bader-charge-analyzer': {
    title: "Analyseur de charges de Bader",
    outputDescription:
      "Tableau par atome : charge de Bader, charge nette, ionicité (%) et covalence (%) ; résumé par espèce.",
    inputFiles: ["ACF.dat (du code bader)"],
    paramLabels: {
      elementOrder: "Élément par atome, dans l'ordre d'ACF.dat (séparés par des virgules, ex. Zn,Zn,O,O)",
      valenceElectrons: "Électrons de valence par espèce, selon votre pseudopotentiel (ex. Zn:20,O:6)",
      formalCharges: "Charge ionique formelle par espèce (ex. Zn:2,O:-2) — pour le ratio ionicité/covalence",
    },
    manualEntryLabels: {
      acf: "Contenu d'ACF.dat (du code bader) — collez son contenu",
    },
  },
  'hubbard-u-reader': {
    title: "Lecteur du U de Hubbard (réponse linéaire)",
    outputDescription: "Tableau des valeurs de U (et de V, si inter-sites) lues dans la carte HUBBARD.",
    inputFiles: ["Sortie de hp.x (la carte HUBBARD affichée à la fin d'un calcul de réponse linéaire)"],
    paramLabels: {
      atomsOrbitals: "Filtre atome/orbitale (séparés par des virgules, ex. Zn-3d,O-2p ; optionnel, toutes les valeurs de U et V sont affichées si laissé vide)",
    },
    manualEntryLabels: {
      hp: "Sortie de hp.x : la carte HUBBARD et le texte autour",
    },
  },
}

export function categoryName(category, lang) {
  return (lang === 'fr' && CATEGORY_FR[category.id]?.name) || category.name
}

export function categoryDescription(category, lang) {
  return (lang === 'fr' && CATEGORY_FR[category.id]?.description) || category.description
}

export function moduleTitle(module, lang) {
  return (lang === 'fr' && MODULE_FR[module.id]?.title) || module.title
}

export function moduleOutputDescription(module, lang) {
  return (lang === 'fr' && MODULE_FR[module.id]?.outputDescription) || module.outputDescription
}

export function moduleInputFiles(module, lang) {
  const fr = MODULE_FR[module.id]?.inputFiles
  return (lang === 'fr' && fr) || module.inputFiles
}

export function moduleCompareLabel(module, lang) {
  const fr = MODULE_FR[module.id]?.compareLabel
  return (lang === 'fr' && fr) || module.compareLabel
}

export function paramLabel(module, param, lang) {
  const fr = MODULE_FR[module.id]?.paramLabels?.[param.id]
  return (lang === 'fr' && fr) || param.label
}

export function paramOptionLabel(module, param, opt, lang) {
  const fr = MODULE_FR[module.id]?.paramOptions?.[param.id]?.[opt]
  return (lang === 'fr' && fr) || opt
}

// Each file-role label used to be paste-mode-specific ("... — paste its content"), back when
// upload and paste were two separate whole-form modes. Now every slot offers both upload and
// paste, so that suffix is stale -- strip it here once rather than edit every label string.
const PASTE_SUFFIX_RE = / ?— (paste its content|collez son contenu)/i

export function manualEntryLabel(module, fileKey, fallbackLabel, lang) {
  const fr = MODULE_FR[module.id]?.manualEntryLabels?.[fileKey]
  const label = (lang === 'fr' && fr) || fallbackLabel
  return label.replace(PASTE_SUFFIX_RE, '')
}
