// Images Pexels
export const images = {
  heroMain: 'https://images.pexels.com/photos/33920044/pexels-photo-33920044.jpeg?auto=compress&cs=tinysrgb&w=828',
  heroSecondary: 'https://images.pexels.com/photos/33920035/pexels-photo-33920035.jpeg?auto=compress&cs=tinysrgb&w=828',
  mission: 'https://images.pexels.com/photos/9301196/pexels-photo-9301196.jpeg?auto=compress&cs=tinysrgb&w=1200',
  contact: 'https://images.pexels.com/photos/8636605/pexels-photo-8636605.jpeg?auto=compress&cs=tinysrgb&w=1200',
  formation1: 'https://images.pexels.com/photos/19805876/pexels-photo-19805876.jpeg?auto=compress&cs=tinysrgb&w=1200',
  formation2: 'https://images.pexels.com/photos/4559598/pexels-photo-4559598.jpeg?auto=compress&cs=tinysrgb&w=1200',
  formation3: '/assets/images/formations/data-analyst.jpg',
  formation4: '/assets/images/formations/ux-design.jpg',
  formation5: 'https://images.pexels.com/photos/5668776/pexels-photo-5668776.jpeg?auto=compress&cs=tinysrgb&w=1200',
  formation6: 'https://images.pexels.com/photos/3869649/pexels-photo-3869649.jpeg?auto=compress&cs=tinysrgb&w=1200',
  formation7: 'https://images.pexels.com/photos/7191959/pexels-photo-7191959.jpeg?auto=compress&cs=tinysrgb&w=1200',
  formation8: 'https://images.pexels.com/photos/1181251/pexels-photo-1181251.jpeg?auto=compress&cs=tinysrgb&w=1200',
  formation9: 'https://images.pexels.com/photos/6457546/pexels-photo-6457546.jpeg?auto=compress&cs=tinysrgb&w=1200',
  formation10: 'https://images.pexels.com/photos/5668879/pexels-photo-5668879.jpeg?auto=compress&cs=tinysrgb&w=1200',
  event1: 'https://images.pexels.com/photos/30879378/pexels-photo-30879378.jpeg?auto=compress&cs=tinysrgb&w=1200',
  event2: 'https://images.pexels.com/photos/8276608/pexels-photo-8276608.jpeg?auto=compress&cs=tinysrgb&w=1200',
  event3: 'https://images.pexels.com/photos/17385732/pexels-photo-17385732.jpeg?auto=compress&cs=tinysrgb&w=1200',
  team1: '/assets/images/nouveautes/mohamed.jpg',
  team2: '/assets/images/nouveautes/abdou.jpg',
  team3: '/assets/images/nouveautes/justesse.jpg',
  team4: '/assets/images/nouveautes/sidy.jpg',
  team5: '/assets/images/nouveautes/salimata.jpg',
  team6: '/assets/images/equipe/nafissatou.jpeg',
  project1: 'https://images.pexels.com/photos/12969403/pexels-photo-12969403.jpeg?auto=compress&cs=tinysrgb&w=800',
  project2: 'https://images.pexels.com/photos/38906370/pexels-photo-38906370.jpeg?auto=compress&cs=tinysrgb&w=800',
  project3: 'https://images.pexels.com/photos/577195/pexels-photo-577195.jpeg?auto=compress&cs=tinysrgb&w=800',
  project4: 'https://images.pexels.com/photos/25809255/pexels-photo-25809255.jpeg?auto=compress&cs=tinysrgb&w=800',
};

export type NavChild = {
  label: string;
  num: string;
  desc: string;
  path: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export const navItems: NavItem[] = [
  {
    label: 'À propos',
    href: '/a-propos',
    children: [
      { label: 'Qui sommes-nous ?', num: '01', desc: "Découvrir IBMS, son identité et ses ambitions.", path: '/a-propos' },
      { label: 'Notre histoire', num: '02', desc: 'Le parcours et les étapes qui ont façonné IBMS.', path: '/a-propos' },
      { label: 'Notre vision', num: '03', desc: "Faire de la compétence un moteur d'innovation.", path: '/a-propos' },
      { label: 'Notre mission', num: '04', desc: 'Former, accompagner, innover, transformer.', path: '/a-propos' },
      { label: 'Nos valeurs', num: '05', desc: 'Les principes qui guident chaque action.', path: '/a-propos' },
      { label: 'Notre équipe', num: '06', desc: "Les personnes derrière l'entreprise.", path: '/equipe' },
      { label: 'Le mot du CEO', num: '07', desc: "Découvrez la vision et les ambitions de Mouhamed Ndiaye.", path: '/#mot-du-ceo' },
    ],
  },
  {
    label: 'Formations',
    href: '/formations',
    children: [
      { label: 'Cybersécurité', num: '01', desc: '4 mois de formation + 1 mois de stage.', path: '/formations/01' },
      { label: 'Développeur Fullstack', num: '03', desc: 'Une application complète, du serveur à la mise en ligne.', path: '/formations/03' },
      { label: 'Développeur Web et IA', num: '02', desc: 'Des sites et des applications avec l\'aide de l\'IA.', path: '/formations/02' },
      { label: 'UX design', num: '04', desc: 'Parcours, maquettes et prototypes.', path: '/formations/04' },
      { label: 'Marketing digital', num: '10', desc: 'Attirer des clients et vendre en ligne.', path: '/formations/10' },
      { label: 'L’IA pour les hauts cadres et les dirigeants', num: 'Nouveau', desc: '12 heures, 4 sessions de 3 heures.', path: '/formations/13' },
      { label: 'Toutes les formations 2027', num: '13', desc: 'Les 13 formations, avec durées et tarifs.', path: '/formations' },
    ],
  },
  {
    label: 'Services & Consultance',
    href: '/services',
    children: [
      { label: 'Formation professionnelle', num: '01', desc: 'Programmes structurés et certifiants.', path: '/services/01' },
      { label: 'Transformation digitale', num: '02', desc: 'Accompagner le changement organisationnel.', path: '/services/02' },
      { label: 'Développement de solutions', num: '03', desc: 'Concevoir et déployer des outils sur mesure.', path: '/services/03' },
      { label: 'Conseil', num: '04', desc: 'Expertise stratégique et opérationnelle.', path: '/services/04' },
      { label: 'Accompagnement', num: '05', desc: 'Suivi continu des talents et des équipes.', path: '/services/05' },
    ],
  },
  {
    label: 'Projets',
    href: '/projets',
    children: [
      { label: 'Tous les projets', num: '01', desc: 'Notre galerie éditoriale de réalisations.', path: '/projets' },
      { label: 'Études de cas', num: '02', desc: "Contexte, solution et impact de chaque projet.", path: '/projets' },
      { label: 'Technologies', num: '03', desc: 'Les outils et langages que nous maîtrisons.', path: '/projets' },
    ],
  },
  {
    label: 'Blog et articles',
    href: '/blog',
  },
  {
    label: 'Ressources et cours gratuits',
    href: '/ressources-gratuites',
    children: [
      { label: 'Cours gratuits et quiz', num: '01', desc: 'Marketing, IA, bureautique, Excel, WhatsApp Business.', path: '/ressources-gratuites' },
      { label: 'Test d’entrepreneur', num: '02', desc: 'Dix situations et ton score sur 20.', path: '/ressources-gratuites/test-entrepreneur' },
      { label: 'L’IA en chiffres', num: '03', desc: 'Les rapports et les études, en clair.', path: '/ressources-gratuites/ia-en-chiffres' },
      { label: 'Guides', num: '04', desc: 'Ressources pédagogiques détaillées.', path: '/guides' },
      { label: 'Événements', num: '05', desc: 'Formations, ateliers et conférences.', path: '/evenements' },
    ],
  },
  {
    label: 'Équipe',
    href: '/equipe',
  },
];

export type Formation = {
  num: string;
  title: string;
  desc: string;
  level: string;
  duration: string;
  format: string;
  image: string;
  category: string;
  /** Prix en francs CFA (brochure 2027). */
  price: string;
  careers: string[];
};

const FORMAT_2027 = 'Présentiel, option en ligne';
const LEVEL_2027 = 'Tous niveaux';

export const PAIEMENT_2027 = 'Paiement en 3 tranches, dont 50 % à l\'inscription';
export const COACH_2027 = 'Un coach mentor vous accompagne sur vos projets tech pendant toute la formation.';

export const formations: Formation[] = [
  { num: '01', title: 'Cybersécurité', desc: 'Protéger des comptes, des ordinateurs et un réseau. Repérer une attaque et savoir réagir.', level: LEVEL_2027, duration: '4 mois + 1 mois de stage', format: FORMAT_2027, image: 'https://images.pexels.com/photos/5926382/pexels-photo-5926382.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Technique et données', price: 'Thiès 179 000 F · Dakar 250 000 F', careers: ['Technicien en sécurité informatique', 'Analyste sécurité junior', 'Support informatique'] },
  { num: '02', title: 'Développeur Web et IA', desc: 'Créer et mettre en ligne des sites et des applications, avec l\'aide de l\'intelligence artificielle.', level: LEVEL_2027, duration: '2 mois et demi', format: FORMAT_2027, image: 'https://images.pexels.com/photos/41717364/pexels-photo-41717364.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Technique et données', price: 'Thiès 90 000 F · Dakar 120 000 F', careers: ['Développeur web junior', 'Intégrateur', 'Créateur de sites en freelance'] },
  { num: '03', title: 'Développeur Fullstack', desc: 'Construire une application complète : les écrans, le serveur, la base de données et la mise en ligne.', level: LEVEL_2027, duration: '4 mois + 1 mois de stage', format: FORMAT_2027, image: 'https://images.pexels.com/photos/19805876/pexels-photo-19805876.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Technique et données', price: 'Thiès 149 000 F · Dakar 210 000 F', careers: ['Développeur fullstack junior', 'Développeur d\'applications', 'Freelance'] },
  { num: '04', title: 'UX design', desc: 'Concevoir des applications et des sites simples à utiliser : parcours, maquettes et prototypes.', level: LEVEL_2027, duration: '3 mois', format: FORMAT_2027, image: 'https://images.pexels.com/photos/9433170/pexels-photo-9433170.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Technique et données', price: 'Thiès 90 000 F · Dakar 120 000 F', careers: ['Designer UX/UI junior', 'Concepteur de maquettes', 'Designer freelance'] },
  { num: '05', title: 'Data Analyst', desc: 'Nettoyer des données, les analyser et les présenter dans des tableaux de bord clairs pour décider.', level: LEVEL_2027, duration: '3 mois', format: FORMAT_2027, image: 'https://images.pexels.com/photos/39219944/pexels-photo-39219944.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Technique et données', price: 'Thiès 90 000 F · Dakar 120 000 F', careers: ['Analyste de données junior', 'Chargé de reporting', 'Assistant suivi-évaluation'] },
  { num: '06', title: 'Modélisation et animation 3D', desc: 'Modéliser des objets et des décors, les éclairer, les animer et en faire une vidéo.', level: LEVEL_2027, duration: '2 mois et demi', format: FORMAT_2027, image: 'https://images.pexels.com/photos/3862372/pexels-photo-3862372.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Technique et données', price: 'Thiès 90 000 F · Dakar 120 000 F', careers: ['Infographiste 3D', 'Animateur 3D', 'Créateur de visuels publicitaires'] },
  { num: '07', title: 'Excel avancé', desc: 'Formules, tableaux croisés, graphiques et tableaux de bord pour gagner du temps au bureau.', level: LEVEL_2027, duration: '1 mois', format: FORMAT_2027, image: 'https://images.pexels.com/photos/7172813/pexels-photo-7172813.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Technique et données', price: 'Thiès 45 000 F · Dakar 60 000 F', careers: ['Assistant administratif', 'Gestionnaire de stock', 'Chargé de reporting'] },
  { num: '08', title: 'Bureautique', desc: 'Word, Excel, PowerPoint, Internet et e-mail. Idéal pour débuter sur ordinateur.', level: LEVEL_2027, duration: '2 mois', format: FORMAT_2027, image: 'https://images.pexels.com/photos/17471222/pexels-photo-17471222.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Bureau et business', price: 'Thiès 55 000 F · Dakar 75 000 F', careers: ['Secrétaire', 'Réceptionniste', 'Agent de saisie', 'Assistant administratif'] },
  { num: '09', title: 'Community manager', desc: 'Animer les pages d\'une marque, créer visuels et vidéos, répondre à la communauté.', level: LEVEL_2027, duration: '2 mois', format: FORMAT_2027, image: 'https://images.pexels.com/photos/17794188/pexels-photo-17794188.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Bureau et business', price: 'Thiès 75 000 F · Dakar 99 000 F', careers: ['Community manager', 'Créateur de contenu', 'Gestionnaire de pages en freelance'] },
  { num: '10', title: 'Marketing digital', desc: 'Attirer des clients et vendre en ligne : stratégie, contenus, publicité et mesure des résultats.', level: LEVEL_2027, duration: '3 mois + 1 mois de stage', format: FORMAT_2027, image: 'https://images.pexels.com/photos/5999898/pexels-photo-5999898.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Bureau et business', price: 'Thiès 99 000 F · Dakar 130 000 F', careers: ['Chargé de marketing digital', 'Gestionnaire de publicité en ligne', 'Assistant e-commerce'] },
  { num: '11', title: 'Entreprendre avec l\'IA', desc: 'Passer de l\'idée au projet : étude du marché, offre, prix et communication, avec l\'appui de l\'IA.', level: LEVEL_2027, duration: '1 mois et demi', format: FORMAT_2027, image: 'https://images.pexels.com/photos/9488835/pexels-photo-9488835.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Bureau et business', price: 'Thiès 50 000 F · Dakar 65 000 F', careers: ['Créateur d\'entreprise', 'Porteur de projet', 'Vendeur en ligne'] },
  { num: '12', title: 'L\'IA au travail', desc: 'Claude et ChatGPT pour écrire, analyser et s\'organiser. Même tarif à Thiès et à Dakar.', level: LEVEL_2027, duration: '2 semaines, 12 heures', format: FORMAT_2027, image: 'https://images.pexels.com/photos/34708698/pexels-photo-34708698.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Bureau et business', price: '49 000 F par personne · 99 000 F par équipe', careers: ['Évolution dans ton poste', 'Référent IA dans ton équipe', 'Services en freelance'] },
  { num: '13', title: 'L’IA pour les hauts cadres et les dirigeants', desc: 'Maîtriser l’intelligence artificielle, automatiser ce qui prend du temps et décider avec plus de recul.', level: 'Aucune connaissance technique demandée', duration: '12 heures, 4 sessions de 3 heures', format: FORMAT_2027, image: '/assets/images/nouveautes/cadres.jpg', category: 'Bureau et business', price: '149 000 F par personne', careers: ['Chef d’entreprise', 'Directeur', 'Haut cadre', 'Responsable de service'] },
];

export type TrainingProject = {
  slug: string;
  title: string;
  theme: string;
  image: string;
  gallery: string[];
  desc: string;
  details: string[];
};

const imageGallery = (folder: string, filenames: string[]) =>
  filenames.map((filename) => `/assets/images/${folder}/${encodeURIComponent(filename)}`);

const gnafeGallery = imageGallery('gnafé', [
  'WhatsApp Image 2026-10-14 at 8.06.26 AM (1).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.26 AM (2).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.26 AM (3).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.26 AM (4).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.26 AM (5).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.26 AM.jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.27 AM (1).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.27 AM (2).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.27 AM (3).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.27 AM (4).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.27 AM (5).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.27 AM (6).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.27 AM.jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.33 AM (1).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.33 AM (2).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.33 AM.jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.34 AM (1).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.34 AM (2).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.34 AM (3).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.34 AM (4).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.34 AM (5).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.34 AM (6).jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.34 AM.jpeg',
  'WhatsApp Image 2026-10-14 at 8.06.35 AM.jpeg',
]);

const forcenGallery = imageGallery('forcen', [
  'WhatsApp Image 2024-12-12 at 21.42.55 - Copy.jpeg',
  'WhatsApp Image 2024-12-12 at 21.43.01 (1) - Copy.jpeg',
  'WhatsApp Image 2024-12-12 at 21.43.01 (2).jpeg',
  'WhatsApp Image 2024-12-12 at 21.43.01.jpeg',
  'WhatsApp Image 2024-12-12 at 21.43.02 (1).jpeg',
  'WhatsApp Image 2024-12-12 at 21.43.03 - Copy.jpeg',
  'WhatsApp Image 2024-12-12 at 21.43.52 - Copy.jpeg',
  'WhatsApp Image 2024-12-12 at 21.44.08.jpeg',
  'WhatsApp Image 2024-12-12 at 21.44.09.jpeg',
  'WhatsApp Image 2024-12-12 at 21.44.10.jpeg',
  'WhatsApp Image 2024-12-12 at 21.44.11.jpeg',
  'WhatsApp Image 2024-12-12 at 21.44.12.jpeg',
  'WhatsApp Image 2024-12-12 at 21.44.13.jpeg',
  'WhatsApp Image 2024-12-12 at 21.44.16.jpeg',
  'WhatsApp Image 2024-12-12 at 21.44.22 (1).jpeg',
  'WhatsApp Image 2024-12-12 at 21.44.22.jpeg',
  'WhatsApp Image 2024-12-12 at 21.44.23 (2).jpeg',
  'WhatsApp Image 2024-12-12 at 21.44.23.jpeg',
  'WhatsApp Image 2024-12-12 at 21.44.27 (1).jpeg',
  'WhatsApp Image 2024-12-12 at 21.44.28.jpeg',
  'WhatsApp Image 2024-12-12 at 21.44.32 (2).jpeg',
  'WhatsApp Image 2024-12-12 at 21.44.32.jpeg',
  'WhatsApp Image 2024-12-12 at 21.44.33.jpeg',
  'WhatsApp Image 2024-12-12 at 21.49.44.jpeg',
  'WhatsApp Image 2024-12-12 at 21.49.45.jpeg',
  'WhatsApp Image 2024-12-12 at 21.49.49.jpeg',
  'WhatsApp Image 2024-12-12 at 21.49.50.jpeg',
  'WhatsApp Image 2024-12-12 at 21.51.13.jpeg',
  'WhatsApp Image 2024-12-12 at 21.51.31 - Copy.jpeg',
  'WhatsApp Image 2024-12-12 at 21.51.39.jpeg',
  'WhatsApp Image 2024-12-12 at 21.51.40.jpeg',
  'WhatsApp Image 2024-12-15 at 01.20.31 - Copy.jpeg',
  'WhatsApp Image 2024-12-15 at 01.20.31.jpeg',
  'WhatsApp Image 2024-12-15 at 01.20.33 - Copy.jpeg',
  'WhatsApp Image 2024-12-15 at 01.20.34 (1).jpeg',
  'WhatsApp Image 2024-12-15 at 01.20.34.jpeg',
]);

export const trainingProjects: TrainingProject[] = [
  {
    slug: 'gnafe-ibms', title: 'Gnafé × IBMS', theme: 'Web & marketing digital', image: gnafeGallery[0], gallery: gnafeGallery,
    desc: 'Un programme mené avec Gnafé pour former 45 jeunes aux compétences numériques appliquées.',
    details: [
      'Le parcours a accompagné 45 jeunes dans la découverte et la pratique des métiers du numérique.',
      'Les ateliers ont porté sur la création de sites vitrines et de boutiques e-commerce, depuis la structuration des pages jusqu’à la présentation d’une activité en ligne.',
      'Le programme a également abordé le marketing digital : présence en ligne, communication et valorisation d’une offre auprès de ses publics.',
      'Les photos de cette page retracent les temps de formation et les moments de travail avec les participants.',
    ],
  },
  {
    slug: 'force-n-ibms', title: 'Force-n × IBMS', theme: 'Robotique', image: forcenGallery[0], gallery: forcenGallery,
    desc: 'Un projet de formation qui fait découvrir la robotique et les technologies aux jeunes par des activités pratiques.',
    details: [
      'Avec Force-n, IBMS a animé un parcours d’initiation aux sciences, aux technologies et à la robotique.',
      'Les jeunes ont été invités à explorer les notions de base, à observer des démonstrations et à apprendre en expérimentant en groupe.',
      'L’approche privilégie la curiosité, la résolution de problèmes et la mise en pratique pour rendre les disciplines numériques accessibles.',
      'La galerie rassemble les photos disponibles de cette initiative.',
    ],
  },
  {
    slug: 'jang-codage', title: 'Jang-codage', theme: 'Programmation', image: images.formation1, gallery: [images.formation1],
    desc: 'Ces cours apprennent aux participants à coder, des bases du raisonnement logique jusqu’à la réalisation de petits projets.',
    details: ['Les séances introduisent les bases de la logique informatique et de la programmation.', 'Les apprenants progressent grâce à des exercices guidés et mettent en pratique les notions en réalisant leurs premiers projets numériques.'],
  },
  {
    slug: 'boot-camp-ayy-informatique', title: 'Boot Camp Numérique — Ayy Informatique', theme: 'Informatique & numérique', image: images.formation2, gallery: [images.formation2],
    desc: 'Un parcours intensif autour de l’informatique et des compétences numériques, organisé avec Ayy Informatique.',
    details: ['Le boot camp propose une découverte structurée des usages et outils informatiques.', 'Le format intensif favorise les exercices concrets, l’apprentissage progressif et l’entraide entre participants.'],
  },
  {
    slug: 'e-jang-informatique', title: 'E-jang Informatique', theme: 'Apprentissage informatique', image: images.formation3, gallery: [images.formation3],
    desc: 'Un projet de formation qui accompagne les apprenants dans la découverte des outils et usages informatiques.',
    details: ['E-jang Informatique vise à rendre les compétences informatiques plus accessibles.', 'Les activités accompagnent les apprenants dans la prise en main des outils numériques et leur utilisation dans des situations concrètes.'],
  },
  {
    slug: 'life-legay', title: 'Life Legay', theme: 'Formation numérique', image: images.formation4, gallery: [images.formation4],
    desc: 'Une initiative de formation menée avec Life Legay pour contribuer au développement des compétences numériques.',
    details: ['Cette initiative s’inscrit dans les actions de formation et de sensibilisation aux usages numériques.', 'Les informations de cette fiche pourront être précisées à partir des objectifs et du contenu détaillé du programme.'],
  },
];

export type FormationDetail = {
  formationNum: string;
  objectives: string[];
  skills: string[];
  modules: string[];
  prerequisites: string[];
  audience: string[];
  careers: string[];
  faq: { question: string; answer: string }[];
};

export const formationDetails: FormationDetail[] = [
  { formationNum: '02', objectives: ['Construire des interfaces modernes', 'Relier une interface à une API', 'Déployer une application fiable'], skills: ['HTML, CSS et JavaScript', 'React et architecture front-end', 'Bases de données et APIs', 'Git et déploiement'], modules: ['Fondamentaux du web', 'Interfaces avec React', 'Back-end et APIs', 'Projet portfolio'], prerequisites: ['Aucun prérequis technique', 'Un ordinateur et une connexion stable'], audience: ['Débutants motivés', 'Professionnels en reconversion', 'Porteurs de projets numériques'], careers: ['Développeur front-end', 'Développeur full-stack junior', 'Intégrateur web'], faq: [{ question: 'Faut-il déjà savoir coder ?', answer: 'Non. Le parcours commence par les fondamentaux et progresse vers des projets complets.' }, { question: 'Que vais-je construire ?', answer: 'Vous réalisez plusieurs exercices puis un projet final présentable dans votre portfolio.' }] },
  { formationNum: '05', objectives: ['Lire et préparer des données', 'Construire des modèles simples', 'Interpréter les résultats avec rigueur'], skills: ['Python et notebooks', 'Statistiques appliquées', 'Visualisation de données', 'Introduction au machine learning'], modules: ['Culture data', 'Python pour l’analyse', 'Visualisation et statistiques', 'Projet data et IA'], prerequisites: ['Bases en logique', 'Aisance avec les outils numériques'], audience: ['Analystes débutants', 'Étudiants scientifiques', 'Professionnels souhaitant exploiter leurs données'], careers: ['Data analyst junior', 'Chargé d’études', 'Assistant data scientist'], faq: [{ question: 'La formation est-elle orientée pratique ?', answer: 'Oui. Chaque module s’appuie sur des jeux de données et des cas concrets.' }, { question: 'Faut-il être expert en mathématiques ?', answer: 'Non. Les notions utiles sont introduites progressivement et reliées à des usages.' }] },
  { formationNum: '01', objectives: ['Comprendre les menaces courantes', 'Sécuriser un environnement numérique', 'Réagir face à un incident'], skills: ['Hygiène numérique', 'Réseaux et systèmes', 'Surveillance et analyse', 'Réponse aux incidents'], modules: ['Fondamentaux de la sécurité', 'Réseaux et systèmes', 'Détection et analyse', 'Audit et projet final'], prerequisites: ['Bases en informatique', 'Curiosité et goût pour l’analyse'], audience: ['Techniciens informatiques', 'Administrateurs débutants', 'Professionnels en reconversion'], careers: ['Analyste sécurité junior', 'Technicien SOC', 'Assistant administrateur systèmes'], faq: [{ question: 'La formation comprend-elle des mises en situation ?', answer: 'Oui. Les notions sont travaillées avec des scénarios, des analyses et des exercices encadrés.' }, { question: 'Le parcours convient-il aux débutants ?', answer: 'Il demande des bases informatiques, mais les notions de sécurité sont introduites progressivement.' }] },
  { formationNum: '04', objectives: ['Observer les besoins des utilisateurs', 'Structurer une interface cohérente', 'Prototyper et tester une expérience'], skills: ['Recherche utilisateur', 'Wireframes et prototypes', 'Systèmes de design', 'Tests d’utilisabilité'], modules: ['Comprendre les utilisateurs', 'Architecture de l’information', 'UI et design system', 'Prototype et restitution'], prerequisites: ['Aucun prérequis de design', 'Sens de l’observation'], audience: ['Designers débutants', 'Chefs de projet', 'Entrepreneurs numériques'], careers: ['UI designer junior', 'UX designer junior', 'Product designer junior'], faq: [{ question: 'Quels outils sont utilisés ?', answer: 'Le parcours s’appuie sur des outils de wireframing, de prototypage et de présentation.' }, { question: 'Le dessin est-il obligatoire ?', answer: 'Non. La formation privilégie la clarté, la méthode et la compréhension des usages.' }] },
  { formationNum: '10', objectives: ['Définir une stratégie digitale', 'Créer des contenus utiles', 'Mesurer la performance des actions'], skills: ['Positionnement et contenus', 'Réseaux sociaux', 'Campagnes digitales', 'Analytics et reporting'], modules: ['Stratégie et audience', 'Contenu et réseaux sociaux', 'Acquisition et campagnes', 'Mesure et plan d’action'], prerequisites: ['Aucun prérequis technique', 'Bonne expression écrite'], audience: ['Entrepreneurs', 'Chargés de communication', 'Indépendants et créateurs'], careers: ['Chargé de marketing digital', 'Social media manager', 'Assistant acquisition'], faq: [{ question: 'La formation est-elle utile pour une petite entreprise ?', answer: 'Oui. Les exercices partent de budgets, d’équipes et d’objectifs réalistes.' }, { question: 'Apprend-on à mesurer les résultats ?', answer: 'Oui. Les indicateurs essentiels sont reliés à des objectifs concrets.' }] },
];

export type Guide = {
  num: string;
  category: string;
  title: string;
  desc: string;
  readTime: string;
  image: string;
  content: string[];
};

export const guides: Guide[] = [
  { num: '01', category: 'Technologie', title: 'Les bases pour lancer un projet numérique', desc: 'Une méthode courte pour passer d’une idée à un premier périmètre concret.', readTime: '6 min', image: 'https://images.pexels.com/photos/30688909/pexels-photo-30688909.jpeg?auto=compress&cs=tinysrgb&w=1200', content: ['Commencez par le problème à résoudre, pas par l’outil à choisir.', 'Définissez un premier périmètre observable : un utilisateur, un besoin et une action principale.', 'Testez rapidement avec quelques utilisateurs et documentez les apprentissages avant d’élargir le projet.'] },
  { num: '02', category: 'Intelligence artificielle', title: 'Adopter l’IA avec méthode', desc: 'Les questions essentielles à poser avant d’introduire un outil d’intelligence artificielle.', readTime: '5 min', image: 'https://images.pexels.com/photos/9301262/pexels-photo-9301262.jpeg?auto=compress&cs=tinysrgb&w=1200', content: ['Identifiez une tâche répétitive et mesurez le temps qu’elle consomme aujourd’hui.', 'Vérifiez la qualité des données, la confidentialité et le rôle de la validation humaine.', 'Commencez par un usage limité, mesurez les résultats et formalisez les règles d’utilisation.'] },
  { num: '03', category: 'Carrière', title: 'Construire un portfolio qui parle', desc: 'Présenter ses compétences par des preuves simples, lisibles et contextualisées.', readTime: '4 min', image: 'https://images.pexels.com/photos/18188382/pexels-photo-18188382.jpeg?auto=compress&cs=tinysrgb&fit=crop&crop=top&w=1200&h=750', content: ['Choisissez deux ou trois projets représentatifs plutôt qu’une longue liste.', 'Expliquez le contexte, votre rôle, les choix réalisés et ce que vous avez appris.', 'Ajoutez un lien fonctionnel ou une démonstration lorsque cela est possible.'] },
  { num: '04', category: 'Compétences digitales', title: 'Organiser sa veille numérique', desc: 'Une routine réaliste pour apprendre sans se disperser.', readTime: '4 min', image: 'https://images.pexels.com/photos/8344842/pexels-photo-8344842.jpeg?auto=compress&cs=tinysrgb&fit=crop&crop=bottom&w=1200&h=750', content: ['Choisissez un thème prioritaire pour une période donnée.', 'Sélectionnez quelques sources fiables et notez les idées directement applicables.', 'Transformez chaque apprentissage en exercice, note ou partage avec votre équipe.'] },
];

export type Service = {
  num: string;
  title: string;
  desc: string;
  details: string[];
  icon: string;
};

export type ServiceDetail = {
  serviceNum: string;
  intro: string;
  whatWeDo: string[];
  benefits: string[];
  approach: string[];
  process: string[];
  faq: { question: string; answer: string }[];
};

export const serviceDetails: ServiceDetail[] = [
  { serviceNum: '01', intro: 'Des parcours pratiques pour développer les compétences numériques dont les équipes ont réellement besoin.', whatWeDo: ['Audit des besoins', 'Parcours sur mesure', 'Ateliers pratiques', 'Évaluation et certification'], benefits: ['Compétences directement applicables', 'Progression suivie', 'Formats flexibles', 'Accompagnement post-formation'], approach: ['Comprendre le contexte', 'Apprendre par la pratique', 'Mesurer les acquis', 'Ancrer les usages'], process: ['Cadrage', 'Conception du parcours', 'Déploiement', 'Bilan et suivi'], faq: [{ question: 'Les formations peuvent-elles être adaptées ?', answer: 'Oui. Le contenu, le rythme et le format sont ajustés au niveau et aux objectifs de chaque groupe.' }, { question: 'Proposez-vous des formations en entreprise ?', answer: 'Oui, les parcours peuvent être organisés dans vos locaux, sur le campus IBMS ou à distance.' }] },
  { serviceNum: '02', intro: 'Une démarche claire pour faire évoluer les outils, les pratiques et les compétences de votre organisation.', whatWeDo: ['Diagnostic de maturité', 'Feuille de route digitale', 'Priorisation des usages', 'Accompagnement du changement'], benefits: ['Décisions mieux priorisées', 'Adoption plus rapide', 'Risques mieux maîtrisés', 'Équipes impliquées'], approach: ['Écouter les équipes', 'Partir des usages', 'Avancer par étapes', 'Mesurer l’adoption'], process: ['Diagnostic', 'Recommandations', 'Pilote', 'Déploiement'], faq: [{ question: 'Par où commencer une transformation digitale ?', answer: 'Nous commençons par un diagnostic court des besoins, des outils existants et des priorités opérationnelles.' }, { question: 'Accompagnez-vous les équipes après le déploiement ?', answer: 'Oui. La formation et le suivi des usages font partie intégrante de notre accompagnement.' }] },
  { serviceNum: '03', intro: 'Des produits numériques utiles, accessibles et maintenables, conçus autour de vos utilisateurs.', whatWeDo: ['Cadrage fonctionnel', 'UX et prototypage', 'Développement web ou mobile', 'Mise en production'], benefits: ['Solution adaptée au terrain', 'Expérience utilisateur claire', 'Base technique évolutive', 'Suivi transparent'], approach: ['Valider avant de construire', 'Livrer par itérations', 'Tester avec les utilisateurs', 'Documenter la solution'], process: ['Besoin', 'Prototype', 'Développement', 'Livraison'], faq: [{ question: 'Quels types de solutions développez-vous ?', answer: 'Nous réalisons des plateformes web, des outils internes, des tableaux de bord et des applications mobiles.' }, { question: 'Travaillez-vous avec une équipe technique existante ?', answer: 'Oui. Nous pouvons compléter une équipe ou prendre en charge un projet de bout en bout.' }] },
  { serviceNum: '04', intro: 'Un regard indépendant pour clarifier vos choix technologiques et transformer vos enjeux en décisions concrètes.', whatWeDo: ['Analyse de l’existant', 'Architecture et choix techniques', 'Feuille de route', 'Appui à la décision'], benefits: ['Vision plus claire', 'Choix proportionnés', 'Moins de risques', 'Décisions documentées'], approach: ['Objectiver les options', 'Rester proche du besoin', 'Partager les arbitrages', 'Transmettre les méthodes'], process: ['Échange initial', 'Analyse', 'Restitution', 'Appui ciblé'], faq: [{ question: 'Le conseil peut-il porter sur un sujet précis ?', answer: 'Oui. Une mission peut concerner une architecture, un outil, un projet ou une organisation.' }, { question: 'Recevons-nous un livrable ?', answer: 'Chaque mission se conclut par une restitution claire et directement exploitable.' }] },
  { serviceNum: '05', intro: 'Un accompagnement humain pour aider les talents et les équipes à progresser dans la durée.', whatWeDo: ['Mentorat individuel', 'Coaching technique', 'Suivi de carrière', 'Mise en relation'], benefits: ['Objectifs mieux définis', 'Progression régulière', 'Confiance renforcée', 'Meilleure insertion'], approach: ['Fixer un cap', 'Pratiquer régulièrement', 'Recevoir des retours', 'Célébrer les progrès'], process: ['Diagnostic', 'Plan d’accompagnement', 'Points réguliers', 'Bilan'], faq: [{ question: 'À qui s’adresse l’accompagnement ?', answer: 'Il s’adresse aux apprenants, aux jeunes professionnels et aux équipes qui souhaitent structurer leur progression.' }, { question: 'Combien de temps dure le suivi ?', answer: 'La durée dépend de l’objectif. Elle est définie au démarrage et réévaluée avec le bénéficiaire.' }] },
];

export const services: Service[] = [
  {
    num: '01',
    title: 'Formation professionnelle',
    desc: 'Des programmes structurés et certifiants, conçus pour répondre aux besoins réels du marché.',
    details: ['Programmes modulaires', 'Certifications reconnues', 'Projets pratiques', 'Suivi individualisé'],
    icon: 'GraduationCap',
  },
  {
    num: '02',
    title: 'Transformation digitale',
    desc: "Accompagner les organisations dans leur passage au numérique, de la stratégie au déploiement.",
    details: ['Audit et diagnostic', 'Stratégie digitale', 'Formation des équipes', 'Conduite du changement'],
    icon: 'RefreshCw',
  },
  {
    num: '03',
    title: 'Développement de solutions',
    desc: 'Concevoir et déployer des outils technologiques sur mesure pour des besoins spécifiques.',
    details: ['Applications web', 'Plateformes mobiles', 'Outils internes', 'Intégrations API'],
    icon: 'Code',
  },
  {
    num: '04',
    title: 'Conseil',
    desc: 'Expertise stratégique et opérationnelle pour orienter les décisions technologiques.',
    details: ['Stratégie technologique', 'Architecture', 'Choix techniques', 'Optimisation'],
    icon: 'Lightbulb',
  },
  {
    num: '05',
    title: 'Accompagnement',
    desc: 'Suivi continu des talents et des équipes pour assurer la pérennité des compétences.',
    details: ['Mentorat', 'Coaching technique', 'Suivi de carrière', 'Insertion professionnelle'],
    icon: 'Users',
  },
];

export type Project = {
  num: string;
  title: string;
  category: string;
  status: string;
  desc: string;
  tech: string[];
  result: string;
  image: string;
  challenge: string;
  solution: string[];
  impact: string[];
  url?: string;
};

export const projects: Project[] = [
  {
    num: '01',
    title: 'AfriSight',
    category: 'Accessibilité & IoT',
    status: 'Prototype fonctionnel',
    desc: "Des lunettes intelligentes conçues pour faciliter les déplacements des personnes aveugles ou malvoyantes grâce à la détection d’obstacles et à des alertes vocales.",
    tech: ['ESP32-C3', 'Bluetooth Low Energy', 'React', 'Web Bluetooth', 'Synthèse vocale'],
    result: 'Détection d’obstacles et alertes vocales',
    image: '/assets/images/projects/afrisight.svg',
    challenge: "Les personnes aveugles ou malvoyantes peuvent rencontrer des obstacles difficiles à anticiper lors de leurs déplacements. AfriSight explore une assistance accessible, légère et connectée.",
    solution: [
      "Utilisation d’un capteur infrarouge relié à un microcontrôleur ESP32-C3 pour détecter un obstacle.",
      "Transmission des événements au téléphone par Bluetooth Low Energy.",
      "Connexion à une interface React permettant de recevoir les événements du dispositif.",
      "Déclenchement d’une alerte vocale lorsqu’un obstacle est détecté."
    ],
    impact: [
      "Prototype de détection d’obstacles et de transmission Bluetooth.",
      "Alerte vocale intégrée à l’application.",
      "Projet orienté vers une technologie plus inclusive et accessible.",
      "La reconnaissance visuelle avancée reste distincte du dispositif de détection décrit ici."
    ],
  },
  {
    num: '02',
    title: 'JËFAL',
    category: 'IA vocale & Fintech inclusive',
    status: 'En développement',
    desc: "Un agent économique vocal pensé pour aider les commerçants, artisans et petits entrepreneurs à suivre leur activité, avec une approche adaptée aux usages locaux et à la langue wolof.",
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Reconnaissance vocale'],
    result: 'Agent vocal métier en construction',
    image: '/assets/images/projects/jefal.svg',
    challenge: "De nombreux petits acteurs économiques suivent leurs ventes, dépenses, dettes et stocks dans des cahiers ou de mémoire. JËFAL vise à rendre la gestion quotidienne plus simple grâce à la voix.",
    solution: [
      "Conception d’un backend API avec FastAPI et une base de données PostgreSQL.",
      "Intégration en cours d’un modèle de reconnaissance vocale adapté au wolof.",
      "Structuration d’intentions métier comme l’enregistrement d’une vente, d’une dépense ou d’un remboursement.",
      "Développement progressif de la gestion des produits, du stock et du suivi de l’activité."
    ],
    impact: [
      "Approche voice-first adaptée aux réalités des petites activités économiques.",
      "Prise en compte des opérations commerciales courantes.",
      "Orientation vers une meilleure traçabilité de l’activité.",
      "Le produit est en développement : aucun déploiement à grande échelle n’est revendiqué."
    ],
  },
  {
    num: '03',
    title: 'JOJ Dakar Transport',
    category: 'Mobilité & Transport',
    status: 'Projet en développement',
    desc: "Une solution numérique orientée vers l’organisation du transport, la gestion des véhicules et les réservations, avec des interfaces adaptées aux différents rôles.",
    tech: ['TypeScript', 'React', 'Supabase'],
    result: 'Solution de gestion du transport en construction',
    image: '/assets/images/projects/joj-transport.svg',
    challenge: "La gestion du transport nécessite de coordonner les véhicules, les réservations et les informations entre les différents intervenants. Le projet explore une centralisation de ces opérations.",
    solution: [
      "Conception d’une interface web basée sur TypeScript.",
      "Structuration des fonctionnalités de gestion des véhicules et des réservations.",
      "Utilisation de Supabase dans l’architecture de l’application.",
      "Prise en compte des rôles des utilisateurs et de la synchronisation des données."
    ],
    impact: [
      "Centralisation envisagée des informations liées au transport.",
      "Organisation des opérations dans une interface numérique.",
      "Projet présenté comme étant en développement, sans chiffres de performance non vérifiés."
    ],
  },
  {
    num: '04',
    title: 'Pharmacie H24',
    category: 'Santé & Mobile',
    status: 'Projet mobile',
    desc: "Une application mobile dont l’objectif est de faciliter la recherche de pharmacies de garde et l’accès aux informations utiles pour le public.",
    tech: ['Dart', 'Flutter'],
    result: 'Application mobile en développement',
    image: '/assets/images/projects/pharmacie-h24.svg',
    challenge: "Trouver rapidement une pharmacie de garde peut être difficile lorsqu’on ne dispose pas d’informations pratiques facilement accessibles.",
    solution: [
      "Développement du projet avec l’écosystème Flutter et Dart.",
      "Conception d’une expérience mobile orientée vers la recherche d’informations.",
      "Orientation fonctionnelle vers la recherche de pharmacies de garde.",
      "La disponibilité en temps réel des pharmacies doit être confirmée par des données fiables avant d’être présentée comme opérationnelle."
    ],
    impact: [
      "Projet conçu autour d’un besoin concret d’accès à l’information en santé.",
      "Approche mobile adaptée à la consultation en déplacement.",
      "Aucune couverture nationale ni disponibilité en temps réel n’est revendiquée sans vérification."
    ],
  },
  {
    num: '05',
    title: 'MaxiDélices',
    category: 'Web & Commerce',
    status: 'Site vitrine',
    desc: "Un site vitrine professionnel destiné à présenter l’activité d’une pâtisserie et à renforcer sa présence sur le web.",
    tech: ['HTML', 'CSS', 'JavaScript'],
    result: 'Site vitrine web',
    image: '/assets/images/projects/maxidelices.svg',
    challenge: "Une activité de pâtisserie doit pouvoir présenter ses produits et son identité de manière claire, attractive et accessible sur différents écrans.",
    solution: [
      "Création d’une structure web avec HTML.",
      "Mise en forme des pages avec CSS.",
      "Ajout d’interactions avec JavaScript.",
      "Conception d’une présentation adaptée à une activité commerciale."
    ],
    impact: [
      "Présence numérique dédiée à la pâtisserie.",
      "Présentation structurée de l’activité et de son identité.",
      "Technologies web standards, légères et faciles à maintenir."
    ],
  },
  {
    num: '06',
    title: 'Panafrica Étude & Voyage',
    category: 'Web & Services',
    status: 'Site vitrine',
    desc: "Un site vitrine pour une structure spécialisée dans l’accompagnement autour des études et des voyages.",
    tech: ['HTML', 'CSS', 'JavaScript'],
    result: 'Site vitrine web',
    image: '/assets/images/projects/panafrica.svg',
    challenge: "Les personnes intéressées par des études ou un projet de voyage ont besoin de comprendre les services proposés et de trouver facilement les informations utiles.",
    solution: [
      "Conception d’une présence web dédiée à la structure.",
      "Organisation des contenus pour présenter les services.",
      "Utilisation des technologies HTML, CSS et JavaScript.",
      "Orientation vers une navigation claire et une présentation professionnelle."
    ],
    impact: [
      "Espace web dédié à la présentation des services.",
      "Accès centralisé aux informations de la structure.",
      "Aucun volume de visiteurs ni résultat commercial n’est avancé sans données vérifiables."
    ],
  },

  {
    num: '07',
    title: 'SESAMA Academy',
    category: 'Éducation & Formation',
    status: 'Site en ligne',
    desc: 'Une plateforme dédiée à la formation et à l’apprentissage.',
    tech: ['Web', 'JavaScript', 'Vercel'],
    result: 'Plateforme de formation en ligne',
    image: '/assets/images/projects/sesama-academy.svg',
    url: 'https://sesama-academy.vercel.app',
    challenge: 'Faciliter la présentation des formations et l’accès aux informations pédagogiques.',
    solution: [
      'Conception d’une présence numérique consacrée à la formation.',
      'Organisation des contenus pour faciliter la découverte des parcours.',
      'Mise à disposition d’un site accessible en ligne.'
    ],
    impact: [
      'Une présence numérique dédiée à la formation.',
      'Un point d’accès en ligne aux informations de la plateforme.'
    ],
  },
  {
    num: '09',
    title: 'Infosits',
    category: 'Éducation & Gestion scolaire',
    status: 'Plateforme en ligne',
    desc: 'Une plateforme de gestion intégrée qui numérise le fonctionnement de l’établissement : suivi des étudiants, gestion du personnel et organisation des activités scolaires depuis un même espace.',
    tech: ['Gestion scolaire', 'Suivi des étudiants', 'Gestion du personnel', 'Numérisation'],
    result: 'Gestion centralisée et numérisée de l’établissement',
    image: '/assets/images/projects/infosits.svg',
    url: 'https://campus-infosit.vercel.app/',
    challenge: 'La gestion d’un établissement mobilise de nombreuses informations liées aux étudiants, au personnel et aux activités quotidiennes. Infosits propose de réunir ces processus dans une plateforme numérique pour faciliter leur suivi et leur organisation.',
    solution: [
      'Centralisation de la gestion de l’établissement dans une plateforme accessible en ligne.',
      'Numérisation du suivi des étudiants et des informations qui les concernent.',
      'Prise en charge de la gestion du personnel et des opérations administratives associées.',
      'Organisation des activités de l’établissement au sein d’un même environnement numérique.'
    ],
    impact: [
      'Les informations de l’établissement sont réunies dans un espace numérique.',
      'Le suivi des étudiants et du personnel est intégré à la gestion globale.',
      'La plateforme accompagne la numérisation des opérations de l’établissement.',
      'Accès à la plateforme Infosits depuis le lien dédié.'
    ],
  },
];



export type TeamMember = {
  num: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  expertise: string[];
  email: string;
  linkedin: string;
};

export const team: TeamMember[] = [
  {
    num: '01',
    name: 'Mouhamed Ndiaye',
    role: 'CEO d’IBMS',
    image: images.team1,
    bio: 'Mouhamed Ndiaye pilote la vision stratégique d’IBMS et accompagne le développement de l’entreprise autour de l’informatique, de la formation et de l’innovation numérique.',
    expertise: ['Leadership', 'Stratégie', 'Innovation'],
    email: 'contact@ibms.sn',
    linkedin: 'https://www.linkedin.com',
  },
  {
    num: '02',
    name: 'Abdou Aziz SECK',
    role: 'Développeur full-stack et spécialiste en machine learning',
    image: images.team2,
    bio: 'Abdou Aziz SECK conçoit des solutions digitales robustes et applique les méthodes du machine learning pour transformer des idées en produits concrets et exploitables.',
    expertise: ['Full Stack', 'Machine Learning', 'Architecture'],
    email: 'contact@ibms.sn',
    linkedin: 'https://www.linkedin.com',
  },
  {
    num: '03',
    name: 'Justesse Imelda OYENGA',
    role: 'Formatrice senior',
    image: images.team3,
    bio: 'Justesse Imelda OYENGA anime des parcours de formation structurés, pédagogiques et orientés résultats, avec un fort souci de transmission et d’accompagnement.',
    expertise: ['Pédagogie', 'Formation', 'Accompagnement'],
    email: 'contact@ibms.sn',
    linkedin: 'https://www.linkedin.com',
  },
  {
    num: '04',
    name: 'Sidy WADE',
    role: 'Coach-formateur et doctorant en IA',
    image: images.team4,
    bio: 'Sidy WADE accompagne les apprenants et les professionnels avec une approche centrée sur la pratique, la réflexion critique et les usages avancés de l’intelligence artificielle.',
    expertise: ['IA', 'Coaching', 'Mentorat'],
    email: 'contact@ibms.sn',
    linkedin: 'https://www.linkedin.com',
  },
  {
    num: '05',
    name: 'Salimata Traoré',
    role: 'Développeuse',
    image: images.team5,
    bio: 'Salimata Traoré développe des solutions web et mobiles avec un sens fort de la qualité, de l’expérience utilisateur et de la mise en production.',
    expertise: ['Développement', 'UI/UX', 'Qualité'],
    email: 'contact@ibms.sn',
    linkedin: 'https://www.linkedin.com',
  },
];

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

export const stats: Stat[] = [
  { value: 500, suffix: '+', label: 'Étudiants accompagnés' },
  { value: 13, suffix: '', label: 'Formations' },
  { value: 98, suffix: '%', label: 'Taux de satisfaction' },
  { value: 6, suffix: '+', label: 'Partenaires' },
];

export type EventItem = {
  date: string;
  month: string;
  /** Date complète affichée sur la carte. */
  when: string;
  title: string;
  type: string;
  desc: string;
  image: string;
  imageAlt: string;
  location: string;
  time: string;
  cta: string;
  href: string;
  longDesc: string[];
};

const waEvent = (message: string) => `https://wa.me/221773962707?text=${encodeURIComponent(message)}`;

export const events: EventItem[] = [
  { date: '6', month: 'JANV', when: 'Mercredi 6 janvier, à partir de 20 h, en ligne', title: 'Le Grand Tour des Opportunités 2027', type: 'En ligne', desc: 'Emplois, stages, financements et entreprises qui recrutent : le tour de l’année en une soirée.', image: '/assets/images/nouveautes/ev_tour.jpg', imageAlt: 'Deux jeunes regardent un téléphone', location: 'En ligne', time: 'À partir de 20 h', cta: 'Je participe', href: waEvent('Bonjour IBMS, je veux participer au Grand Tour des Opportunités du 6 janvier.'), longDesc: [
    'Emplois, stages, financements et entreprises qui recrutent : le tour de l’année en une soirée.',
    'Écris-nous sur WhatsApp pour participer.'
  ] },
  { date: '9', month: 'JANV', when: 'Samedi 9 janvier, en ligne', title: 'Masterclass cybersécurité', type: 'En ligne', desc: 'Reconnaître les arnaques et protéger ses comptes, son téléphone et sa famille.', image: '/assets/images/nouveautes/ev_cyber.jpg', imageAlt: 'Un homme se cache les yeux devant son téléphone', location: 'En ligne', time: 'Heure communiquée sur WhatsApp', cta: 'Je participe', href: waEvent('Bonjour IBMS, je veux participer à la masterclass cybersécurité du 9 janvier.'), longDesc: [
    'Reconnaître les arnaques et protéger ses comptes, son téléphone et sa famille.',
    'Écris-nous sur WhatsApp pour participer.'
  ] },
  { date: '18', month: 'JANV', when: 'Lundi 18 janvier, Thiès et Dakar', title: 'La rentrée IBMS', type: 'Rentrée', desc: 'Les formations commencent, sur place ou en ligne.', image: '/assets/images/nouveautes/ev_rentree.jpg', imageAlt: 'Un professionnel souriant devant son ordinateur', location: 'Thiès, Dakar ou en ligne', time: 'Selon la formation choisie', cta: 'Je m’inscris', href: 'https://tally.so/r/Nq0240', longDesc: [
    'Les formations commencent, sur place ou en ligne.',
    'Choisis ta formation et inscris-toi en ligne.'
  ] },
];

export type Article = {
  num: string;
  slug?: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  author: string;
  authorRole?: string;
  magazine?: boolean;
  excerpt: string;
  image: string;
  content: string[];
};

export const articlePath = (article: Article) => `/blog/${article.slug ?? article.num}`;

export const articles: Article[] = [
  { num: "09", slug: "lia-en-wolof-et-en-pulaar-comment-elle-peut-nous-profiter", category: "Intelligence artificielle", date: "2 janv. 2027", readTime: "6 min", title: "L'IA en wolof et en pulaar : comment elle peut nous profiter", author: "Mouhamed Ndiaye", authorRole: "CEO IBMS", magazine: true, excerpt: "Santé, école, commerce, agriculture : ce que change une technologie qui parle enfin nos langues.", image: "https://images.pexels.com/photos/5945237/pexels-photo-5945237.jpeg?auto=compress&cs=tinysrgb&w=1200", content: [
    "Mame Diarra a soixante ans. Elle parle un wolof magnifique, mais elle ne lit pas le français. Quand elle reçoit une ordonnance, elle attend que son petit-fils rentre de l'école pour la comprendre.",
    "Elle n'est pas seule. En 2021, l'agence de la statistique comptait près d'une personne sur deux qui ne savait ni lire ni écrire, et plus de six sur dix à la campagne. Pour elles, la voix est la porte la plus simple vers le numérique.",
    "Maintenant, imagine qu'elle pose la question à son téléphone, en wolof, et que le téléphone lui réponde en wolof. Ce n'est plus un rêve lointain. Au Sénégal, des équipes y travaillent déjà.",
    "> Une technologie qui ne parle pas ta langue te laisse à la porte.",
    "## Kiriku, une IA née au Sénégal",
    "Retiens ce nom : Kiriku. C'est une famille de modèles d'IA développée au Sénégal par AI Hub Senegal, avec le ministère chargé du Numérique et l'Ambassade de France. Les linguistes du Centre de linguistique appliquée de Dakar y ont travaillé.",
    "Kiriku a deux talents. Le premier est d'écouter : il transforme en texte ce que tu dis en wolof, en pulaar ou en sérère. Le second est de parler : il lit un texte à voix haute dans ces langues.",
    "Pour l'entraîner, il a fallu 210 heures de voix. Une partie vient de Kallaama, un travail auquel a participé l'École polytechnique de Thiès : des agriculteurs enregistrés à Kaolack, Louga, Matam, Podor, Saint-Louis ou Tambacounda. Quand Kiriku comprend le pulaar, c'est aussi grâce à eux.",
    "Le plus important : Kiriku est ouvert. Un étudiant de Thiès ou une startup de Dakar peut le télécharger et construire son propre outil dessus. En octobre 2026, un concours l'a montré : 74 candidatures, 15 équipes retenues et trois projets récompensés.",
    "Il n'est pas parfait. En août, le modèle consacré au wolof se trompait encore sur environ un mot sur cinq. C'est un début solide, pas une fin.",
    "> Nous ne sommes plus seulement des clients de l'IA. Nous commençons à la fabriquer.",
    "## Pour notre santé",
    "Le troisième prix du concours est allé à Sunuchat. C'est un assistant sur WhatsApp qui répond par la voix, en wolof ou en pulaar, à partir de sources officielles. Il aide à lire une ordonnance, envoie des rappels et indique la pharmacie de garde.",
    "Pour une femme enceinte dans un village du Fouta, entendre en pulaar la date de sa prochaine visite, cela peut tout changer.",
    "Pense aussi à l'hôpital. Un patient qui ne parle que pulaar arrive devant une infirmière qui parle wolof. Un outil qui traduit la voix peut les aider à se comprendre dès l'accueil.",
    "![Une soignante prend la tension d'une femme](https://images.pexels.com/photos/8248293/pexels-photo-8248293.jpeg?auto=compress&cs=tinysrgb&w=1200)",
    "Attention quand même : une IA peut se tromper. Elle informe, elle rappelle, elle oriente. Elle ne remplace ni l'infirmier, ni le médecin.",
    "## Pour notre éducation",
    "Un enfant apprend mieux quand il comprend ce qu'on lui dit. L'école sénégalaise a commencé ce chemin : plus de 640 000 élèves de CI et de CP ont des manuels en langues nationales. Les responsables du programme parlent de résultats encourageants en lecture et en mathématiques. Ils disent aussi qu'il manque encore des manuels et des formations.",
    "![Une enseignante devant le tableau, dans une classe](https://images.pexels.com/photos/35610368/pexels-photo-35610368.jpeg?auto=compress&cs=tinysrgb&w=1200)",
    "Les mots de la science arrivent aussi. À Dakar, la plateforme Sentermino rassemble des termes de mathématiques, de physique-chimie et de sciences de la vie en wolof, en pulaar et en sérère. Un professeur peut enfin nommer les choses dans la langue de ses élèves.",
    "L'IA peut aider là où les moyens manquent : préparer un exercice en pulaar, lire une histoire à voix haute, réexpliquer une leçon de calcul autant de fois qu'il le faut. L'enseignant garde la main. Il gagne du temps.",
    "> Comprendre dans sa langue, puis s'ouvrir aux autres.",
    "## Pour notre commerce",
    "Ibou tient une boutique à Thiès. Il compte vite, mais il n'écrit pas ses crédits. Le deuxième prix du concours, Tewlu Kaddu, est fait pour des commerçants comme lui : il enregistre les ventes, les crédits et le stock, et demande une confirmation avant chaque opération.",
    "Le soir, Ibou peut dire : « Fatou a pris deux kilos de sucre à crédit. » À la fin du mois, il sait qui lui doit quoi. Il évite les disputes, et il a des chiffres à montrer quand il demande un prêt.",
    "Le premier prix, TekTalma, aide à se déplacer. Tu demandes ton chemin à la voix, et il te donne la ligne, l'arrêt et la durée du trajet.",
    "Des entreprises paient déjà pour ce savoir-faire. La startup Andakia, avec son assistant AWA qui parle wolof, transcrit et analyse des milliers d'heures d'enregistrements pour ses clients.",
    "## Pour notre économie",
    "Plus d'une personne sur deux travaille, de près ou de loin, autour de l'agriculture. C'est là que la voix peut peser lourd.",
    "Samba cultive l'oignon près de Podor. S'il reçoit à la voix, en pulaar, la météo et un conseil sur la maladie qui touche ses plants, il peut agir le jour même et sauver une partie de sa récolte.",
    "![Un agriculteur souriant au milieu de ses plants](https://images.pexels.com/photos/34705724/pexels-photo-34705724.jpeg?auto=compress&cs=tinysrgb&w=1200)",
    "Fin octobre, le Sénégal et la Fondation Gates ont d'ailleurs lancé un partenariat sur l'IA. Les premiers essais annoncés concernent l'agriculture, la santé et l'éducation.",
    "Et cela crée des métiers : des gens pour enregistrer et transcrire les voix, corriger les textes, créer les applications et former les commerçants. Pendant les Jeux olympiques de la jeunesse, de jeunes Sénégalais ont déjà montré leur talent avec Coumba IA, un assistant qui parlait wolof et peul parmi 80 langues.",
    "## Ce qui peut coincer",
    "Un prototype n'est pas encore un service. Il faut le tester avec de vraies personnes, le corriger et trouver de quoi le faire vivre.",
    "Il y a aussi la confiance. Une voix, c'est une donnée personnelle. Avant de parler à un outil, demande-toi qui garde l'enregistrement, et pourquoi.",
    "Enfin, nos langues ne se limitent pas au wolof. Le pulaar, le sérère, le diola, le mandingue et le soninké ont aussi besoin de voix, de textes et de gens qui s'en occupent.",
    "## Et toi, que peux-tu faire ?",
    "1. Essaie : pose une question en wolof ou en pulaar à un assistant comme ChatGPT, Gemini ou Claude. Note ce qu'il comprend et ce qu'il rate.",
    "2. Apprends à bien écrire ta langue. Ceux qui savent écrire le wolof et le pulaar seront précieux pour corriger et entraîner ces outils.",
    "3. Cherche un problème près de chez toi : une file d'attente, un carnet de crédits, une notice que personne ne lit. C'est là que naît un bon projet.",
    "> La langue de ta grand-mère peut devenir la langue de ton innovation.",
    "Et si tu veux apprendre à créer ce genre d'outils, la rentrée IBMS est le 18 janvier, à Dakar, à Thiès et en ligne.",
    "Et toi, quel service aimerais-tu utiliser dans ta langue ?",
    "Sources : OSIRIS, 19 août 2026 (modèles Kiriku) et 16 octobre 2026 (projets récompensés) ; Dakaractu, 16 octobre 2026 (données vocales et concours) ; Gauthier, Ndiaye et Guissé, 2024 (Kallaama, chiffres de l'ANSD et part de l'agriculture) ; APAnews, 2026 (élèves et manuels) ; AllAfrica, 13 décembre 2026 (école bilingue), 17 septembre 2025 (Sentermino), 30 octobre 2026 (Fondation Gates) et 16 novembre 2026 (Coumba IA) ; OSIRIS, 1er juillet 2025 (AWA). Mame Diarra, Ibou, Fatou et Samba sont des personnages imaginés. Photos : Pexels.",
  ] },
  { num: "08", slug: "ce-que-2026-nous-apprend-pour-mieux-se-comporter-en-2027", category: "Numérique et société", date: "31 déc. 2026", readTime: "7 min", title: "Ce que 2026 nous apprend pour mieux se comporter en 2027 : développement, affaires, société", author: "Mouhamed Ndiaye", authorRole: "CEO IBMS", magazine: true, excerpt: "IA, cybersécurité, innovation : trois leçons de l'année, des exemples de chez nous et un petit dictionnaire pour bien démarrer.", image: "https://images.pexels.com/photos/3000301/pexels-photo-3000301.jpeg?auto=compress&cs=tinysrgb&w=1200", content: [
    "Nous nous sommes souhaité une bonne année. Prenons maintenant cinq minutes pour regarder ce que 2026 nous a appris.",
    "L'intelligence artificielle est entrée dans le travail de tous les jours. Des services de l'État ont été attaqués. Le Sénégal a misé sur ses propres technologies. Et des robots à forme humaine ont commencé à entrer dans les usines. Rien de tout cela ne prédit l'avenir. Mais tout cela peut nous aider à mieux décider.",
    "> On ne choisit pas ce que 2027 apportera. On choisit comment on s'y prépare.",
    "## Ce que 2026 nous a montré",
    "L'IA d'abord. Une enquête a interrogé 4 398 entreprises dans 20 pays d'Afrique francophone, dont le Sénégal. Environ une sur trois utilise l'IA. Elles s'en servent surtout pour vendre et communiquer.",
    "Et ce qui bloque le plus les autres, ce n'est pas le prix. C'est le manque de compétences.",
    "La sécurité ensuite. En février, une attaque a touché la Direction de l'automatisation des fichiers. La production des cartes d'identité est restée suspendue jusqu'en avril. En mai, ce fut le tour du Trésor public. En août, les députés ont approuvé une loi pour protéger les systèmes les plus sensibles.",
    "L'innovation enfin. En octobre, un concours a retenu 15 équipes sur 74 candidatures pour créer des outils vocaux en wolof, en pulaar et en sérère. La technologie commence à parler comme nous.",
    "## Développement : apprends avant d'en avoir besoin",
    "Puisque ce sont les compétences qui manquent, c'est là que tu peux prendre de l'avance. Pas besoin de tout savoir. Il faut une compétence, une vraie, et un projet pour la montrer.",
    "Prenons un exemple. Moussa vient d'avoir son bac. Chaque soir, il passe trente minutes à apprendre à faire des tableaux avec un tableur. En février, il propose à la boutique du quartier de suivre ses stocks. Il n'a pas encore de diplôme dans ce domaine, mais il a déjà quelque chose à montrer.",
    "![Un jeune homme cherche la solution avec son équipe, ordinateur en main](https://images.pexels.com/photos/6490592/pexels-photo-6490592.jpeg?auto=compress&cs=tinysrgb&w=1200)",
    "Les outils viennent du monde entier : ChatGPT, Claude, Gemini, Canva, Google Sheets. Les problèmes à résoudre, eux, sont ici. C'est ce mélange qui fait ta force.",
    "> L'outil vient d'ailleurs. L'idée peut venir de ton quartier.",
    "## Affaires : note, regarde, décide",
    "Une donnée, c'est une information notée et facile à retrouver : une vente, un client, un stock, un retard de paiement.",
    "Awa vend des jus à Thiès. Chaque soir, elle note quatre choses : la date, le parfum, la quantité et le montant. Au bout d'un mois, elle voit que le bissap part surtout le vendredi et que le gingembre reste. Elle change ses achats, et elle jette moins.",
    "![Une commerçante souriante derrière son étal](https://images.pexels.com/photos/8637299/pexels-photo-8637299.jpeg?auto=compress&cs=tinysrgb&w=1200)",
    "Une couturière peut demander à une IA trois messages WhatsApp pour annoncer ses modèles de Korité. Elle donne ses prix et ses délais, elle corrige avec ses mots, puis elle envoie.",
    "Et cette compétence peut se vendre. Tu peux tenir le tableau de ventes d'une boutique, préparer un bilan chaque mois pour un commerçant, ou faire une petite étude de quartier pour quelqu'un qui veut ouvrir un commerce.",
    "Une seule règle : on vend une analyse, jamais les noms ni les numéros des clients. Au Sénégal, la loi protège les données personnelles.",
    "> Sans données, on devine. Avec quatre colonnes, on commence à décider.",
    "## Société : protège les tiens",
    "Quand une grande administration est attaquée, tout le monde le voit. Quand ta tante perd l'argent de la tontine à cause d'un faux message, personne n'en parle. Pourtant, c'est le même problème.",
    "Tu reçois ce message : « Votre compte sera bloqué, envoyez-nous le code reçu par SMS. » C'est un piège. Un vrai service client ne demande pas ce code. Ne réponds pas, et appelle toi-même le numéro officiel.",
    "![Un jeune homme aide une femme à utiliser son téléphone](https://images.pexels.com/photos/8497851/pexels-photo-8497851.jpeg?auto=compress&cs=tinysrgb&w=1200)",
    "Mieux se comporter en ligne, c'est aussi vérifier avant de partager, demander avant de publier la photo de quelqu'un, et prendre le temps d'expliquer à ceux qui savent moins.",
    "Et demain, imagine un commerçant qui dicte en wolof : « J'ai vendu trois sacs de riz », et l'outil note la vente à sa place. Une technologie qui parle nos langues peut faire entrer dans le numérique ceux qui en sont restés à la porte.",
    "Et puis, il y a Bouki. Grâce à l'IA, l'hyène de nos contes est devenue une vedette de TikTok. En boubou, en policier ou licencié dès son premier jour de travail, Bouki nous fait rire, souvent en wolof.",
    "![Bouki en boubou blanc, une image créée avec l'IA et vue sur les réseaux sociaux](/assets/images/bouki.jpg)",
    "Pour des enfants, c'est peut-être aussi la première rencontre avec l'IA. Savent-ils que ces images sont fabriquées ? Qu'est-ce que cela change dans leur tête, et dans leur façon de vivre avec les autres ? Nous consacrerons bientôt un article entier à Bouki et aux enfants, du côté de la psychologie et de la sociologie.",
    "## À quoi s'attendre en 2027",
    "Voici notre lecture. Ce sont des hypothèses, pas des certitudes.",
    "Il y aura plus d'IA, et plus de tri. Dans l'enquête, 62 % des entreprises qui l'utilisent veulent augmenter leurs dépenses. Mais le cabinet Gartner prévoit que plus de 40 % des projets d'agents IA seront abandonnés d'ici fin 2027. Un projet sans besoin clair ne tient pas.",
    "Les attaques viseront aussi les plus petits. Une boutique ou une école garde des noms, des numéros et des paiements. C'est assez pour intéresser un escroc.",
    "Les outils se rapprocheront de nous. Si les projets vocaux aboutissent, parler à un service numérique dans sa langue deviendra plus courant.",
    "Et les robots arrivent parmi nous. Plus de cinq millions de robots travaillent déjà dans les usines du monde. Des robots à forme humaine commencent à les rejoindre : un cabinet en prévoit 90 000 livrés en 2027, même s'il vient de baisser son chiffre.",
    "Peut-être qu'un jour, nous les croiserons au travail ou dans la rue, comme une nouvelle espèce parmi les hommes. L'image fait rêver, et elle fait un peu peur. Mais un robot reste une machine : c'est à nous de décider ce qu'on lui confie.",
    "Au Sénégal, des jeunes s'y préparent déjà. En 2026, un concours a invité les 10 à 18 ans à construire et programmer des robots pour la sécurité alimentaire. Pour sa première participation au World Robot Olympiad, à Singapour, le Sénégal est revenu avec une médaille de bronze. Et chez nous, avec Force-n, des jeunes ont découvert la robotique par la pratique.",
    "Imagine un petit robot qui mesure l'humidité du sol dans un champ des Niayes et qui ouvre l'eau seulement quand il le faut. Pas besoin d'une usine pour commencer : une carte électronique, un capteur, un moteur et un peu de code suffisent pour un premier projet.",
    "> Le robot de demain peut naître dans une salle de classe de Thiès.",
    "## Petit dictionnaire pour bien démarrer",
    "1. IA : un programme qui écrit, traduit, classe ou crée des images à partir d'exemples. Tu peux lui faire préparer la description d'un produit à vendre.",
    "2. Prompt : la consigne que tu donnes à une IA. « Écris une annonce de 50 mots pour mes jus de bissap à Dakar. »",
    "3. Agent IA : une IA qui enchaîne plusieurs tâches presque seule, comme trier les demandes de clients et préparer les réponses.",
    "4. Donnée : une information notée et facile à retrouver, comme le nombre de sacs de riz vendus lundi.",
    "5. Hameçonnage : un faux message qui cherche à voler un code ou de l'argent, par exemple un SMS qui annonce un gain.",
    "6. Double vérification : une deuxième preuve demandée en plus du mot de passe, comme le code PIN de WhatsApp.",
    "7. Rançongiciel : un logiciel qui bloque tes fichiers et réclame de l'argent. Une école ne peut plus ouvrir ses listes d'élèves.",
    "8. Sauvegarde : une copie de tes fichiers, gardée ailleurs. Même un cahier de ventes photographié, c'est déjà un début.",
    "9. Robot : une machine qui capte ce qui se passe autour d'elle, décide grâce à un programme, puis agit. Il peut arroser, trier ou transporter.",
    "## Trois décisions à prendre dès janvier",
    "1. Développement : choisis une compétence et donne-lui trente minutes par jour.",
    "2. Affaires : note une seule chose chaque soir pendant un mois, tes ventes ou tes dépenses.",
    "3. Société : active la vérification en deux étapes sur WhatsApp et sur ton e-mail, puis aide un parent à le faire.",
    "> Celui qui commence en janvier aura déjà un mois d'avance en février.",
    "Et si tu veux commencer avec nous, la rentrée IBMS est le 18 janvier, à Dakar, à Thiès et en ligne.",
    "Bonne année 2027 ! Et toi, qu'est-ce que 2026 t'a appris ?",
    "Sources : OSIRIS, 10 décembre 2026 (enquête ITC et CPCCAF sur les PME d'Afrique francophone) ; OSIRIS, 23 août 2026 (attaques et loi sur la sécurité numérique) ; APS, reprise par OSIRIS, 31 décembre 2026 (concours vocal) ; APS, 15 octobre 2026, et TikTok (Bouki et l'IA) ; Propagated, décembre 2026 (prévision de Gartner) ; Digital Business Africa, 2026 (concours de robotique) ; Ndarinfo (médaille au World Robot Olympiad) ; Euronews, 29 septembre 2026 (robots dans les usines) ; eWeek, 23 décembre 2026, et TMC Insight, 26 décembre 2026 (robots à forme humaine). Moussa, Awa et la couturière sont des personnages imaginés. Photos : Pexels."
  ] },
  { num: "07", slug: "que-faut-il-apprendre-en-2027", category: "Métiers et compétences", date: "31 déc. 2026", readTime: "4 min", title: "Que faut-il apprendre en 2027 : les métiers qui montent et comment te préparer", author: "Mouhamed Ndiaye", authorRole: "CEO IBMS", magazine: true, excerpt: "Métiers qui montent, métiers qui reculent, compétences à acquérir : ce que disent les grands rapports, et par où commencer.", image: "https://images.pexels.com/photos/34708698/pexels-photo-34708698.jpeg?auto=compress&cs=tinysrgb&w=1200", content: [
    "Demain, c'est 2027. Et une question revient dans les maisons : « Qu'est-ce que je dois apprendre pour trouver du travail ? »",
    "Personne ne connaît l'avenir. Mais de grands rapports publiés en 2026 donnent des indices solides. Nous les avons lus pour toi, et voici ce qu'il faut retenir.",
    "## Le travail change, il ne disparaît pas",
    "En décembre 2026, le Forum économique mondial a publié son rapport sur l'avenir de l'emploi. D'ici 2032, il prévoit dans le monde 217 millions d'emplois créés et 128 millions supprimés. Cela fait 89 millions d'emplois en plus.",
    "Mais il y a un « mais ». Sur 100 travailleurs, 64 auront besoin de se former. Et 14 risquent de ne pas recevoir cette formation.",
    "> La vraie différence se fera entre ceux qui apprennent et ceux qui attendent.",
    "## Les métiers qui montent",
    "Parmi les métiers qui progressent le plus vite, on trouve les spécialistes de l'intelligence artificielle, les ingénieurs en énergie solaire et les ingénieurs en environnement.",
    "Ils partent d'un petit nombre. En quantité, ce sont les métiers de l'agriculture, du bâtiment et des soins infirmiers qui ajoutent le plus d'emplois. Le numérique n'est pas la seule porte.",
    "## Les métiers qui reculent",
    "Les caissiers, les magasiniers chargés des stocks et les assistants administratifs sont parmi les postes les plus touchés. Le rapport annonce aussi un recul de 22 % pour les développeurs web et de 16 % pour les testeurs de logiciels.",
    "Faut-il arrêter d'apprendre le code ? Non. Mais savoir seulement assembler des pages ne suffira plus. Il faut apprendre à construire avec l'IA, à vérifier ce qu'elle produit et à résoudre un vrai problème pour un vrai client.",
    "![Construire ses compétences, un projet après l'autre](https://images.pexels.com/photos/39219944/pexels-photo-39219944.jpeg?auto=compress&cs=tinysrgb&w=1200)",
    "## Les compétences à apprendre",
    "L'IA vient en tête : 82 % des employeurs interrogés s'attendent à ce que son importance grandisse. Viennent ensuite l'usage des données et de l'automatisation, puis la cybersécurité et les réseaux.",
    "Les qualités humaines comptent tout autant : la curiosité, la créativité, l'esprit d'analyse, la capacité à s'adapter et à travailler avec les autres. Environ 40 % des compétences clés devraient changer d'ici 2032.",
    "## Ce que la tech prépare pour 2027",
    "Le cabinet Gartner a publié en octobre 2026 ses grandes tendances. On y trouve des IA qui comprennent la voix, des outils qui encadrent les IA qui écrivent du code, la protection des identités de ces IA et la souveraineté technologique, c'est-à-dire ne pas dépendre d'un seul fournisseur.",
    "En clair : il faudra des personnes capables de piloter l'IA, de la surveiller et de la sécuriser.",
    "![Protéger les données devient un métier à part entière](https://images.pexels.com/photos/5926382/pexels-photo-5926382.jpeg?auto=compress&cs=tinysrgb&w=1200)",
    "## Et en Afrique ?",
    "Selon la GSMA, qui représente les opérateurs mobiles, environ 63 % des Africains vivent dans une zone couverte par l'internet mobile sans l'utiliser. Le prix des appareils et le manque de compétences numériques font partie des freins.",
    "Au Sénégal, le New Deal Technologique vise 100 000 diplômés du numérique par an et 150 000 emplois directs d'ici 2034. Ce sont des objectifs, pas encore des résultats.",
    "Ceux qui savent expliquer le numérique aux autres auront donc un rôle précieux : former, accompagner, traduire dans les langues de chez nous.",
    "![Apprendre ensemble pour avancer plus loin](https://images.pexels.com/photos/17794188/pexels-photo-17794188.jpeg?auto=compress&cs=tinysrgb&w=1200)",
    "## Comment te préparer, dès janvier",
    "1. Choisis un seul domaine : IA au travail, données, cybersécurité, développement ou communication digitale.",
    "2. Bloque trente minutes par jour. La régularité vaut mieux qu'une grande résolution oubliée en février.",
    "3. Utilise l'IA sur une vraie tâche, et vérifie toujours ses réponses.",
    "4. Réalise un projet concret à montrer : une page, un tableau de bord, une campagne.",
    "5. Ne reste pas seul. Rejoins une formation, un groupe ou un mentor.",
    "> En 2027, ton meilleur diplôme sera ta capacité à continuer d'apprendre.",
    "Et si tu veux commencer avec nous, la rentrée IBMS est le 18 janvier, à Dakar, à Thiès et en ligne.",
    "Dis-nous : quelle compétence veux-tu apprendre en 2027 ?",
    "Sources : Forum économique mondial, « Future of Jobs Report 2027 », décembre 2026 ; Gartner, tendances technologiques 2027, 20 octobre 2026 ; GSMA, « The Mobile Economy Africa 2026 », 16 juin 2026 ; allAfrica, 10 juin 2025 (New Deal Technologique). Photos : Pexels."
  ] },
  { num: "06", slug: "cest-sa-voix-cest-son-visage-mais-ce-nest-pas-lui", category: "Intelligence artificielle", date: "30 déc. 2026", readTime: "5 min", title: "C'est sa voix, c'est son visage, mais ce n'est pas lui : comment distinguer le vrai du faux", author: "Mouhamed Ndiaye", authorRole: "CEO IBMS", magazine: true, excerpt: "Un appel de ta mère, une vidéo d'un médecin connu : et si c'était faux ? Comment protéger les tiens quand tes yeux et tes oreilles ne suffisent plus.", image: "https://images.pexels.com/photos/13076194/pexels-photo-13076194.jpeg?auto=compress&cs=tinysrgb&w=1200", content: [
    "Ton téléphone sonne. C'est ta mère. Elle pleure. « Mon fils, j'ai eu un problème, envoie-moi 50 000 francs, vite. »",
    "Tu ne réfléchis pas. C'est ta mère. Tu ouvres l'application, tu envoies.",
    "Le soir, tu l'appelles pour prendre des nouvelles. Elle rit : « Quel problème ? Je ne t'ai pas appelé. »",
    "Cette scène est inventée. Mais des arnaques à la voix clonée ont été signalées au Sénégal, et la Commission de protection des données personnelles a donné l'alerte en novembre 2026.",
    "> C'était sa voix. Ce n'était pas elle.",
    "![Un jeune homme face à son reflet](https://images.pexels.com/photos/36170593/pexels-photo-36170593.jpeg?auto=compress&cs=tinysrgb&w=1200)",
    "## Tu l'as sûrement déjà vécu",
    "Le vocal transféré vingt fois dans le groupe de la famille. L'offre d'emploi trop belle que ta cousine t'envoie. La vidéo d'un guide religieux qui dit une chose étonnante, et ton oncle qui jure que c'est vrai.",
    "Personne ne partage pour faire du mal. On partage parce qu'on aime les siens et qu'on veut les prévenir. C'est justement ce que les faussaires ont compris.",
    "En octobre 2025, une vidéo du Dr Abdoulaye Bousso a circulé sur Facebook. On l'y voyait vanter un remède naturel contre le diabète. Plus de 12 000 partages. Africa Check a montré que la vidéo était manipulée par intelligence artificielle. Il n'avait jamais dit ça.",
    "Pense à toutes les personnes diabétiques qui l'ont reçue. Il y en a peut-être une chez toi.",
    "## Non, tu n'es pas naïf",
    "Si tu t'es déjà fait avoir, respire. Des chercheurs ont réuni 56 études et plus de 86 000 personnes. Résultat : environ 55 % de bonnes réponses. C'est presque pile ou face.",
    "Le médecin, l'étudiant, la vendeuse, le professeur : tout le monde se trompe. Nos yeux ont appris à lire des visages, pas des machines qui les imitent.",
    "> Tu n'as pas été bête. Tu as été humain.",
    "## Ce que ça change chez nous",
    "Ici, la parole a du poids. On croit un aîné, un marabout, un prêtre, un médecin. On n'aime pas dire à un parent : « Prouve-moi que c'est toi. » C'est une belle chose. C'est aussi par là qu'on peut nous tromper.",
    "Notre argent est dans le téléphone. La paie, la tontine, les frais de scolarité, l'argent envoyé par le frère à l'étranger. Selon une enquête d'Interpol publiée en août 2026, la fraude au mobile money est parmi les incidents les plus signalés dans 97 % des pays africains étudiés.",
    "Notre honneur tient parfois à une photo. À Touba, en février 2026, la police a interpellé un homme soupçonné d'avoir pris les photos d'une femme dans ses statuts WhatsApp pour créer de faux profils. De simples statuts, comme ceux que tu publies peut-être le vendredi ou le jour de la Tabaski.",
    "![Un téléphone filme une foule en fête, aux couleurs du Sénégal](https://images.pexels.com/photos/36598100/pexels-photo-36598100.jpeg?auto=compress&cs=tinysrgb&w=1200)",
    "Et notre paix est fragile. Un faux discours attribué à un chef religieux, une fausse agression entre deux communautés, une fausse déclaration la veille d'un vote. Une nuit de partages peut abîmer ce que nos grands-parents ont mis une vie à construire.",
    "Il y a pire encore. Le jour où tout peut être faux, celui qui a vraiment volé pourra dire : « Ce n'est pas moi, c'est l'IA. » Et l'on ne saura plus qui croire.",
    "> Le danger n'est pas seulement de croire le faux. C'est de ne plus croire le vrai.",
    "## Regarde encore une fois, lentement",
    "L'œil peut encore attraper certains défauts.",
    "1. La bouche : des lèvres floues, des dents qui disparaissent, un son décalé. C'est ce qui a trahi la fausse vidéo du Dr Bousso.",
    "2. Les mains et le corps : un doigt en trop, un pied qui se fond dans un vêtement.",
    "3. Les gens autour : une bagarre éclate, et personne ne bouge.",
    "4. Le décor : une enseigne qui ne veut rien dire, des ombres qui se contredisent.",
    "5. La façon de parler : ta mère dirait-elle vraiment ça, comme ça ?",
    "Mais ces défauts s'effacent à mesure que les outils progressent. Si tu ne vois rien de bizarre, cela ne prouve pas que c'est vrai.",
    "![Une femme regarde un écran avec attention](https://images.pexels.com/photos/27398372/pexels-photo-27398372.jpeg?auto=compress&cs=tinysrgb&w=1200)",
    "## Ce soir, fais ça avec les tiens",
    "Pas besoin d'être informaticien. Cinq minutes autour du thé suffisent.",
    "1. Choisissez un mot secret. Un mot que seule la famille connaît. Pas de mot, pas d'argent.",
    "2. Raccroche et rappelle. Toujours sur le numéro que tu connais déjà. Un vrai proche comprendra.",
    "3. Laisse passer dix minutes avant de partager. Plus une vidéo te met en colère, plus tu attends.",
    "4. Demande « d'où ça vient ? ». Fais une capture d'écran et cherche-la dans Google Lens.",
    "5. Regarde qui voit tes statuts. Tes photos et celles de tes enfants ne sont pas pour tout le monde.",
    "Et si tu as partagé une fausse vidéo, dis-le dans le même groupe : « Je me suis trompé, c'était faux. » Ce n'est pas une honte. C'est un service.",
    "## On s'en sort ensemble",
    "Si tu diriges une entreprise : aucun virement sur un simple appel, même avec la voix du patron. Une deuxième personne confirme.",
    "Si tu enseignes : apprends à tes élèves à lire une image comme on lit un texte. Qui l'a faite ? Pourquoi ?",
    "Si tu es victime : ta voix et ton image sont des données personnelles, protégées au Sénégal par la loi de 2008. Tu peux saisir la CDP. Et surtout, parles-en. Le silence protège l'arnaqueur, pas toi.",
    "Si tu es jeune : tu es peut-être la meilleure protection de ta famille. Dans l'African Youth Survey 2026, 63 % des jeunes interrogés utilisent l'IA plusieurs fois par mois. Prends dix minutes pour montrer à ta mère ce que tu viens de lire, en wolof, en pulaar, en sérère, dans la langue de la maison.",
    "> Un jeune formé par famille, et la fausse vidéo s'arrête à la porte de la maison.",
    "## Alors, appelle-la",
    "Ferme cet article, et appelle quelqu'un que tu aimes. Écoute vraiment sa voix. Son rire, sa façon de dire ton nom, ce qu'elle te demande toujours avant de raccrocher.",
    "![Une femme au téléphone, le regard tendre](https://images.pexels.com/photos/18310443/pexels-photo-18310443.jpeg?auto=compress&cs=tinysrgb&w=1200)",
    "Une machine peut copier un son. Elle ne connaît pas votre histoire.",
    "Profite de l'appel pour choisir votre mot secret. Et toi, quelle fausse vidéo as-tu crue avant de découvrir la vérité ?",
    "Sources : CDP Sénégal, 6 novembre 2026 ; Africa Check, 31 octobre 2025 ; Computers in Human Behavior Reports, décembre 2024 (56 études) ; Ouestaf News, 23 septembre 2026 (enquête Interpol) ; Dakaractu, 19 février 2026 ; CIO Mag, 9 décembre 2026 (African Youth Survey). Photos : Pexels."
  ] },
  { num: "05", slug: "2027-lannee-ou-lia-travaille-pour-toi", category: "Intelligence artificielle", date: "29 déc. 2026", readTime: "3 min", title: "2027, l'année où l'IA travaille pour toi", author: "Mouhamed Ndiaye", authorRole: "CEO IBMS", excerpt: "Et si, cette année, tu passais de « l'IA me fait peur » à « l'IA bosse pour moi » ? Voici par où commencer.", image: "https://images.pexels.com/photos/9432945/pexels-photo-9432945.jpeg?auto=compress&cs=tinysrgb&w=1200", content: [
    "Janvier 2027. Tu ouvres ton téléphone et tu vois deux sortes de gens. Ceux qui disent : « L'IA va nous remplacer. » Et ceux qui, pendant ce temps, l'ont déjà mise au travail.",
    "Cette année, tu peux choisir ton camp.",
    "## La bonne nouvelle est dans les chiffres",
    "D'ici 2030, le Forum économique mondial prévoit 170 millions d'emplois créés dans le monde et 92 millions supprimés. Le solde est positif. Mais les nouveaux postes ne ressembleront pas aux anciens : les compétences en IA, en données et en cybersécurité sont parmi celles qui progressent le plus vite.",
    "> Les emplois de demain existent. La question est : qui sera prêt ?",
    "## Et chez nous, ça bouge",
    "Avec le New Deal Technologique, le Sénégal vise 100 000 diplômés du numérique par an et 150 000 emplois directs d'ici 2034. En octobre 2026, le pays a aussi lancé un partenariat avec la Fondation Gates pour accélérer l'intelligence artificielle.",
    "Ce sont des objectifs, pas encore des résultats. Mais une porte s'ouvre, et il vaut mieux être devant quand elle s'ouvre.",
    "![Des jeunes dans une rue de Dakar](https://images.pexels.com/photos/18189687/pexels-photo-18189687.jpeg?auto=compress&cs=tinysrgb&w=1200)",
    "## À quoi ressemble une année avec l'IA ?",
    "Tu cherches un emploi ? Elle t'aide à préparer ton CV et à t'entraîner pour l'entretien.",
    "Tu as un commerce ? Elle écrit tes annonces, range tes ventes et prépare tes réponses aux clients.",
    "Tu es étudiant ? Elle te réexplique le cours, autant de fois qu'il le faut, sans jamais s'énerver.",
    "Tu as une idée qui dort depuis des années ? Elle t'aide à la poser sur papier dès ce soir.",
    "![Une entrepreneure souriante avec sa tablette](https://images.pexels.com/photos/9488835/pexels-photo-9488835.jpeg?auto=compress&cs=tinysrgb&w=1200)",
    "## Trois petits pas pour commencer",
    "1. En janvier, choisis une seule tâche qui te fatigue, et essaie de la faire avec l'IA.",
    "2. Vérifie toujours ce qu'elle te donne. Elle se trompe, parfois avec beaucoup d'assurance. Le chef, c'est toi.",
    "3. Avant l'été, apprends un vrai métier ou une vraie compétence. L'outil change vite. Ce que tu sais faire reste.",
    "> L'IA ne remplace pas ton ambition. Elle lui donne des bras.",
    "## Rendez-vous en décembre",
    "Dans douze mois, tu regarderas derrière toi. Tu verras soit une année de plus à avoir peur, soit l'année où tout a commencé.",
    "On te souhaite la deuxième. Et si tu veux la commencer avec nous, la rentrée IBMS est le 18 janvier, à Dakar, à Thiès et en ligne.",
    "Sources : Forum économique mondial, « Future of Jobs Report 2025 » ; allAfrica, 10 juin 2025 (New Deal Technologique) et 30 octobre 2026 (Fondation Gates). Photos : Pexels."
  ] },
  { num: "04", slug: "et-si-lia-nous-rendait-plus-humains", category: "Intelligence artificielle", date: "29 déc. 2026", readTime: "4 min", title: "Et si l'IA nous rendait plus humains ?", author: "Mouhamed Ndiaye", authorRole: "CEO IBMS", excerpt: "« Tu fais quoi dans la vie ? » Et si, demain, la réponse n'était plus seulement un métier ?", image: "https://images.pexels.com/photos/8910370/pexels-photo-8910370.jpeg?auto=compress&cs=tinysrgb&w=1200", content: [
    "« Tu fais quoi dans la vie ? »",
    "C'est souvent la première question. Au mariage d'un cousin, dans le car rapide, sur WhatsApp. Et on répond toujours pareil : « Je suis comptable. » « Je suis commerçante. » « Je cherche du travail. »",
    "Comme si toute notre vie tenait dans un métier.",
    "![Un marché au Sénégal](https://images.pexels.com/photos/33059930/pexels-photo-33059930.jpeg?auto=compress&cs=tinysrgb&w=1200)",
    "## Aujourd'hui, la question fait peur",
    "« L'intelligence artificielle va prendre nos emplois. » Tu l'as entendu. Tu l'as peut-être dit. Cette peur est normale : si je suis mon métier, et qu'une machine fait mon métier, alors qui suis-je ?",
    "> Et si l'IA ne venait pas nous enlever quelque chose, mais nous rendre du temps ?",
    "## Imagine ta journée",
    "Fatou vend des tissus. Chaque soir, elle répond aux mêmes questions : le prix, la couleur, la livraison. Demain, un assistant prépare ses réponses. Elle les relit, elle les envoie, et elle dîne avec ses enfants.",
    "M. Diallo enseigne les maths. Il passe ses dimanches à préparer des exercices. Demain, il les prépare en une heure. Le reste du temps, il le donne à l'élève qui n'ose jamais lever la main.",
    "Fatou et M. Diallo sont inventés. Mais tu connais sûrement quelqu'un qui leur ressemble.",
    "![Un homme au travail devant son ordinateur](https://images.pexels.com/photos/9301519/pexels-photo-9301519.jpeg?auto=compress&cs=tinysrgb&w=1200)",
    "## Ce que la machine ne fera pas à ta place",
    "Elle peut écrire un message de condoléances. Elle ne peut pas s'asseoir à côté de toi. Elle peut calculer un prix. Elle ne sait pas que ce client traverse un mois difficile.",
    "Écouter, consoler, décider de ce qui est juste, faire rire une salle, transmettre : c'est là que nous sommes irremplaçables.",
    "## Mais attention, rien n'est automatique",
    "En 1930, l'économiste John Maynard Keynes imaginait qu'un siècle plus tard, quinze heures de travail par semaine suffiraient. Nous produisons bien plus qu'à son époque, et pourtant nous courons toujours.",
    "Le temps gagné peut finir devant un écran. L'argent gagné peut rester chez quelques-uns. La vraie question n'est donc pas « que peut faire l'IA ? », mais « qui en profite, et qui décide ? ».",
    "> Le feu cuit le repas. Il peut aussi brûler la maison. Tout dépend de la main qui le tient.",
    "## Alors, prends le feu en main",
    "Celui qui comprend l'IA peut choisir ce qu'il lui confie et ce qu'il garde pour lui. Celui qui la découvre trop tard laisse les autres choisir à sa place.",
    "Pas besoin d'être ingénieur. Il faut être curieux, essayer, se tromper, recommencer. Et ne pas le faire seul.",
    "![Deux amies devant un ordinateur, dans un parc](https://images.pexels.com/photos/8769186/pexels-photo-8769186.jpeg?auto=compress&cs=tinysrgb&w=1200)",
    "La prochaine fois qu'on te demandera « Tu fais quoi dans la vie ? », tu pourras peut-être répondre autrement : « J'apprends. J'aide. Je crée. Et pour le reste, j'ai une machine. »",
    "Et toi, si l'IA te rendait une heure par jour, tu en ferais quoi ?",
    "Source : J. M. Keynes, « Economic Possibilities for our Grandchildren », 1930. Photos : Pexels."
  ] },
  { num: '01', category: 'Innovation', date: '10 oct. 2025', readTime: '5 min', title: "L'IA au service de l'éducation africaine", author: 'Mouhamed Ndiaye', authorRole: 'CEO IBMS', excerpt: "Comment l'intelligence artificielle transforme l'accès à l'éducation et à la formation sur le continent.", image: 'https://images.pexels.com/photos/33920044/pexels-photo-33920044.jpeg?auto=compress&cs=tinysrgb&w=1200', content: [
    "L'intelligence artificielle est en train de redéfinir l'accès à l'éducation en Afrique. Des plateformes adaptatives aux assistants virtuels, les technologies d'IA ouvrent de nouvelles perspectives pour les apprenants et les formateurs.",
    "Chez IBMS, nous intégrons progressivement ces outils dans nos parcours de formation. L'objectif n'est pas de remplacer l'humain, mais de libérer du temps pour le mentorat, le coaching et les projets concrets.",
    "Les défis restent nombreux : la connectivité, les coûts et la nécessité d'un cadre éthique solide. Mais les possibilités sont importantes, notamment pour les zones rurales et les apprenants éloignés des centres urbains.",
    "Nous croyons que l'IA, utilisée de manière responsable, peut être un puissant levier d'inclusion et de développement des compétences sur le continent."
  ] },
  { num: '02', category: 'Technologie', date: '3 oct. 2025', readTime: '7 min', title: 'Pourquoi la culture des données est devenue essentielle', author: 'Mouhamed Ndiaye', authorRole: 'CEO IBMS', excerpt: "La capacité à comprendre et à utiliser les données est désormais une compétence fondamentale.", image: 'https://images.pexels.com/photos/7173020/pexels-photo-7173020.jpeg?auto=compress&cs=tinysrgb&w=1200', content: [
    "La culture des données — la capacité à lire, comprendre et utiliser les données — est devenue une compétence transversale aussi essentielle que la lecture ou l'écriture.",
    "Dans un monde où chaque interaction génère des données, les organisations qui savent les exploiter prennent de meilleures décisions, plus rapidement. Les personnes qui maîtrisent les bases de l’analyse de données sont mieux armées pour évoluer professionnellement.",
    "IBMS intègre des modules consacrés à la culture des données dans plusieurs de ses formations, avec une approche pratique : manipulation de données réelles, visualisation et premières analyses.",
    "L'enjeu n'est pas de former tous les apprenants à la science des données avancée, mais de donner à chacun les clés pour évoluer dans un monde piloté par les données."
  ] },
  { num: '03', category: 'Méthodologie', date: '26 sept. 2025', readTime: '4 min', title: 'Apprendre par projets : la méthode IBMS', author: 'Mouhamed Ndiaye', authorRole: 'CEO IBMS', excerpt: "Notre approche pédagogique centrée sur la pratique et les projets concrets.", image: 'https://images.pexels.com/photos/9433163/pexels-photo-9433163.jpeg?auto=compress&cs=tinysrgb&w=1200', content: [
    "La méthode IBMS repose sur un principe simple : on apprend mieux en faisant. Nos formations alternent théorie et pratique, avec un accent sur les projets concrets.",
    "Chaque parcours se termine par un projet final, évalué par un jury de professionnels. Ce projet permet de valider les compétences acquises et de constituer un portfolio tangible.",
    "Le mentorat individuel est un autre pilier de notre approche. Chaque apprenant bénéficie d'un suivi personnalisé pour surmonter les obstacles et progresser à son rythme.",
    "Enfin, nous favorisons l'apprentissage collaboratif : travaux de groupe, revues de code et présentations devant les pairs font partie intégrante du parcours."
  ] },
];

export type Partner = {
  name: string;
  image: string;
};

export const partners: Partner[] = [
  { name: 'Paradigm Initiative', image: '/assets/images/Paradigm-initiative.png' },
  { name: 'ANPEJ', image: '/assets/images/anpej.png' },
  { name: 'Belgium', image: '/assets/images/belgium.png' },
  { name: 'CMC', image: '/assets/images/cmc.png' },
  { name: 'Eclosio', image: '/assets/images/eclosioo.png' },
  { name: 'Plan International', image: '/assets/images/plan.png' },
  { name: 'Thiès en Marche', image: '/assets/images/thies.png' },
  { name: 'YMCA Sénégal', image: '/assets/images/ymca.png' },
];

export type Mission = {
  num: string;
  title: string;
  desc: string;
};

export const missions: Mission[] = [
  { num: '01', title: 'Former', desc: 'Transmettre des compétences structurées et certifiantes.' },
  { num: '02', title: 'Accompagner', desc: 'Guider chaque talent vers son plein potentiel.' },
  { num: '03', title: 'Innover', desc: 'Explorer de nouvelles voies pédagogiques et technologiques.' },
  { num: '04', title: 'Transformer', desc: "Créer un impact durable sur les individus et les organisations." },
];

export type Testimonial = {
  name: string;
  role: string;
  text: string;
  image: string;
};
export const testimonials: Testimonial[] = [
  {
    name: 'Aminata Diop',
    role: 'Apprenante à IBMS, étudiante à l’UAM',
    text: 'Mon expérience auprès d’IBMS m’a permis de mieux découvrir le secteur du numérique et de développer mes compétences.',
    image: '/assets/images/nouveautes/t_aminata.jpg',
  },
  {
    name: 'M. Diome',
    role: 'Chef d’antenne de l’ANPEJ à Thiès',
    text: 'Je constate l’importance d’une formation axée sur la pratique et la transmission des compétences.',
    image: '/assets/images/nouveautes/t_diop.jpg',
  },
  {
    name: 'Ousmane Taha Niang',
    role: 'Bénéficiaire du programme',
    text: 'IBMS représente une opportunité d’approfondir mes connaissances et de développer de nouvelles compétences numériques.',
    image: '/assets/images/nouveautes/t_ousmane.jpg',
  },
];



export type SupportReason = {
  num: string;
  title: string;
  desc: string;
};

export const supportReasons: SupportReason[] = [
  { num: '01', title: 'Renforcer la compétitivité', desc: "Vous contribuez à l'adoption de solutions numériques adaptées au contexte local." },
  { num: '02', title: 'Développer les talents locaux', desc: "Votre soutien permet de former les jeunes et les professionnels aux compétences de demain." },
  { num: '03', title: "Stimuler l'innovation locale", desc: "Vous aidez à faire émerger des projets et prototypes à fort impact socio-économique." },
  { num: '04', title: 'Promouvoir une IA éthique', desc: "Vous participez à la mise en place de cadres responsables pour encadrer les usages." },
  { num: '05', title: 'Gagner en visibilité', desc: "Les partenaires d'IBMS bénéficient d'une visibilité professionnelle et d'un réseau national." },
];

export type FAQItem = {
  question: string;
  answer: string;
};

export const faqItems: FAQItem[] = [
  { question: "Quels sont les prérequis pour s'inscrire à une formation ?", answer: "Les prérequis varient selon la formation. Certaines sont accessibles aux débutants, d'autres nécessitent des bases techniques. Chaque page de formation détaille les prérequis." },
  { question: "Les formations sont-elles certifiantes ?", answer: "Oui, les formations IBMS délivrent une certification reconnue à l'issue du parcours, après validation des projets pratiques." },
  { question: "Quels sont les formats disponibles ?", answer: "Nos formations se déroulent en présentiel, à Dakar et à Thiès, avec une option en ligne." },
  { question: "Comment se déroule l'inscription ?", answer: "L'inscription se fait au moyen du formulaire en ligne sur la page de la formation concernée. Notre équipe vous répond sous 48 heures." },
  { question: "Proposez-vous un accompagnement après la formation ?", answer: "Oui, IBMS assure un suivi post-formation incluant le mentorat, le coaching et l'aide à l'insertion professionnelle." },
  { question: "IBMS travaille-t-il avec les entreprises ?", answer: "Oui, IBMS propose des programmes sur mesure pour les entreprises : formation des équipes, transformation digitale, conseil." },
];

export type LegalSection = {
  title: string;
  content: string;
};

export const legalMentions: LegalSection[] = [
  { title: 'Éditeur du site', content: "Le site ibms.sn est édité par IBMS — Startup tech de formation et d'innovation. Nos lieux d’accueil se trouvent à Thiès (angle Serigne Fallou) et à Dakar (Sacré-Cœur). Contact : startupibms@gmail.com / +221 77 396 27 07." },
  { title: 'Directrice de la publication', content: "La directrice de la publication est Madame Awa Diallo, directrice générale d'IBMS." },
  { title: 'Hébergement', content: "Le site est hébergé par Bolt.host. Les données sont stockées dans des centres de données sécurisés conformes aux normes en vigueur." },
  { title: 'Propriété intellectuelle', content: "L'ensemble des contenus présents sur ce site (textes, images, logos et vidéos) appartient à IBMS, sauf mention contraire. Toute reproduction, représentation ou diffusion, totale ou partielle, est interdite sans autorisation écrite préalable." },
  { title: 'Données personnelles', content: "Les données recueillies au moyen des formulaires de contact et d'inscription sont utilisées uniquement dans le cadre des services proposés par IBMS. Elles ne sont jamais cédées à des tiers. Conformément à la loi, vous disposez d'un droit d'accès, de rectification et de suppression de vos données." },
  { title: 'Cookies', content: "Ce site utilise des cookies de mesure d'audience anonymisée. Vous pouvez à tout moment désactiver ces cookies dans les paramètres de votre navigateur." },
  { title: 'Responsabilité', content: "IBMS s'efforce de fournir des informations exactes et à jour sur ce site. Toutefois, IBMS ne saurait être tenue responsable des erreurs, omissions ou indisponibilités temporaires du site." },
];

export const legalPrivacy: LegalSection[] = [
  { title: 'Collecte des données', content: "IBMS collecte les données suivantes : nom, prénom, adresse e-mail, numéro de téléphone et parcours professionnel (uniquement lors de l'inscription à une formation). Ces données sont recueillies au moyen des formulaires du site." },
  { title: 'Utilisation des données', content: "Vos données sont utilisées pour répondre à vos demandes d'information, gérer votre inscription aux formations, assurer le suivi pédagogique et vous informer des événements et actualités d'IBMS, si vous y avez consenti." },
  { title: 'Conservation', content: "Vos données sont conservées pendant la durée de votre formation, puis archivées pour une durée de 3 ans à des fins statistiques, après quoi elles sont définitivement supprimées." },
  { title: 'Vos droits', content: "Conformément à la réglementation en vigueur, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation et de portabilité de vos données. Pour exercer ces droits, écrivez-nous à startupibms@gmail.com." },
  { title: 'Sécurité', content: "IBMS met en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données contre l'accès non autorisé, la perte ou la divulgation." },
  { title: 'Partage', content: "IBMS ne vend, ne loue et ne partage jamais vos données personnelles avec des tiers à des fins commerciales. Vos données peuvent être partagées avec nos partenaires de formation uniquement avec votre consentement explicite." },
];
