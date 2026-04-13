export const locales = ["en", "fr"] as const;

export type Locale = (typeof locales)[number];

export type NavItem = {
  href: string;
  label: string;
};

export type HeroStat = {
  value: string;
  label: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  period: string;
  valueProp: string;
  summary: string;
  problem: string;
  approach: string;
  impact: string[];
  stack: string[];
};

export type TimelineEntry = {
  title: string;
  place: string;
  period: string;
  summary: string;
  tags: string[];
};

export type PatternDemoCard = {
  title: string;
  category: "Frontend" | "Backend" | "Project";
  description: string;
  stack: string[];
  setup: string;
  productionNotes: string;
  performanceNotes: string;
  codeSnippet: string;
};

type HomeContent = {
  eyebrow: string;
  headline: string;
  supporting: string;
  ctaPrimary: string;
  ctaSecondary: string;
  stats: HeroStat[];
  skillsTitle: string;
  skillsIntro: string;
  projectsTitle: string;
  caseStudiesIntro: string;
  caseStudiesCta: string;
  philosophyTitle: string;
  philosophyIntro: string;
  philosophyPoints: string[];
  engineeringTitle: string;
  engineeringIntro: string;
  engineeringCta: string;
  blogTitle: string;
  blogIntro: string;
  blogCta: string;
  recruiterTitle: string;
  recruiterText: string;
  recruiterMeta: string;
  recruiterCtas: {
    hire: string;
    download: string;
  };
};

type PageLabels = {
  home: string;
  about: string;
  projects: string;
  engineering: string;
  blog: string;
  contact: string;
  languageLabel: string;
  availability: string;
  recruiterBadge: string;
  projectsEyebrow: string;
  engineeringEyebrow: string;
  blogEyebrow: string;
  contactEyebrow: string;
  skillsEyebrow: string;
};

type SeoContent = {
  siteTitle: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
};

type SiteCopy = {
  localeLabel: string;
  switchTo: string;
  role: string;
  positioning: string;
  shortBio: string;
  availability: string;
  contactPositioning: string;
  nav: NavItem[];
  labels: PageLabels;
  home: HomeContent;
  seo: SeoContent;
};

export const siteProfile = {
  name: "Nour El Isslem Hermassi",
  email: "hermassinourelisslem@gmail.com",
  phone: "+216 56 432 049",
  siteUrl: "https://example.com",
  location: "Tunisia",
  availabilityStatus: "Open to junior developer roles, internships, and remote opportunities",
  cvPaths: {
    en: "/nour-hermassi-cv.pdf",
    fr: "/nour-hermassi-cv.pdf",
  },
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/nour-el-isslem-hermassi/",
    email: "mailto:hermassinourelisslem@gmail.com",
  },
};

export const siteCopy: Record<Locale, SiteCopy> = {
  en: {
    localeLabel: "English",
    switchTo: "Francais",
    role: "Junior Full-Stack Developer",
    positioning: "Junior developer focused on web applications, REST APIs, and practical product delivery",
    shortBio:
      "Junior software developer with training in software engineering and information systems, internship experience in Angular and Spring Boot, and hands-on work across frontend, backend, and data basics.",
    availability: "Open to junior software roles, internships, and remote collaboration",
    contactPositioning:
      "Best aligned with junior full-stack, frontend, backend, and software engineering opportunities where learning, teamwork, and execution matter.",
    nav: [
      { href: "", label: "Home" },
      { href: "/about", label: "About" },
      { href: "/projects", label: "Projects" },
      { href: "/contact", label: "Contact" },
    ],
    labels: {
      home: "Home",
      about: "About",
      projects: "Projects",
      engineering: "Skills",
      blog: "Learning",
      contact: "Contact",
      languageLabel: "Language",
      availability: "Availability",
      recruiterBadge: "Junior developer profile",
      projectsEyebrow: "Selected work",
      engineeringEyebrow: "Skills and tools",
      blogEyebrow: "Learning and certifications",
      contactEyebrow: "Get in touch",
      skillsEyebrow: "Core stack",
    },
    home: {
      eyebrow: "Junior software developer",
      headline: "Building useful web products with a strong full-stack foundation.",
      supporting:
        "I am a junior developer from Tunisia with internship experience, academic software engineering training, and practical projects in Angular, Spring Boot, ASP.NET, React, and data-oriented Python.",
      ctaPrimary: "View projects",
      ctaSecondary: "See skills",
      stats: [
        { value: "2025", label: "Software engineering graduate" },
        { value: "3+", label: "Certifications and training programs" },
        { value: "10+", label: "Tools and frameworks used" },
      ],
      skillsTitle: "A practical stack for junior full-stack work",
      skillsIntro:
        "My background combines web development, REST APIs, relational databases, cloud basics, and teamwork experience through internships, training, and student activities.",
      projectsTitle: "Projects and hands-on experience",
      caseStudiesIntro:
        "A small selection of the work that best reflects my current level: internship delivery, personal web projects, and collaborative technical activities.",
      caseStudiesCta: "All projects",
      philosophyTitle: "What I want to bring to a team",
      philosophyIntro:
        "As a junior developer, I focus on being reliable, learning quickly, writing clear code, and contributing well in a collaborative environment.",
      philosophyPoints: [
        "Build features with clear structure before chasing unnecessary complexity.",
        "Stay open to feedback and use it to improve both code quality and communication.",
        "Prefer practical solutions that solve the user problem and are easy to maintain.",
      ],
      engineeringTitle: "Skills, tools, and technical focus",
      engineeringIntro:
        "My current focus is full-stack web development with solid fundamentals in frontend, backend, databases, and API-driven systems.",
      engineeringCta: "View skills",
      blogTitle: "Learning, certifications, and extra training",
      blogIntro:
        "Beyond coursework, I have built skills through bootcamps, language training, and programs focused on digital and professional growth.",
      blogCta: "View learning",
      recruiterTitle: "Looking for a junior developer who can keep learning fast and deliver clean work.",
      recruiterText:
        "I am looking for junior software development opportunities where I can contribute to real products, improve my engineering skills, and grow inside a supportive team.",
      recruiterMeta: "Based in Tunisia and available for internships, junior roles, and remote collaboration.",
      recruiterCtas: {
        hire: "Email me",
        download: "Download CV",
      },
    },
    seo: {
      siteTitle: "Nour El Isslem Hermassi | Junior Full-Stack Developer",
      titleTemplate: "%s | Nour El Isslem Hermassi",
      description:
        "Junior full-stack developer portfolio featuring software engineering education, internship experience, personal web projects, and skills in Angular, Spring Boot, React, ASP.NET, Python, and SQL.",
      keywords: [
        "Junior Full Stack Developer",
        "Angular Developer",
        "Spring Boot Developer",
        "React Junior Developer",
        "Software Engineering Portfolio",
      ],
    },
  },
  fr: {
    localeLabel: "Francais",
    switchTo: "English",
    role: "Developpeur Full-Stack Junior",
    positioning: "Profil junior axe sur les applications web, les API REST et une execution claire",
    shortBio:
      "Developpeur logiciel junior avec une formation en genie logiciel et systemes d'information, une experience de stage en Angular et Spring Boot, et des projets pratiques en frontend, backend et data.",
    availability: "Ouvert aux stages, postes junior et opportunites a distance",
    contactPositioning:
      "Profil adapte aux opportunites junior en full-stack, frontend, backend et developpement logiciel dans un environnement d'apprentissage et de collaboration.",
    nav: [
      { href: "", label: "Accueil" },
      { href: "/about", label: "A propos" },
      { href: "/projects", label: "Projets" },
      { href: "/contact", label: "Contact" },
    ],
    labels: {
      home: "Accueil",
      about: "A propos",
      projects: "Projets",
      engineering: "Competences",
      blog: "Formations",
      contact: "Contact",
      languageLabel: "Langue",
      availability: "Disponibilite",
      recruiterBadge: "Profil developpeur junior",
      projectsEyebrow: "Travaux selectionnes",
      engineeringEyebrow: "Competences et outils",
      blogEyebrow: "Formations et certifications",
      contactEyebrow: "Prendre contact",
      skillsEyebrow: "Stack principal",
    },
    home: {
      eyebrow: "Developpeur logiciel junior",
      headline: "Construire des produits web utiles avec une base full-stack solide.",
      supporting:
        "Je suis un developpeur junior base en Tunisie avec une experience de stage, une formation en genie logiciel et des projets pratiques en Angular, Spring Boot, ASP.NET, React et Python.",
      ctaPrimary: "Voir les projets",
      ctaSecondary: "Voir les competences",
      stats: [
        { value: "2025", label: "Diplome en genie logiciel" },
        { value: "3+", label: "Certifications et formations" },
        { value: "10+", label: "Outils et frameworks pratiques" },
      ],
      skillsTitle: "Une stack pratique pour un profil full-stack junior",
      skillsIntro:
        "Mon parcours combine developpement web, API REST, bases de donnees, notions cloud et travail en equipe a travers les stages, formations et activites associatives.",
      projectsTitle: "Projets et experience pratique",
      caseStudiesIntro:
        "Une selection de travaux qui representent bien mon niveau actuel : stage, projet personnel web et activites techniques en equipe.",
      caseStudiesCta: "Tous les projets",
      philosophyTitle: "Ce que je veux apporter a une equipe",
      philosophyIntro:
        "En tant que developpeur junior, je cherche a etre fiable, a apprendre vite, a ecrire un code clair et a bien collaborer avec l'equipe.",
      philosophyPoints: [
        "Construire des fonctionnalites simples et bien structurees avant d'ajouter de la complexite.",
        "Accepter le feedback et l'utiliser pour progresser en technique et en communication.",
        "Choisir des solutions pratiques, utiles pour l'utilisateur et faciles a maintenir.",
      ],
      engineeringTitle: "Competences, outils et focus technique",
      engineeringIntro:
        "Mon focus actuel est le developpement web full-stack avec de bonnes bases en frontend, backend, bases de donnees et systemes bases sur des API.",
      engineeringCta: "Voir les competences",
      blogTitle: "Formations, certifications et apprentissage complementaire",
      blogIntro:
        "En plus de ma formation universitaire, j'ai developpe mes competences a travers des bootcamps, des formations en langues et des programmes de developpement digital.",
      blogCta: "Voir les formations",
      recruiterTitle: "A la recherche d'une opportunite junior pour apprendre vite et livrer un travail propre.",
      recruiterText:
        "Je recherche des opportunites en developpement logiciel junior pour contribuer a des projets reels, renforcer mes competences et evoluer dans une equipe serieuse.",
      recruiterMeta: "Base en Tunisie et disponible pour les stages, les postes junior et la collaboration a distance.",
      recruiterCtas: {
        hire: "M'ecrire",
        download: "Telecharger le CV",
      },
    },
    seo: {
      siteTitle: "Nour El Isslem Hermassi | Developpeur Full-Stack Junior",
      titleTemplate: "%s | Nour El Isslem Hermassi",
      description:
        "Portfolio de developpeur full-stack junior avec formation en genie logiciel, experience de stage, projets web personnels et competences en Angular, Spring Boot, React, ASP.NET, Python et SQL.",
      keywords: [
        "Developpeur Full Stack Junior",
        "Portfolio Genie Logiciel",
        "Developpeur Angular Junior",
        "Developpeur Spring Boot",
        "Projet Web Junior",
      ],
    },
  },
};

export const skillGroups: Record<Locale, SkillGroup[]> = {
  en: [
    {
      title: "Languages",
      items: ["Java", "C#", "JavaScript", "TypeScript", "Python", "SQL"],
    },
    {
      title: "Frameworks",
      items: ["Angular", "React", "Vue.js", "Spring Boot", "Express.js", "ASP.NET"],
    },
    {
      title: "Tools and DevOps",
      items: ["Docker", "Git", "GitHub", "GitLab", "Jira", "Postman"],
    },
    {
      title: "Data and cloud basics",
      items: ["MySQL", "PostgreSQL", "MongoDB", "AWS", "Azure", "Google Cloud"],
    },
  ],
  fr: [
    {
      title: "Langages",
      items: ["Java", "C#", "JavaScript", "TypeScript", "Python", "SQL"],
    },
    {
      title: "Frameworks",
      items: ["Angular", "React", "Vue.js", "Spring Boot", "Express.js", "ASP.NET"],
    },
    {
      title: "Outils et DevOps",
      items: ["Docker", "Git", "GitHub", "GitLab", "Jira", "Postman"],
    },
    {
      title: "Data et cloud",
      items: ["MySQL", "PostgreSQL", "MongoDB", "AWS", "Azure", "Google Cloud"],
    },
  ],
};

export const caseStudies: Record<Locale, CaseStudy[]> = {
  en: [
    {
      slug: "qatar-airways-ndc",
      title: "Qatar Airways NDC Solution",
      category: "Final internship project",
      period: "Jan 2025 - Jun 2025",
      valueProp: "Built an airline booking-related solution using Angular, Spring Boot, and REST APIs during my final internship at Worldsoft Group.",
      summary:
        "This internship focused on designing and developing an NDC-based solution for Qatar Airways. The work gave me practical exposure to frontend and backend collaboration, API integration, and building a real business-oriented product.",
      problem:
        "The project needed a structured web solution capable of connecting reservation services and supporting clear communication between frontend and backend layers.",
      approach:
        "I worked with Angular on the frontend and Spring Boot on the backend, connecting services through REST APIs and focusing on clean integration between the two sides of the application.",
      impact: [
        "Strengthened my hands-on experience with Angular and Spring Boot in a real internship context.",
        "Improved my understanding of REST API integration and full-stack feature delivery.",
        "Helped me move from academic projects to more business-oriented application work.",
      ],
      stack: ["Angular", "Spring Boot", "REST API", "Java", "TypeScript"],
    },
    {
      slug: "flowers-coffee-ecommerce",
      title: "Flowers and Coffee E-commerce Store",
      category: "Personal project",
      period: "Personal work",
      valueProp: "Created an online store for flowers and coffee with product management, cart handling, and order tracking.",
      summary:
        "This project was a practical exercise in building a complete web application with both frontend and backend responsibilities. It focused on the main features expected in a simple e-commerce experience.",
      problem:
        "I wanted to build a project that covered both user-facing pages and backend logic instead of only static frontend work.",
      approach:
        "I used HTML, CSS, and JavaScript for the frontend, then connected the application to an ASP.NET backend to manage products, carts, and orders.",
      impact: [
        "Improved my understanding of end-to-end web application structure.",
        "Gave me experience building around real product features such as cart and order flow.",
        "Strengthened my confidence in combining frontend and backend work in one project.",
      ],
      stack: ["HTML", "CSS", "JavaScript", "ASP.NET"],
    },
    {
      slug: "robotics-and-aeronautics-club",
      title: "Robotics and Aeronautics Club Project",
      category: "Student technical activity",
      period: "Sep 2022 - Jun 2023",
      valueProp: "Contributed to a robotics and aeronautics project involving Arduino programming and remote-controlled aircraft design.",
      summary:
        "Through AutoClub ENIG, I took part in a collaborative technical project linked to a national competition at the Cites des Sciences de Tunis. It helped me grow in teamwork and practical problem solving.",
      problem:
        "The project required combining technical experimentation, electronics-oriented thinking, and effective collaboration in a student team environment.",
      approach:
        "I participated in the programming of Arduino boards and contributed to the design work around remote-controlled aircraft as part of the broader team effort.",
      impact: [
        "Developed teamwork and technical collaboration skills.",
        "Added hands-on experience outside standard classroom projects.",
        "Strengthened my interest in practical engineering problem solving.",
      ],
      stack: ["Arduino", "Embedded basics", "Team collaboration"],
    },
  ],
  fr: [
    {
      slug: "qatar-airways-ndc",
      title: "Solution NDC pour Qatar Airways",
      category: "Projet de stage de fin d'etudes",
      period: "Jan 2025 - Jun 2025",
      valueProp: "Conception d'une solution liee a la reservation aerienne avec Angular, Spring Boot et des API REST pendant mon stage chez Worldsoft Group.",
      summary:
        "Ce stage a porte sur la conception et le developpement d'une solution NDC pour Qatar Airways. Il m'a apporte une experience concrete sur la collaboration frontend/backend, l'integration d'API et la construction d'une application metier.",
      problem:
        "Le projet devait proposer une solution web structuree capable de connecter des services de reservation et d'assurer une communication claire entre frontend et backend.",
      approach:
        "J'ai travaille avec Angular cote frontend et Spring Boot cote backend, en reliant les services via des API REST et en cherchant une integration propre entre les deux couches.",
      impact: [
        "Renforcement de mon experience pratique avec Angular et Spring Boot dans un contexte reel.",
        "Meilleure comprehension de l'integration d'API REST et de la livraison full-stack.",
        "Passage de projets academiques a une application plus proche d'un besoin metier.",
      ],
      stack: ["Angular", "Spring Boot", "API REST", "Java", "TypeScript"],
    },
    {
      slug: "flowers-coffee-ecommerce",
      title: "Boutique e-commerce Fleurs et Cafe",
      category: "Projet personnel",
      period: "Projet personnel",
      valueProp: "Creation d'une boutique en ligne avec gestion des produits, panier et suivi des commandes.",
      summary:
        "Ce projet m'a permis de construire une application web complete avec des responsabilites frontend et backend. Il portait sur les fonctionnalites principales d'une experience e-commerce simple.",
      problem:
        "Je voulais realiser un projet qui couvre a la fois l'interface utilisateur et la logique backend, et pas seulement des pages statiques.",
      approach:
        "J'ai utilise HTML, CSS et JavaScript pour le frontend, puis un backend ASP.NET pour gerer les produits, le panier et les commandes.",
      impact: [
        "Meilleure comprehension de la structure d'une application web de bout en bout.",
        "Experience pratique sur des fonctionnalites produit concretes comme le panier et le suivi des commandes.",
        "Plus de confiance dans la combinaison du frontend et du backend dans un meme projet.",
      ],
      stack: ["HTML", "CSS", "JavaScript", "ASP.NET"],
    },
    {
      slug: "robotics-and-aeronautics-club",
      title: "Projet de robotique et d'aeronautique",
      category: "Activite technique etudiante",
      period: "Sep 2022 - Jun 2023",
      valueProp: "Participation a un projet de robotique et d'aeronautique avec programmation Arduino et conception d'avions teleguides.",
      summary:
        "A travers AutoClub ENIG, j'ai participe a un projet technique collaboratif lie a une competition nationale aux Cites des Sciences de Tunis. Cette experience a renforce mon travail en equipe et ma capacite de resolution pratique.",
      problem:
        "Le projet demandait de combiner experimentation technique, logique proche de l'electronique et bonne collaboration en equipe.",
      approach:
        "J'ai participe a la programmation de cartes Arduino et a la conception d'avions teleguides dans le cadre d'un travail collectif.",
      impact: [
        "Developpement des competences de travail en equipe et de collaboration technique.",
        "Experience pratique complementaire en dehors des projets de cours.",
        "Renforcement de mon interet pour la resolution de problemes concrets.",
      ],
      stack: ["Arduino", "Bases embarquees", "Travail en equipe"],
    },
  ],
};

export const careerTimeline: Record<Locale, TimelineEntry[]> = {
  en: [
    {
      title: "Master's research track in Computer Science and Networks",
      place: "Ongoing academic path",
      period: "Current",
      summary: "Continuing to strengthen my technical background while building practical experience through projects and training.",
      tags: ["Computer Science", "Networks", "Research track"],
    },
    {
      title: "Software Engineering and Information Systems Degree",
      place: "Faculty of Sciences of Gabes",
      period: "2020 - 2025",
      summary: "Graduated with a software engineering and information systems degree with high academic performance.",
      tags: ["Software Engineering", "Information Systems", "Very good honours"],
    },
    {
      title: "Final internship",
      place: "Worldsoft Group",
      period: "Jan 2025 - Jun 2025",
      summary: "Worked on an NDC solution for Qatar Airways using Angular, Spring Boot, and REST APIs.",
      tags: ["Angular", "Spring Boot", "REST API"],
    },
    {
      title: "Active member",
      place: "AutoClub ENIG",
      period: "Sep 2022 - Jun 2023",
      summary: "Participated in robotics and aeronautics activities including Arduino programming and technical teamwork.",
      tags: ["Arduino", "Teamwork", "Robotics"],
    },
    {
      title: "Internship and client operations exposure",
      place: "Tunisie Telecom",
      period: "Dec 2021",
      summary: "Supported invoice liquidation processes and client-facing operational interactions.",
      tags: ["Operations", "Communication", "Professional exposure"],
    },
  ],
  fr: [
    {
      title: "Mastere de recherche en informatique et reseaux",
      place: "Parcours academique en cours",
      period: "En cours",
      summary: "Je continue a renforcer ma base technique tout en developpant une experience pratique a travers des projets et des formations.",
      tags: ["Informatique", "Reseaux", "Recherche"],
    },
    {
      title: "Licence en genie logiciel et systemes d'information",
      place: "Faculte des Sciences de Gabes",
      period: "2020 - 2025",
      summary: "Obtention d'une licence en genie logiciel et systemes d'information avec une tres bonne mention.",
      tags: ["Genie logiciel", "Systemes d'information", "Tres bien"],
    },
    {
      title: "Stage de fin d'etudes",
      place: "Worldsoft Group",
      period: "Jan 2025 - Jun 2025",
      summary: "Conception d'une solution NDC pour Qatar Airways avec Angular, Spring Boot et des API REST.",
      tags: ["Angular", "Spring Boot", "API REST"],
    },
    {
      title: "Membre actif",
      place: "AutoClub ENIG",
      period: "Sep 2022 - Jun 2023",
      summary: "Participation a des activites de robotique et d'aeronautique avec programmation Arduino et travail d'equipe.",
      tags: ["Arduino", "Travail d'equipe", "Robotique"],
    },
    {
      title: "Stage et experience operationnelle",
      place: "Tunisie Telecom",
      period: "Dec 2021",
      summary: "Contribution au processus de liquidation des factures et interaction avec les clients.",
      tags: ["Operations", "Communication", "Experience professionnelle"],
    },
  ],
};

export const learningHighlights: Record<Locale, Array<{ title: string; detail: string }>> = {
  en: [
    {
      title: "Software Development Bootcamp with AI Skills",
      detail: "GOMYCODE, Jan 2025 - Jun 2025",
    },
    {
      title: "Green Digital Skills",
      detail: "INCO Academy",
    },
    {
      title: "Soft Skills Training",
      detail: "Centre de formation Sadeem",
    },
    {
      title: "Languages",
      detail: "French: Fluent, English: Intermediate (B1)",
    },
    {
      title: "Leadership",
      detail: "JCI ENIG, Vice President in charge of programs and external relations, 2025 - Present",
    },
  ],
  fr: [
    {
      title: "Software Development Bootcamp with AI Skills",
      detail: "GOMYCODE, Jan 2025 - Jun 2025",
    },
    {
      title: "Green Digital Skills",
      detail: "INCO Academy",
    },
    {
      title: "Formation Soft Skills",
      detail: "Centre de formation Sadeem",
    },
    {
      title: "Langues",
      detail: "Francais: Courant, Anglais: Intermediaire (B1)",
    },
    {
      title: "Leadership",
      detail: "JCI ENIG, vice-presidente chargee des programmes et des relations externes, 2025 - Present",
    },
  ],
};

export const patternDemos: Record<Locale, PatternDemoCard[]> = {
  en: [
    {
      title: "REST API Integration",
      category: "Backend",
      description: "Connecting frontend and backend services through clear REST endpoints during internship work.",
      stack: ["Spring Boot", "REST API", "Java"],
      setup: "Worked on service communication and request handling in a business-oriented internship project.",
      productionNotes: "Focused on keeping the frontend and backend contract understandable and reliable.",
      performanceNotes: "Learned to think about clean request flow and practical maintainability.",
      codeSnippet: "GET /api/reservations\nPOST /api/bookings\nPUT /api/orders/:id/status",
    },
    {
      title: "Simple E-commerce Flow",
      category: "Project",
      description: "A personal project covering products, cart, and order tracking in one application.",
      stack: ["HTML", "CSS", "JavaScript", "ASP.NET"],
      setup: "Built as a complete web project to practice both frontend and backend responsibilities.",
      productionNotes: "Focused on user-facing features that match a small but realistic e-commerce workflow.",
      performanceNotes: "Prioritized clear structure and practical learning over unnecessary complexity.",
      codeSnippet: "Product list -> Cart -> Checkout -> Order tracking",
    },
    {
      title: "Reusable Frontend Skills",
      category: "Frontend",
      description: "Building clean interfaces with modern JavaScript frameworks and reusable UI thinking.",
      stack: ["Angular", "React", "TypeScript"],
      setup: "Applied across academic, personal, and internship work.",
      productionNotes: "Focused on readable components, forms, and clear page structure.",
      performanceNotes: "Improved frontend foundations for future product work.",
      codeSnippet: "<ProjectCard title={title} stack={stack} summary={summary} />",
    },
  ],
  fr: [
    {
      title: "Integration d'API REST",
      category: "Backend",
      description: "Connexion entre frontend et backend via des endpoints REST clairs pendant le stage.",
      stack: ["Spring Boot", "API REST", "Java"],
      setup: "Travail sur la communication entre services et la gestion des requetes dans un projet metier.",
      productionNotes: "Focus sur un contrat clair et fiable entre frontend et backend.",
      performanceNotes: "Apprentissage d'un flux de requete propre et maintenable.",
      codeSnippet: "GET /api/reservations\nPOST /api/bookings\nPUT /api/orders/:id/status",
    },
    {
      title: "Flux e-commerce simple",
      category: "Project",
      description: "Projet personnel couvrant produits, panier et suivi de commande dans une seule application.",
      stack: ["HTML", "CSS", "JavaScript", "ASP.NET"],
      setup: "Construit comme projet web complet pour pratiquer frontend et backend.",
      productionNotes: "Focus sur des fonctionnalites realistes d'un petit site e-commerce.",
      performanceNotes: "Priorite a la clarte et a l'apprentissage pratique.",
      codeSnippet: "Liste produits -> Panier -> Paiement -> Suivi commande",
    },
    {
      title: "Bases frontend reutilisables",
      category: "Frontend",
      description: "Construction d'interfaces claires avec des frameworks JavaScript modernes.",
      stack: ["Angular", "React", "TypeScript"],
      setup: "Utilise dans les projets académiques, personnels et de stage.",
      productionNotes: "Focus sur des composants lisibles, des formulaires et une structure claire.",
      performanceNotes: "Renforcement des bases frontend pour les futurs projets produit.",
      codeSnippet: "<ProjectCard title={title} stack={stack} summary={summary} />",
    },
  ],
};
