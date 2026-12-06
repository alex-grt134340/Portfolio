/* ==========================================================================
   ANIMATION AU SCROLL (INTERSECTION OBSERVER)
   ========================================================================== */
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.soft-skills li, .hard-skills li').forEach(el => {
    el.classList.add('scroll-animate');
    observer.observe(el);
});

/* ==========================================================================
   DICTIONNAIRE DE TRADUCTION (FR / EN)
   ========================================================================== */
const translations = {
    fr: {
        "nav-home": "Accueil",
        "nav-about": "À propos de moi",
        "nav-skills": "Compétences",
        "nav-projects": "Projets",
        "nav-contact": "Contact",

        "hero-title": "Étudiante en développement de jeux vidéo",
        "cv-button": "Télécharger mon CV",

        "about-heading": "À propos",
        "about-intro": "Étudiante passionnée par la création de jeux vidéo.",
        "label-location": "Emplacement :",
        "val-location": "Nîmes, France (ouverte à une mutation)",
        "label-birth": "Naissance :",
        "val-birth": "4 janvier 2005 (21 ans)",
        "label-role": "Rôle :",
        "val-role": "Programmeuse Gameplay / Network",
        "label-specialty": "Spécialité :",
        "val-specialty": "Unity, Network",

        "status-heading": "Ma situation actuelle",
        "status-intro": "Étudiante en programmation spécialisée dans le jeu vidéo.",
        "status-p1": "Actuellement en 4ème et dernière année de programmation dans le jeu vidéo à l'école <strong class=\"tech-accent\">Creajeux</strong> à Nîmes en France.",
        "status-p2": "À la recherche d'un <strong class=\"tech-accent\">stage d'une durée de 3 à 6 mois</strong> dans le domaine de la programmation de jeu vidéo.",

        "about-me-title": "À propos de moi",
        "about-me-lead": "Passionnée par le code et animée par une grande curiosité technique, je me définis comme une développeuse persévérante, toujours désireuse d'apprendre et d'évoluer.",
        "about-me-p1": "Ce parcours m'a permis d'allier créativité et logique mathématique. J'aime particulièrement m'investir dans des projets de jeux vidéo stimulants qui me poussent à sortir de ma zone de confort. Relever des défis complexes est pour moi le meilleur moyen de dépasser mes limits et de concevoir des systèmes dont je suis fière.",
        "about-me-p2": "Mon objectif principal est de concevoir des expériences interactives fluides, immersives et agréables à jouer. Tout ce processus de création de la première ligne de code au résultat final me passionne et me pousse à donner le meilleur de moi-même pour offrir la meilleure expérience possible aux joueurs.",

        "passions-title": "Mes passions",
        "passions-intro": "En dehors de la programmation, mon esprit reste constamment tourné vers la découverte et la création :",
        "passion-games": "<span class=\"passion-tag\">Jeux vidéo</span> : Passionnée de gaming, j'explore tous les genres : du dynamisme compétitif d'<strong>Overwatch</strong> à l'ambiance plus calme de <strong>Cult of the Lamb</strong>.",
        "passion-boardgames": "<span class=\"passion-tag\">Jeux de société</span> : Joueuse régulière de <strong>Magic: The Gathering</strong>, j'apprécie la stratégie et la réflexion autour du deckbuilding.",
        "passion-reading": "<span class=\"passion-tag\">Lecture</span> : Grande dévoreuse de récits, qu'il s'agisse de romans, de bandes dessinées ou de mangas.",
        "passion-creative": "<span class=\"passion-tag\">Créativité</span> : Curieuse d'apprendre dans d'autres domaines artistiques et manuels, je m'intéresse de près à la photographie et à la pâtisserie.",

        "now-title": "Actuellement et après",
        "now-lead": "Je suis actuellement en 4ème et dernière année de spécialisation en programmation de jeux vidéo à l'école <strong class=\"tech-accent\">Creajeux</strong> (Nîmes, France).",
        "now-p1": "Dans le cadre de cette fin de cursus, je consacre mon année à la réalisation de notre <strong>projet de soutenance</strong>, un jalon majeur que nous présenterons devant un jury de professionnels en fin d'année.",

        "now-badge": "Objectif",
        "now-goal": "À la recherche d'un <strong>stage de 3 à 6 mois</strong> pour concrétiser ma formation et intégrer une équipe de développement.",

        "tech-skills-title": "Compétences Techniques",
        "cat-languages": "Langages",
        "cat-engines": "Moteurs, frameworks & services",
        "cat-tools": "Outils de Développement",

        "soft-skills-title": "Savoir-être (Soft Skills)",
        "ss-communication": "Communication",
        "ss-teamwork": "Travail d'équipe",
        "ss-eager": "Soif d'apprendre",
        "ss-feedback": "À l'écoute du feedback",
        "ss-ownership": "Autonomie & Responsabilité",

        "hard-skills-title": "Compétences Métier (Hard Skills)",
        "hs-programming": "Programmation",
        "hs-engines": "Moteurs de jeu",
        "hs-ui": "Interface Utilisateur (UI)",
        "hs-optimization": "Optimisation",
        "hs-debugging": "Débogage",
        "hs-network": "Réseau (Network)",

        "projects-title": "Mes projets",
        "project-projetdesoutenance-title": "Projet de soutenance",
        "project-afterimpact-desc": "Projet de jeu réalisé avec Unity.",
        "project-horrortycoon-desc": "Projet de jeu vidéo réalisé avec Unity.",
        "project-athaza-desc": "Projet de jeu vidéo réalisé avec SFML.",
        "project-portfolio-desc": "Création de mon portfolio personnel.",
        "project-destinyofgobo-desc": "Projet de jeu vidéo.",
        "project-projetdesoutenance-desc": "Projet de soutenance.",
        "project-awakenhim-desc": "Projet de jeu réalisé avec Unity pour une Game Jam.",
        "project-rythme-desc": "Projet de jeu vidéo réalisé avec Unity et FMOD.",
        "puissance-4-desc": "Projet de jeu vidéo réalisé avec Unity.",

        "project-project-date": "Septembre 2026 – en cours",
        "project-portfolio-date": "Juin 2026 – en cours",
        "project-afterimpact-date": "Janvier 2026 – Mai 2026",
        "project-tycoon-date": "Septembre 2025 – Décembre 2025",
        "project-athaza-date": "Janvier 2025 – Mai 2025",
        "project-dg-date": "Janvier 2024 – Mai 2024",
        "project-awakenhim-date": "17 novembre 2026 – 25 novembre 2026",
        "project-rythme-date": "1 semaine",
        "puissance-4-date": "1 semaine",

        "contact-main-title": "Me contacter",

        "contact-subtitle": "Vous pouvez m'envoyer un message directement via ce formulaire ou me retrouver sur les réseaux sociaux :",
        "form-name-label": "Nom / Prénom :",
        "form-name-ph": "Votre nom",
        "form-email-label": "Votre Email :",
        "form-email-ph": "nom@exemple.com",
        "form-subject-label": "Sujet :",
        "form-subject-ph": "Sujet de votre message",
        "form-message-label": "Message :",
        "form-message-ph": "Écrivez votre message ici...",
        "form-submit-btn": "Envoyer le message",

        "contact-email-label": "Email :",
        "contact-linkedin-link": "Mon profil LinkedIn",
        "contact-discord-link": "Mon profil Discord",
        "contact-github-link": "Mon profil GitHub",
        "contact-itchio-link": "Mon profil Itchio",
        
        // Projet After Impact
        "ai-intro": "Jeu de survie développé sur Unity.",
        "ai-overview": "Dans un univers post-apocalyptique, le joueur doit gérer ses ressources et ses constantes vitales pour survivre face aux éléments et au temps qui passe.",
        "ai-itch-btn": "Jouer / Voir sur itch.io",
        "ai-contrib-title": "Mes réalisations techniques",
        "ai-feat-inventory-title": "Gestionnaire d'inventaire",
        "ai-feat-inventory-desc": "Conception du système de stockage, de ramassage, d'utilisation et de gestion de la grille d'inventaire à la the Forest.",
        "ai-feat-inventory-p1": "Grille d'emplacements dynamique avec empilement des objets identiques",
        "ai-feat-inventory-p2": "Ramassage d'objets dans le monde et ajout automatique à l'inventaire",
        "ai-feat-inventory-p3": "Interaction directe (consommer, équiper, jeter) depuis l'interface",
        "ai-feat-inventory-caption": "La grille d'inventaire en jeu",
        "ai-feat-stats-title": "Système d'états et de survie",
        "ai-feat-stats-desc": "Développement de la logique de survie gérant le froid, la faim et la soif en fonction de l'environnement.",
        "ai-feat-stats-p1": "Jauges de faim, de froid et de soif évoluant en temps réel",
        "ai-feat-stats-p2": "Impact direct de l'environnement sur le froid (météo, abri)",
        "ai-feat-stats-p3": "Augementation des différentes jaugent en fonction des actions du joueur (le frois remonte si il est à côté d'un feu)",
        "ai-feat-stats-caption": "Les jauges de survie du joueur",
        "ai-feat-time-title": "Gestion du temps et cycle temporel",
        "ai-feat-time-desc": "Mise en place d'un système jour/nuit relier au cyle visuel.",
        "ai-feat-time-p1": "Horloge de jeu synchronisée avec un cycle jour / nuit",
        "ai-feat-time-p2": "Influence directe de l'heure et du climat sur les mécaniques de survie et les stats du joueur",
        "ai-feat-time-caption": "Le cycle jour / nuit",

        // Athaza
        "at-intro": "Jeu d'extraction et de survie développé avec SFML.",
        "at-overview": "Athaza est un jeu de survie et d’exploration post-apocalyptique. Restez sur vos gardes, car les humains ne sont pas les seules menaces de ce monde.",
        "at-itch-btn": "Jouer / Voir sur itch.io",
        "at-contrib-title": "Mes réalisations techniques",
        "at-feat-QG-title": "Conception et architecture du QG",
        "at-feat-QG-desc": "Création et gestion des mécaniques de la base du joueur.",
        "ai-feat-QG-p1": "Mise en place de l'architecture logicielle pour simplifier l'intégration et le bon fonctionnement des modules de la base",
        "ai-feat-QG-p2": "Développement d'un système de jardinage pour produire des ressources alimentaires et permettre au joueur de se soigner",
        "ai-feat-QG-p3": "Implémentation d'un système d'apparition (spawning) progressif des PNJ dans la base au fil de l'aventure",
        "at-feat-QG-caption": "La base du joueur",
        "at-feat-npc-title": "Comportement et logique des PNJ",
        "at-feat-npc-desc": "Développement des comportements et des logiques pour les différents types de PNJ.",
        "at-feat-npc-p1": "Gestion des différents rôles et types de PNJ présents dans le jeu",
        "at-feat-npc-p2": "Intégration et synchronisation des animations des PNJ",
        "at-feat-npc-p3": "Déclenchement contextuel de leur apparition au bon moment de la partie",
        "at-feat-npc-caption": "Les PNJ en jeu",
        "at-feat-txt-title": "Gestion des textes et des dialogues",
        "at-feat-txt-desc": "Création et gestion des systèmes textuels du jeu.",
        "at-feat-txt-p1": "Mise en place d'un système de tutoriel contextuel réagissant aux actions du joueur",
        "at-feat-txt-p2": "Affichage des messages informatifs et narratifs pour guider l'exploration",
        "at-feat-txt-caption": "Interface textuelle",

        // Horror Tycoon
        "horrortycoon-intro": "Jeu de gestion (tycoon) sur le thème de l'horreur, développé sur Unity pour mobiles.",
        "horrortycoon-overview": "Un jeu inspiré des parcs de type tycoon, revisité dans une ambiance effrayante et immersive.",
        "horrortycoon-itch-btn": "Jouer / Voir sur itch.io",
        "horrortycoon-contrib-title": "Mes réalisations techniques",
        "horrortycoon-feat-shop-title": "Conception de la boutique (Shop)",
        "horrortycoon-feat-shop-desc": "Création et gestion des mécaniques d'achat et de placement.",
        "horrortycoon-feat-shop-p1": "Mise à jour dynamique de la boutique en fonction des fonds du joueur",
        "horrortycoon-feat-shop-p2": "Liaison entre la boutique et les bâtiments pour permettre un retour fluide vers l'écran principal lors de l'achat et du placement",
        "horrortycoon-feat-shop-p3": "Optimisation de l'ergonomie et de la navigation tactile adaptées aux supports mobiles",
        "horrortycoon-feat-shop-caption": "La boutique en jeu",
        "horrortycoon-feat-UI-title": "Interface utilisateur (UI) et statistiques",
        "horrortycoon-feat-UI-desc": "Intégration de l'UI pour transmettre clairement les informations et données du joueur.",
        "horrortycoon-feat-UI-p1": "Mise en place du système d'économie (argent) et d'un indice de popularité du parc basé sur la satisfaction des visiteurs",
        "horrortycoon-feat-UI-p2": "Conception de l'UX pour assurer un suivi visuel clair des performances de la structure",
        "horrortycoon-feat-UI-caption": "Interface utilisateur",

        // Destiny of Gobo
        "dg-intro": "Jeu d'exploration et de combat développé avec SFML.",
        "dg-overview": "Aventure en 2D centrée sur l'exploration de donjons et les combats tactiques.",
        "dg-itch-btn": "Jouer / Voir sur itch.io",
        "dg-contrib-title": "Mes réalisations techniques",
        "dg-feat-inventory-title": "Conception de l'inventaire",
        "dg-feat-inventory-desc": "Création et gestion complète du système d'inventaire.",
        "dg-feat-inventory-p1": "Mise en place d'un inventaire en grille accueillant les objets récupérés en cours de partie",
        "dg-feat-inventory-p2": "Mise à jour en temps réel de l'affichage lors de la suppression ou de l'utilisation d'objets",
        "dg-feat-inventory-caption": "L'inventaire",
        "dg-feat-menu-title": "Menu principal et options",
        "dg-feat-menu-desc": "Implémentation du menu et des paramètres de configuration.",
        "dg-feat-menu-p1": "Création de l'interface visuelle du menu et des écrans d'options",
        "dg-feat-menu-p2": "Intégration d'un système de gestion audio pour contrôler les volumes",
        "dg-feat-menu-p3": "Programmation des interactions et fonctionnalités de chaque bouton",
        "dg-feat-menu-caption": "Menu et options",

        // Projet de soutenance
        "pp-intro": "Développement d’une infrastructure réseau complète et autonome (09/2026 - En cours).",
        "pp-overview": "Ce projet de soutenance vise à concevoir un écosystème backend et multijoueur sur mesure, s'inspirant des solutions cloud gaming professionnelles (type PlayFab) pour offrir une gestion robuste, fluide et temps réel des sessions de jeu.",
        "pp-contrib-title": "Contributions et briques techniques",
        "pp-feat-backend-title": "API Backend",
        "pp-feat-backend-desc": "Architecture d'un service centralisé pour l'authentification et le stockage sécurisé.",
        "pp-realisations-b1": "Développement d'une API robuste sous ASP.NET Core.",
        "pp-realisations-b2": "Gestion sécurisée des profils utilisateurs et authentification par tokens JWT.",
        "pp-realisations-b3": "Centralisation et persistance des données de jeu.",
        "pp-feat-backend-caption": "Architecture de l'API Backend sécurisée",
        "pp-feat-matchmaking-title": "Système de Matchmaking intelligent",
        "pp-feat-matchmaking-desc": "Mise en place d'un service d'arrière-plan asynchrone pour optimiser l'équité des parties.",
        "pp-realisations-m1": "Communication temps réel via SignalR avec des notification instantanée dès qu'une partie est trouvée, éliminant le besoin de requêtes répétitives.",
        "pp-realisations-m2": "Critères basés à la fois sur la latence réseau (ping) et le niveau de compétences (skill-based).",
        "pp-realisations-m3": "Traitement en arrière-plan pour minimiser les temps d'attente.",
        "pp-feat-matchmaking-caption": "Cycle de traitement du matchmaking",
        "pp-feat-lobbies-title": "Gestion des Lobbies & Instances",
        "pp-feat-lobbies-desc": "Orchestration complète du cycle de vie des salons d'attente et des sessions de jeu.",
        "pp-realisations-l1": "Synchronisation en temps réel des salons d'attente (lobbies).",
        "pp-realisations-l2": "Suivi et contrôle du cycle de vie des instances de jeu.",
        "pp-realisations-l3": "Fluidification des transitions entre le menu et la partie active.",
        "pp-feat-lobbies-caption": "Interface de gestion des salons de jeu",
        "pp-feat-chat-title": "Chat Temps Réel (SignalR)",
        "pp-feat-chat-desc": "Intégration d'une messagerie instantanée bidirectionnelle à faible latence.",
        "pp-realisations-c1": "Utilisation de SignalR pour une communication bidirectionnelle instantanée.",
        "pp-realisations-c2": "Optimisation des performances pour réduire la latence au minimum.",
        "pp-realisations-c3": "Intégration fluide au sein de l'infrastructure réseau globale.",
        "pp-feat-chat-caption": "Module de messagerie instantanée",

        // Portfolio
        "portfolio-intro": "Conception et développement de mon site portfolio personnel.",
        "portfolio-overview": "Vitrine interactive présentant mon parcours, mes compétences et mes projets de jeux vidéo, avec un CV téléchargeable et une page de contact.",
        "portfolio-structure": "Le site est organisé en cinq pages : Accueil, À propos, Compétences, Projets et Contact, accessibles depuis une barre de navigation commune.",
        "portfolio-contrib-title": "Réalisations",
        "portfolio-feat-dev-title": "Intégration et design",
        "portfolio-feat-dev-desc": "Création d'un design épuré, responsive et multilingue.",
        "portfolio-feat-dev-p1": "Structure HTML sémantique (header, nav, section) et feuille de style unique partagée par toutes les pages",
        "portfolio-feat-dev-p2": "Typographies Inter et Poppins chargées via Google Fonts, avec preconnect pour accélérer leur affichage",
        "portfolio-feat-dev-p3": "Mise en page responsive pour rester lisible sur ordinateur, tablette et mobile",
        "portfolio-feat-dev-caption": "Le portfolio sur ordinateur et sur mobile",
        "portfolio-feat-theme-title": "Thème clair / sombre",
        "portfolio-feat-theme-desc": "Un bouton dans la navigation change l'apparence de tout le site et mémorise le choix du visiteur.",
        "portfolio-feat-theme-p1": "Choix du thème enregistré dans le localStorage et retrouvé à chaque visite",
        "portfolio-feat-theme-p2": "Script placé dans le head, exécuté avant l'affichage de la page, pour éviter le flash blanc au chargement",
        "portfolio-feat-theme-p3": "Thème piloté par une classe CSS sur la racine du document, donc appliqué à toutes les pages",
        "portfolio-feat-theme-caption": "Thème clair et thème sombre",
        "portfolio-feat-lang-title": "Site bilingue FR / EN",
        "portfolio-feat-lang-desc": "Système de traduction maison : chaque texte est repéré par un attribut data-i18n et remplacé par sa version dans la langue choisie.",
        "portfolio-feat-lang-p1": "Bouton de langue dans la navigation, choix mémorisé d'une page à l'autre",
        "portfolio-feat-lang-p2": "Attribut lang du document mis à jour pour l'accessibilité et le référencement",
        "portfolio-feat-lang-p3": "Contenu masqué le temps de la traduction pour ne pas afficher le français avant l'anglais",
        "portfolio-feat-lang-caption": "Le site en français et en anglais",
        "portfolio-feat-a11y-title": "Accessibilité et bonnes pratiques",
        "portfolio-feat-a11y-desc": "Petites attentions qui rendent le site plus agréable et plus sûr à utiliser.",
        "portfolio-feat-a11y-p1": "Libellés aria-label sur les boutons de thème et de langue",
        "portfolio-feat-a11y-p2": "Dimensions width et height sur la photo de profil pour éviter les décalages de mise en page",
        "portfolio-feat-a11y-p3": "Lien de téléchargement du CV ouvert dans un nouvel onglet avec rel=\"noopener noreferrer\"",
        "portfolio-feat-a11y-caption": "Navigation et boutons du site",

         // Projet Awaken Him
        "ah-intro": "Jeu de plateforme « die-and-retry » réalisé en une semaine pour la Game Jam Fantasia sur le thème « Entre deux ».",
        "ah-overview": "Dans ce jeu de plateforme exigeant (die-and-retry), nous suivons un jeune garçon plongé dans le coma, coincé entre le sommeil profond et le réveil. Pour s'en sortir, il doit traverser 3 niveaux. Sa santé diminue continuellement mais se recharge en récupérant des médicaments, et il doit retrouver 4 souvenirs pour parvenir à se réveiller. Si un passage semble bloqué, il faut utiliser la touche d'interaction pour révéler des plateformes invisibles ou patienter sur certaines d'entre elles pour déclencher leur mouvement.",
        "ah-contrib-title": "Contributions et briques techniques",
        "ah-feat-backend-title": "Programmation des mécaniques de plateformes",
        "ah-feat-backend-desc": "Développement de comportements interactifs pour dynamiser la progression.",
        "ah-realisations-b1": "Création de plateformes disparaissant en alternance à chaque saut du joueur.",
        "ah-realisations-b2": "Implémentation de plateformes invisibles révélées par la touche d'interaction.",
        "ah-realisations-b3": "Conception d'un thermomètre interactif se transformant en plateforme utilisable.",
        "ah-feat-matchmaking-title": "Conception des 3 niveaux (Level Design)",
        "ah-feat-matchmaking-desc": "Intégration des mécaniques de jeu et construction complète de l'expérience.",
        "ah-realisations-m1": "Agencement des plateformes et équilibrage de la difficulté sur les 3 niveaux.",
        "ah-realisations-m2": "Intégration des éléments à collecter (souvenirs, médicaments) et des décors.",
        "ah-realisations-m3": "Création d'énigmes environnementales pour accéder à certains souvenirs.",

        // Projet Rythme & Audio
        "proj-intro": "Jeu de rythme et d'audio adaptatif développé sur Unity avec FMOD.",
        "proj-overview": "Le joueur déclenche des actions au rythme des pastilles colorées pour faire évoluer les scores par piste et moduler dynamiquement le mixage musical (basse, batterie, orgue, guitare et lead) selon la difficulté choisie et la précision de jeu.",
        "proj-itch-btn": "Jouer / Voir sur itch.io",
        "proj-contrib-title": "Mes Réalisations Techniques",
        "proj-feat-score-title": "Gameplay rythmique et gestion des scores",
        "proj-feat-score-desc": "Développement de la détection des frappes, de la progression des pastilles et de l'adaptation des lanes selon la difficulté.",
        "proj-feat-score-p1": "Détection des pastilles (Bleue, Verte, Jaune, Rouge) dans la zone d'action via triggers et Input System",
        "proj-feat-score-p2": "Gain de points (+10) en cas de frappe réussie, pénalité (-10) et feedback visuel en cas d'erreur ou de sortie de zone",
        "proj-feat-score-p3": "Affichage des scores, activation des limites et des couleurs selon les modes Facile, Moyen et Difficile",
        "proj-feat-score-caption": "Détection des pastilles et suivi des scores",
        "proj-feat-audio-title": "Audio adaptatif avec FMOD",
        "proj-feat-audio-desc": "Intégration d'événements FMOD pilotés en temps réel par les scores du joueur pour faire évoluer les couches musicales.",
        "proj-feat-audio-p1": "Gestion de plusieurs variantes par instrument (Basse, Batterie, Orgue, Guitare) ainsi que de la piste Lead et des bruitages de clic",
        "proj-feat-audio-p2": "Ajustement dynamique des volumes selon des paliers de score (0–250, 251–500, 501–750, 751–1000)",
        "proj-feat-audio-p3": "Déclenchement de la piste Lead lorsque les scores actifs atteignent le score maximum, et détection de fin de partie à l'arrêt de la piste",
        "proj-feat-audio-caption": "Mixage musical réactif et écran de victoire",
        "proj-feat-flow-title": "Apparition des pastilles et gestion de la pause",
        "proj-feat-flow-desc": "Architecture centralisée gérant l'instanciation rythmée des éléments, l'état global de la partie et la mise en pause.",
        "proj-feat-flow-p1": "Singleton GameManager conservé entre les scènes pour centraliser scores, entrées, listes et état de victoire",
        "proj-feat-flow-p2": "Génération périodique des pastilles (Spwaner) selon l'intervalle défini et le niveau de difficulté actif",
        "proj-feat-flow-p3": "Suspension synchronisée du mouvement, du spawn et de la lecture FMOD lors de l'ouverture du menu pause",
        "proj-feat-flow-caption": "Gestion du flux de jeu et de la pause",

        // Projet Puissance 4
        "p4-intro": "Jeu de Puissance 4 développé sur Unity avec IA Minimax et rendu 2D / 3D.",
        "p4-overview": "Le joueur peut affronter un autre joueur, défier une IA à différents niveaux de difficulté ou observer deux IA s'affronter sur une grille de 6 lignes par 7 colonnes, avec passage instantané entre l'affichage 2D et l'environnement 3D.",
        "p4-itch-btn": "Jouer / Voir sur itch.io",
        "p4-contrib-title": "Mes Réalisations Techniques",
        "p4-feat-ai-title": "Moteur de jeu et IA Minimax",
        "p4-feat-ai-desc": "Implémentation de la logique de partie, de la détection des alignements et de l'algorithme de décision de l'IA.",
        "p4-feat-ai-p1": "Algorithme Minimax avec élagage alpha-bêta, ordre d'exploration centré et profondeur adaptée à la difficulté (Facile, Moyen, Difficile)",
        "p4-feat-ai-p2": "Fonction d'évaluation statique valorisant la colonne centrale, les alignements potentiels et le blocage des menaces adverses",
        "p4-feat-ai-p3": "Détection des victoires horizontales, verticales et diagonales, gestion du match nul et modes Joueur vs Joueur, Joueur vs IA et IA vs IA",
        "p4-feat-ai-caption": "Partie en cours et logique d'alignement",
        "p4-feat-render-title": "Double rendu 2D / 3D et interactions",
        "p4-feat-render-desc": "Synchronisation d'une grille UI 2D et d'une grille 3D générée dynamiquement avec interaction directe au clic.",
        "p4-feat-render-p1": "Génération procédurale des cubes 3D (6x7) avec espacement configurable et gestion du clic via IPointerClickHandler",
        "p4-feat-render-p2": "Mise à jour simultanée des cases 2D et 3D, suivi du tour actif et mise en surbrillance de la ligne gagnante",
        "p4-feat-render-p3": "Bascule à la volée entre le monde 3D et la grille 2D, ainsi que sélection de colonne via l'index d'élément UI",
        "p4-feat-render-caption": "Synchronisation visuelle 2D / 3D et victoire",
        "p4-feat-settings-title": "Paramétrage des modes et difficultés",
        "p4-feat-settings-desc": "Utilisation d'un ScriptableObject pour séparer la configuration de la partie de la logique d'exécution.",
        "p4-feat-settings-p1": "Asset GameSettings définissant le mode de jeu (PlayerVsPlayer, PlayerVsAI, AIvsAI) et la difficulté (Easy, Medium, Hard)",
        "p4-feat-settings-p2": "Profondeur de recherche ajustée dynamiquement (2, 4 ou 6 coups d'avance) selon le niveau sélectionné",
        "p4-feat-settings-p3": "Délai de réflexion de l'IA géré par coroutine et retour au menu principal via le chargement de scène",
        "p4-feat-settings-caption": "Configuration des modes et niveaux de difficulté",

    },
    en: {
        "nav-home": "Home",
        "nav-about": "About me",
        "nav-skills": "Skills",
        "nav-projects": "Projects",
        "nav-contact": "Contact",

        "hero-title": "Game Development Student",
        "cv-button": "Download my Resume",

        "about-heading": "About",
        "about-intro": "Student passionate about video game creation.",
        "label-location": "Location:",
        "val-location": "Nîmes, France (open to relocation)",
        "label-birth": "Birth:",
        "val-birth": "January 4, 2005 (21 years old)",
        "label-role": "Role:",
        "val-role": "Gameplay / Network Programmer",
        "label-specialty": "Specialty:",
        "val-specialty": "Unity, Network",

        "status-heading": "Current Situation",
        "status-intro": "Student in programming specialized in video games.",
        "status-p1": "Currently in my 4th and final year of video game programming at <strong class=\"tech-accent\">Creajeux</strong> in Nîmes, France.",
        "status-p2": "Looking for a <strong class=\"tech-accent\">3 to 6-month internship</strong> in video game programming.",

        "about-me-title": "About Me",
        "about-me-lead": "Passionate about coding and driven by a strong technical curiosity, I define myself as a persistent developer, always eager to learn and evolve.",
        "about-me-p1": "This journey has allowed me to combine creativity and mathematical logic. I particularly enjoy working on challenging video game projects that push me out of my comfort zone. Overcoming complex technical challenges is the best way for me to exceed my limits and design systems I'm proud of.",
        "about-me-p2": "My main goal is to design smooth, immersive, and enjoyable interactive experiences. The entire creation process, from the first line of code to the final result, fascinates me and drives me to give my best to deliver the best possible player experience.",

        "passions-title": "My Passions",
        "passions-intro": "Outside of programming, my mind remains constantly turned toward discovery and creativity:",
        "passion-games": "<span class=\"passion-tag\">Video Games</span>: Passionate gamer, I explore all genres: from the competitive dynamism of <strong>Overwatch</strong> to the calmer vibe of <strong>Cult of the Lamb</strong>.",
        "passion-boardgames": "<span class=\"passion-tag\">Board Games</span>: Regular player of <strong>Magic: The Gathering</strong>, I enjoy deckbuilding strategy and critical thinking.",
        "passion-reading": "<span class=\"passion-tag\">Reading</span>: Avid story consumer, whether it's novels, comics, or manga.",
        "passion-creative": "<span class=\"passion-tag\">Creativity</span>: Curious to learn in other artistic and manual fields, I'm deeply interested in photography and baking.",

        "now-title": "Current Status & Next Steps",
        "now-lead": "I am currently in my 4th and final year specializing in video game programming at <strong class=\"tech-accent\">Creajeux</strong> school (Nîmes, France).",
        "now-p1": "As part of my final year, I am dedicating my time to our <strong>graduation project</strong>, a major milestone that we will present to a panel of industry professionals at the end of the year.",

        "now-badge": "Goal",
        "now-goal": "Looking for a <strong>3 to 6-month internship</strong> to finalize my education and join a development team.",

        "tech-skills-title": "Technical Skills",
        "cat-languages": "Languages",
        "cat-engines": "Engines, Frameworks & Services",
        "cat-tools": "Development Tools",

        "soft-skills-title": "Soft Skills",
        "ss-communication": "Communication",
        "ss-teamwork": "Teamwork",
        "ss-eager": "Eager to Learn",
        "ss-feedback": "Feedback Driven",
        "ss-ownership": "Ownership",

        "hard-skills-title": "Hard Skills",
        "hs-programming": "Programming",
        "hs-engines": "Game Engines",
        "hs-ui": "UI",
        "hs-optimization": "Optimization",
        "hs-debugging": "Debugging",
        "hs-network": "Network",

        "projects-title": "My Projects",
        "project-projetdesoutenance-title": "Defense Project",
        "project-afterimpact-desc": "Small game built with Unity.",
        "project-horrortycoon-desc": "Video game project developed with Unity.",
        "project-athaza-desc": "Video game project.",
        "project-portfolio-desc": "Creation of my personal portfolio.",
        "project-destinyofgobo-desc": "Video game project.",
        "project-projetdesoutenance-desc": "Defense project.",
        "project-awakenhim-desc": "Game project built with Unity for a Game Jam.",
        "project-rythme-desc": "Video game project made with Unity and FMOD.",
        "puissance-4-desc": "Video game project made with Unity.",

        "project-project-date": "September 2026 – ongoing",
        "project-portfolio-date": "June 2026 – ongoing",
        "project-afterimpact-date": "January 2026 – May 2026",
        "project-tycoon-date": "September 2025 – December 2025",
        "project-athaza-date": "January 2025 – May 2025",
        "project-dg-date": "January 2024 – May 2024",
        "project-awakenhim-date": "November 17, 2026 – November 25, 2026",
        "project-rythme-date": "1 week",
        "puissance-4-date": "1 week",

        "contact-main-title": "Contact Me",

        "contact-subtitle": "You can send me a message directly through this form or find me on social media:",
        "form-name-label": "Full Name:",
        "form-name-ph": "Your name",
        "form-email-label": "Your Email:",
        "form-email-ph": "name@example.com",
        "form-subject-label": "Subject:",
        "form-subject-ph": "Subject of your message",
        "form-message-label": "Message:",
        "form-message-ph": "Write your message here...",
        "form-submit-btn": "Send Message",

        "contact-email-label": "Email:",
        "contact-linkedin-link": "My LinkedIn profile",
        "contact-discord-link": "My Discord profile",
        "contact-github-link": "My GitHub profile",
        "contact-itchio-link" : "My Itchio profile",

        // Project After Impact
        "ai-intro": "Survival game developed with Unity.",
        "ai-overview": "In a post-apocalyptic world, players must manage their resources and vital stats to survive against the elements and passing time.",
        "ai-itch-btn": "Play / View on itch.io",
        "ai-contrib-title": "My Technical Contributions",
        "ai-feat-inventory-title": "Inventory System",
        "ai-feat-inventory-desc": "Designed storage, item pickup, usage, and grid inventory management inspired by The Forest.",
        "ai-feat-inventory-p1": "Dynamic slot grid system with stacking for identical items",
        "ai-feat-inventory-p2": "In-world item pickup with automatic addition to the inventory",
        "ai-feat-inventory-p3": "Direct interaction (consume, equip, drop) straight from the interface",
        "ai-feat-inventory-caption": "In-game inventory grid",
        "ai-feat-stats-title": "Player Status & Survival System",
        "ai-feat-stats-desc": "Developed survival logic managing cold, hunger, and thirst based on environmental conditions.",
        "ai-feat-stats-p1": "Hunger, cold, and thirst meters evolving in real time",
        "ai-feat-stats-p2": "Direct environmental impact on cold exposure (weather conditions, shelter)",
        "ai-feat-stats-p3": "Restoration of survival meters through player interactions (e.g. warmth recovers near a campfire)",
        "ai-feat-stats-caption": "Player survival meters",
        "ai-feat-time-title": "Time & Day/Night Cycle Management",
        "ai-feat-time-desc": "Implemented a day/night system linked to the visual day cycle.",
        "ai-feat-time-p1": "In-game clock synchronized with a day/night cycle",
        "ai-feat-time-p2": "Direct influence of time of day and weather on survival mechanics and player stats",
        "ai-feat-time-caption": "Day / Night cycle",

        // Athaza
        "at-intro": "Survival and extraction game developed with SFML.",
        "at-overview": "Athaza is a post-apocalyptic survival and exploration game. Keep your friends close, because humans aren't the only creatures roaming this world.",
        "at-itch-btn": "Play / View on itch.io",
        "at-contrib-title": "My Technical Contributions",
        "at-feat-QG-title": "HQ Architecture & Design",
        "at-feat-QG-desc": "Creation and management of the base mechanics.",
        "at-feat-QG-p1": "Engineered the base system at code level to streamline the integration of various HQ modules smoothly",
        "at-feat-QG-p2": "Implemented a gardening system allowing players to produce food for sustenance and healing",
        "at-feat-QG-p3": "Developed NPC spawning mechanics inside the base that progress alongside the game",
        "at-feat-QG-caption": "The HQ base",
        "at-feat-npc-title": "NPC Behavior & Logic",
        "at-feat-npc-desc": "Development of behavioral logic for various non-player characters.",
        "at-feat-npc-p1": "Management of different NPC roles and types within the game",
        "at-feat-npc-p2": "Integration and synchronization of NPC animations",
        "at-feat-npc-p3": "Contextual spawning triggered at the right moments in the game progression",
        "at-feat-npc-caption": "The NPCs",
        "at-feat-txt-title": "Text & Dialogue Management",
        "at-feat-txt-desc": "Creation and management of in-game text systems.",
        "at-feat-txt-p1": "Implemented a contextual tutorial text system triggered by player actions",
        "at-feat-txt-p2": "Displayed narrative and informative messages to guide the player's journey",
        "at-feat-txt-caption": "Text systems",

        // Horror Tycoon
        "horrortycoon-intro": "Horror-themed tycoon game developed with Unity for mobile devices.",
        "horrortycoon-overview": "A park-management game inspired by tycoon classics, wrapped in a spooky, chilling atmosphere.",
        "horrortycoon-itch-btn": "Play / View on itch.io",
        "horrortycoon-contrib-title": "My Technical Contributions",
        "horrortycoon-feat-shop-title": "Shop System Design",
        "horrortycoon-feat-shop-desc": "Creation and management of shop and purchase mechanics.",
        "horrortycoon-feat-shop-p1": "Dynamic shop updates based on the player's current funds",
        "horrortycoon-feat-shop-p2": "Connected the shop to in-game structures to smoothly return to the main screen upon purchasing and placing objects",
        "horrortycoon-feat-shop-p3": "Optimized navigation and UI ergonomics tailored for mobile touch controls",
        "horrortycoon-feat-shop-caption": "The shop interface",
        "horrortycoon-feat-UI-title": "UI & Statistics Integration",
        "horrortycoon-feat-UI-desc": "Added interface elements to convey crucial player indicators and metrics.",
        "horrortycoon-feat-UI-p1": "Implemented an economy system and park popularity rating based on visitor satisfaction",
        "horrortycoon-feat-UI-p2": "Designed clear UX layouts to help players monitor their performance data easily",
        "horrortycoon-feat-UI-caption": "User Interface",

        // Destiny of Gobo
        "dg-intro": "Exploration and combat game built with SFML.",
        "dg-overview": "A 2D adventure focused on dungeon exploration and combat mechanics.",
        "dg-itch-btn": "Play / View on itch.io",
        "dg-contrib-title": "My Technical Contributions",
        "dg-feat-inventory-title": "Inventory System Design",
        "dg-feat-inventory-desc": "Creation and full management of the inventory system.",
        "dg-feat-inventory-p1": "Grid-based inventory system storing collected items seamlessly",
        "dg-feat-inventory-p2": "Real-time UI updates when items are removed or consumed",
        "dg-feat-inventory-caption": "The inventory",
        "dg-feat-menu-title": "Main Menu & Options Integration",
        "dg-feat-menu-desc": "Implementation of game options and main menu mechanics.",
        "dg-feat-menu-p1": "Creation of visual elements for the menu and configuration screens",
        "dg-feat-menu-p2": "Integration of an audio management system to control volume levels",
        "dg-feat-menu-p3": "Programming interactive button functionality across all menus",
        "dg-feat-menu-caption": "Menu / Options",

        // defense Project
        "pp-intro": "Development of a complete and autonomous network infrastructure (09/2026 - Present).",
        "pp-overview": "This thesis project aims to design a custom backend and multiplayer ecosystem inspired by professional cloud gaming solutions (like PlayFab) to provide robust, seamless, and real-time game session management.",
        "pp-contrib-title": "Contributions and Technical Components",
        "pp-feat-backend-title": "Backend API",
        "pp-feat-backend-desc": "Architecture of a centralized service for authentication and secure data storage.",
        "pp-realisations-b1": "Development of a robust API using ASP.NET Core.",
        "pp-realisations-b2": "Secure user profile management and JWT token authentication.",
        "pp-realisations-b3": "Centralization and persistence of game data.",
        "pp-feat-backend-caption": "Secure Backend API Architecture",
        "pp-feat-matchmaking-title": "Smart Matchmaking System",
        "pp-feat-matchmaking-desc": "Implementation of an asynchronous background service to optimize match fairness.",
        "pp-realisations-m1": "Real-time communication via SignalR with instant notifications as soon as a match is found, eliminating the need for polling.",
        "pp-realisations-m2": "Criteria based on both network latency (ping) and skill levels (skill-based).",
        "pp-realisations-m3": "Background processing to minimize queue wait times.",
        "pp-feat-matchmaking-caption": "Matchmaking processing cycle",
        "pp-feat-lobbies-title": "Lobbies & Instances Management",
        "pp-feat-lobbies-desc": "Complete orchestration of the lifecycle of waiting rooms and game sessions.",
        "pp-realisations-l1": "Real-time synchronization of waiting lobbies.",
        "pp-realisations-l2": "Tracking and control of game instance lifecycles.",
        "pp-realisations-l3": "Smoothing transitions between menus and active gameplay.",
        "pp-feat-lobbies-caption": "Game lobby management interface",
        "pp-feat-chat-title": "Real-time Chat (SignalR)",
        "pp-feat-chat-desc": "Integration of a low-latency bidirectional instant messaging system.",
        "pp-realisations-c1": "Using SignalR for instant bidirectional communication.",
        "pp-realisations-c2": "Performance optimization to keep latency to a minimum.",
        "pp-realisations-c3": "Seamless integration within the overall network infrastructure.",
        "pp-feat-chat-caption": "Instant messaging module",

        // Portfolio
        "portfolio-intro": "Design and development of my personal portfolio website.",
        "portfolio-overview": "An interactive showcase of my background, skills and video game projects, with a downloadable résumé and a contact page.",
        "portfolio-structure": "The site has five pages: Home, About, Skills, Projects and Contact, all reachable from a shared navigation bar.",
        "portfolio-contrib-title": "Achievements",
        "portfolio-feat-dev-title": "Integration and design",
        "portfolio-feat-dev-desc": "A clean, responsive, multilingual design.",
        "portfolio-feat-dev-p1": "Semantic HTML structure (header, nav, section) and a single stylesheet shared by every page",
        "portfolio-feat-dev-p2": "Inter and Poppins typefaces loaded through Google Fonts, with preconnect to speed up rendering",
        "portfolio-feat-dev-p3": "Responsive layout that stays readable on desktop, tablet and mobile",
        "portfolio-feat-dev-caption": "The portfolio on desktop and mobile",
        "portfolio-feat-theme-title": "Light / dark theme",
        "portfolio-feat-theme-desc": "A button in the navigation switches the look of the whole site and remembers the visitor's choice.",
        "portfolio-feat-theme-p1": "Theme choice saved in localStorage and restored on every visit",
        "portfolio-feat-theme-p2": "Script placed in the head and run before the page is displayed, to avoid a white flash on load",
        "portfolio-feat-theme-p3": "Theme driven by a CSS class on the document root, so it applies to every page",
        "portfolio-feat-theme-caption": "Light theme and dark theme",
        "portfolio-feat-lang-title": "Bilingual site FR / EN",
        "portfolio-feat-lang-desc": "A custom translation system: each text is tagged with a data-i18n attribute and replaced by its version in the chosen language.",
        "portfolio-feat-lang-p1": "Language button in the navigation, choice remembered from page to page",
        "portfolio-feat-lang-p2": "Document lang attribute updated for accessibility and SEO",
        "portfolio-feat-lang-p3": "Content hidden while translating, so French is never shown before the English text",
        "portfolio-feat-lang-caption": "The site in French and in English",
        "portfolio-feat-a11y-title": "Accessibility and good practices",
        "portfolio-feat-a11y-desc": "Small details that make the site nicer and safer to use.",
        "portfolio-feat-a11y-p1": "aria-label on the theme and language buttons",
        "portfolio-feat-a11y-p2": "width and height set on the profile photo to prevent layout shifts",
        "portfolio-feat-a11y-p3": "Résumé download link opens in a new tab with rel=\"noopener noreferrer\"",
        "portfolio-feat-a11y-caption": "Site navigation and buttons",

        // Awaken Him Project
        "ah-intro": "A die-and-retry platformer created in one week for the Fantasia Game Jam on the theme \"In Between\".",
        "ah-overview": "In this challenging die-and-retry platformer, we follow a young boy who has fallen into a coma, caught between deep sleep and waking up. To escape, he must progress through 3 levels. His health decreases over time and recharges by collecting medicine, and he must find 4 memories to finally wake up. If a path seems blocked, use the interact key to reveal invisible platforms or wait a moment on certain platforms to trigger their movement.",
        "ah-contrib-title": "Contributions & Technical Features",
        "ah-feat-backend-title": "Platform Mechanics Programming",
        "ah-feat-backend-desc": "Development of interactive behaviors to make progression more dynamic.",
        "ah-realisations-b1": "Created platforms that alternate between appearing and disappearing with each player jump.",
        "ah-realisations-b2": "Implemented invisible platforms revealed using the interact key.",
        "ah-realisations-b3": "Designed an interactive thermometer that transforms into a usable platform.",
        "ah-feat-matchmaking-title": "3-Level Design (Level Design)",
        "ah-feat-matchmaking-desc": "Integration of gameplay mechanics and full construction of the player experience.",
        "ah-realisations-m1": "Arranged platforms and balanced difficulty across all 3 levels.",
        "ah-realisations-m2": "Integrated collectibles (memories, medicine) and environmental visuals.",
        "ah-realisations-m3": "Created environmental puzzles to reach specific memories.",

        // Rhythm & Audio Project
        "proj-intro": "Rhythm and adaptive audio game developed in Unity with FMOD.",
        "proj-overview": "The player triggers actions in time with colored notes to build scores per track and dynamically modulate the musical mix (bass, drums, organ, guitar, and lead) based on the selected difficulty and accuracy.",
        "proj-itch-btn": "Play / View on itch.io",
        "proj-contrib-title": "Technical Contributions",
        "proj-feat-score-title": "Rhythm Gameplay and Score Management",
        "proj-feat-score-desc": "Development of hit detection, note movement, and lane adaptation according to difficulty.",
        "proj-feat-score-p1": "Detection of notes (Blue, Green, Yellow, Red) in the hit zone using triggers and the Input System",
        "proj-feat-score-p2": "+10 points on successful hits, -10 penalty and visual feedback on misses or when notes exit the zone",
        "proj-feat-score-p3": "Score display, lane limits, and color activation across Easy, Medium, and Hard modes",
        "proj-feat-score-caption": "Note detection and score tracking",
        "proj-feat-audio-title": "Adaptive Audio with FMOD",
        "proj-feat-audio-desc": "Integration of FMOD events driven in real time by player scores to evolve musical layers.",
        "proj-feat-audio-p1": "Management of multiple variations per instrument (Bass, Drums, Organ, Guitar) along with the Lead track and click sound effects",
        "proj-feat-audio-p2": "Dynamic volume adjustments across score tiers (0–250, 251–500, 501–750, 751–1000)",
        "proj-feat-audio-p3": "Lead track activation when active scores reach maximum score, and end-of-game detection when the track stops",
        "proj-feat-audio-caption": "Reactive music mix and victory screen",
        "proj-feat-flow-title": "Note Spawning and Pause Management",
        "proj-feat-flow-desc": "Centralized architecture handling timed spawning, global game state, and pausing.",
        "proj-feat-flow-p1": "GameManager singleton persisted across scenes to centralize scores, inputs, object lists, and victory state",
        "proj-feat-flow-p2": "Periodic note spawning (Spwaner) based on the configured interval and active difficulty level",
        "proj-feat-flow-p3": "Synchronized suspension of note movement, spawning, and FMOD playback when opening the pause menu",
        "proj-feat-flow-caption": "Game flow and pause management",

        // Connect Four Project
        "p4-intro": "Connect Four game developed in Unity with Minimax AI and 2D / 3D rendering.",
        "p4-overview": "Players can face another player, challenge an AI across multiple difficulty levels, or watch two AIs compete on a 6x7 grid, with instant switching between the 2D view and the 3D environment.",
        "p4-itch-btn": "Play / View on itch.io",
        "p4-contrib-title": "Technical Contributions",
        "p4-feat-ai-title": "Game Engine and Minimax AI",
        "p4-feat-ai-desc": "Implementation of match logic, line detection, and the AI decision algorithm.",
        "p4-feat-ai-p1": "Minimax algorithm with alpha-beta pruning, center-first search order, and depth scaled by difficulty (Easy, Medium, Hard)",
        "p4-feat-ai-p2": "Static evaluation function rewarding the center column, potential lines, and blocking opponent threats",
        "p4-feat-ai-p3": "Horizontal, vertical, and diagonal win detection, draw handling, and Player vs Player, Player vs AI, and AI vs AI modes",
        "p4-feat-ai-caption": "Match in progress and alignment logic",
        "p4-feat-render-title": "Dual 2D / 3D Rendering and Interactions",
        "p4-feat-render-desc": "Synchronization of a 2D UI grid and a dynamically generated 3D grid with direct click interaction.",
        "p4-feat-render-p1": "Procedural 3D cube generation (6x7) with configurable spacing and click handling via IPointerClickHandler",
        "p4-feat-render-p2": "Simultaneous updates of 2D and 3D cells, active turn tracking, and winning line highlighting",
        "p4-feat-render-p3": "On-the-fly switching between the 3D world and the 2D grid, plus column selection via UI sibling index",
        "p4-feat-render-caption": "2D / 3D visual sync and win state",
        "p4-feat-settings-title": "Mode and Difficulty Configuration",
        "p4-feat-settings-desc": "Use of a ScriptableObject to separate match configuration from execution logic.",
        "p4-feat-settings-p1": "GameSettings asset defining game mode (PlayerVsPlayer, PlayerVsAI, AIvsAI) and difficulty (Easy, Medium, Hard)",
        "p4-feat-settings-p2": "Search depth dynamically adjusted (2, 4, or 6 plies ahead) based on the selected difficulty",
        "p4-feat-settings-p3": "AI thinking delay handled via coroutine and return to main menu through scene loading",
        "p4-feat-settings-caption": "Game modes and difficulty settings",
    }
};

/* ==========================================================================
   LOGIQUE DOM & ÉVÉNEMENTS
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {

    /* --- GESTION DU THÈME --- */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');

    if (themeToggleBtn && themeIcon) {
        const isDark = document.body.classList.contains('dark-theme') || document.documentElement.classList.contains('dark-theme');
        themeIcon.textContent = isDark ? '☀️' : '🌙';

        themeToggleBtn.addEventListener('click', () => {
            const nowDark = document.body.classList.toggle('dark-theme');
            document.documentElement.classList.toggle('dark-theme', nowDark);

            themeIcon.textContent = nowDark ? '☀️' : '🌙';
            localStorage.setItem('theme', nowDark ? 'dark' : 'light');
        });
    }

    /* --- GESTION DE LA LANGUE --- */
    const langToggleBtn = document.getElementById('lang-toggle');
    const langText = document.getElementById('lang-text');
    let currentLang = localStorage.getItem('lang') || 'fr';

    function updateLanguage(lang) {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                element.innerHTML = translations[lang][key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                element.placeholder = translations[lang][key];
            }
        });

        if (langText) {
            langText.textContent = lang === 'fr' ? 'EN' : 'FR';
        }

        document.documentElement.lang = lang;
        localStorage.setItem('lang', lang);

        document.documentElement.classList.remove('i18n-loading');
    }

    updateLanguage(currentLang);

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            currentLang = currentLang === 'fr' ? 'en' : 'fr';
            updateLanguage(currentLang);
        });
    }
});