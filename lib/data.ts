// Contenido real del portfolio (sacado del CV). Para añadir un proyecto: copia un bloque de CASES.
export type L3 = { es: string; en: string; it: string };

export const PROFILE = {
  name: 'Brigitte Escorihuela',
  email: 'Brigittescorihuela@gmail.com',
  phone: '+39 331 176 69 55',
  phoneHref: 'tel:+393311766955',
  whatsapp: 'https://wa.me/393311766955',
  instagram: 'https://www.instagram.com/brigittescorihuela',
  instagramHandle: '@Brigittescorihuela',
};

// Redes: las que tienen href vacío no se muestran. Rellénalas cuando Brigitte las confirme.
export const SOCIALS: { id: string; label: string; href: string }[] = [
  { id: 'instagram', label: 'Instagram', href: PROFILE.instagram },
  { id: 'whatsapp', label: 'WhatsApp', href: PROFILE.whatsapp },
  { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@brigitteescorihuela' },
  { id: 'pinterest', label: 'Pinterest', href: '' },
  { id: 'linkedin', label: 'LinkedIn', href: '' },
  { id: 'x', label: 'X', href: '' },
];

export const TOOLS = ['Photoshop', 'Illustrator', 'CapCut', 'Canva'];

export const EDUCATION: { title: L3; place: string; years?: string }[] = [
  {
    title: { es: 'Diseño gráfico', en: 'Graphic design', it: 'Graphic design' },
    place: 'Universidad Rafael Belloso Chacín',
    years: '2013 — 2019',
  },
  {
    title: { es: 'Responsable de la comunidad', en: 'Community manager course', it: 'Corso di community manager' },
    place: 'Platzi',
  },
  {
    title: { es: 'Inteligencia artificial para el marketing de contenidos', en: 'AI for content marketing', it: "Intelligenza artificiale per il content marketing" },
    place: 'Platzi',
  },
  { title: { es: 'ChatGPT', en: 'ChatGPT', it: 'ChatGPT' }, place: 'Domestika' },
];

export const LANGUAGES: { name: L3; level: number }[] = [
  { name: { es: 'Español', en: 'Spanish', it: 'Spagnolo' }, level: 100 },
  { name: { es: 'Italiano', en: 'Italian', it: 'Italiano' }, level: 40 },
];

export const LOGOS: { name: string; src: string }[] = [
  { name: 'BN', src: '/work/logo-bn.webp' },
  { name: 'Estética Betsabed Escorihuela', src: '/work/logo-betsabed.webp' },
  { name: 'Moto Wash LG', src: '/work/logo-motowash.webp' },
  { name: 'MA', src: '/work/logo-ma.webp' },
  { name: 'Tattoo Bersinger', src: '/work/logo-tattoo.webp' },
  { name: 'Kela Burger', src: '/work/logo-kela.webp' },
  { name: 'El Sabor del Planeta', src: '/work/logo-sabor.webp' },
  { name: "Sebato's Pizza", src: '/work/logo-sebatos.webp' },
  { name: 'Jofrah Inv. y Decoraciones', src: '/work/logo-jofrah.webp' },
];

export type Case = {
  id: string;
  section: 'branding' | 'content' | 'cm';
  name: string;
  year?: string;
  tags?: L3[];
  instagram?: string; // usuario sin @
  cover: string;
  images: string[];
  autoplay?: boolean; // la portada pasa sola por todas las images
  title: L3;
  desc: L3;
};

export const CASES: Case[] = [
  {
    id: 'kela-burger',
    section: 'branding',
    tags: [{ es: 'Logotipo', en: 'Logo', it: 'Logo' }, { es: 'Menú', en: 'Menu', it: 'Menù' }, { es: 'Packaging', en: 'Packaging', it: 'Packaging' }],
    name: 'Kela Burger · Otilio & Noé',
    cover: '/work/kela.webp',
    images: ['/work/kela.webp'],
    title: { es: 'Identidad de marca completa', en: 'Complete brand identity', it: 'Identità di marca completa' },
    desc: {
      es: 'Logotipo, menú, lata y bolsa para una hamburguesería: una marca que se reconoce en cualquier soporte.',
      en: 'Logo, menu, can and bag for a burger place: a brand that is recognisable on any medium.',
      it: 'Logo, menù, lattina e shopper per un hamburger: un brand riconoscibile su qualsiasi supporto.',
    },
  },
  {
    id: 'mariana-argenis',
    section: 'branding',
    tags: [{ es: 'Monograma', en: 'Monogram', it: 'Monogramma' }, { es: 'Invitación', en: 'Invitation', it: 'Invito' }, { es: 'Papelería', en: 'Stationery', it: 'Cartoleria' }],
    name: 'Mariana y Argenis',
    cover: '/work/ma-invitacion.webp',
    images: ['/work/ma-invitacion.webp', '/work/ma-invitacion-2.webp', '/work/ma-invitacion-3.webp'],
    title: { es: 'Monograma e invitaciones de boda', en: 'Monogram and wedding invitations', it: 'Monogramma e inviti di nozze' },
    desc: {
      es: 'Monograma MA, invitación digital con confirmación de asistencia y detalles impresos para la ceremonia.',
      en: 'MA monogram, a digital invitation with RSVP and printed details for the ceremony.',
      it: 'Monogramma MA, invito digitale con conferma di partecipazione e dettagli stampati per la cerimonia.',
    },
  },
  {
    id: 'betsabed',
    section: 'content',
    name: 'Estética Betsabed Escorihuela',
    instagram: 'esteticabetsabedescorihuela',
    tags: [
      { es: 'Logotipo', en: 'Logo', it: 'Logo' },
      { es: 'Instagram', en: 'Instagram', it: 'Instagram' },
      { es: 'Comunidad', en: 'Community', it: 'Community' },
    ],
    autoplay: true,
    cover: '/work/betsabed-instagram.webp',
    images: ['/work/betsabed-instagram.webp', '/work/betsabed-feed.webp', '/work/betsabed-insights.webp', '/work/betsabed-insights-2.webp'],
    title: { es: 'De logotipo a comunidad en Instagram', en: 'From a logo to an Instagram community', it: 'Da un logo a una community su Instagram' },
    desc: {
      es: 'Empecé creando un logotipo que capturara la esencia de la marca. Un año después volví como gestora de redes para transformar su presencia en Instagram: una comunidad sólida y fiel, e interacción activa con el público, con publicaciones minimalistas que conectaban con la audiencia.',
      en: 'I started by creating a logo that captured the essence of the brand. A year later I came back as social media manager to transform their Instagram presence: a solid, loyal community, active interaction with the audience, and minimalist posts that resonated.',
      it: "Ho iniziato creando un logo che catturasse l'essenza del brand. Un anno dopo sono tornata come social media manager per trasformare la sua presenza su Instagram: una community solida e fedele, interazione attiva con il pubblico e post minimalisti che risuonavano con il pubblico.",
    },
  },
  {
    id: 'piezas',
    section: 'content',
    tags: [{ es: 'Redes', en: 'Social', it: 'Social' }, { es: 'Campañas', en: 'Campaigns', it: 'Campagne' }, { es: 'Diseño', en: 'Design', it: 'Design' }],
    name: 'Piezas gráficas',
    autoplay: true,
    cover: '/work/pieza-labial.webp',
    images: ['/work/pieza-labial.webp', '/work/pieza-pizza.webp', '/work/pieza-taller.webp', '/work/pieza-yoga.webp', '/work/pieza-mascotas.webp', '/work/pieza-moda.webp', '/work/pieza-nero.webp', '/work/pieza-gnotte.webp'],
    title: { es: 'Piezas para redes y campañas', en: 'Pieces for social media and campaigns', it: 'Grafiche per social e campagne' },
    desc: {
      es: 'Diseños para moda, belleza, cafetería, bienestar, adopción de mascotas, talleres y música.',
      en: 'Designs for fashion, beauty, coffee, wellness, pet adoption, workshops and music.',
      it: 'Grafiche per moda, bellezza, caffetteria, benessere, adozione di animali, workshop e musica.',
    },
  },
  {
    id: 'brendanails',
    section: 'cm',
    name: 'Brendanails Studio',
    instagram: 'Brendanails_studio',
    tags: [
      { es: 'Identidad visual', en: 'Visual identity', it: 'Identità visiva' },
      { es: 'Tienda', en: 'Store', it: 'Store' },
      { es: 'SEO', en: 'SEO', it: 'SEO' },
    ],
    cover: '/work/brendanails.webp',
    images: ['/work/brendanails.webp'],
    title: { es: 'Marketing digital en tres países', en: 'Digital marketing in three countries', it: 'Marketing digitale in tre paesi' },
    desc: {
      es: 'Trabajé con un cliente que se expandió a tres países. Desarrollé estrategias de marketing digital personalizadas para cada nuevo mercado, con un aumento significativo de interacciones y ventas en cada uno.',
      en: 'I worked with a client who expanded to three countries. I developed tailored digital marketing strategies for each new market, with a significant increase in engagement and sales in each one.',
      it: "Ho lavorato con un cliente che si è espanso in tre paesi. Ho sviluppato strategie di marketing digitale su misura per ogni nuovo mercato, con un aumento significativo di interazioni e vendite in ciascuno.",
    },
  },
  {
    id: 'thabelshop',
    section: 'cm',
    tags: [{ es: 'Instagram', en: 'Instagram', it: 'Instagram' }, { es: 'Contenido', en: 'Content', it: 'Contenuti' }, { es: 'Crecimiento', en: 'Growth', it: 'Crescita' }],
    name: 'Thabel Shop',
    instagram: 'thabelshop.ve',
    cover: '/work/thabelshop.webp',
    images: ['/work/thabelshop.webp'],
    title: { es: 'Instagram creado desde cero', en: 'Instagram built from scratch', it: 'Instagram costruito da zero' },
    desc: {
      es: 'Creé y gestioné la página desde cero, definiendo identidad visual y tono de marca. Con estrategias de crecimiento orgánico aumenté seguidores e interacción en seis meses, y programé publicaciones, historias y reels.',
      en: 'I created and managed the page from scratch, defining visual identity and brand tone. Organic growth strategies increased followers and engagement in six months, and I scheduled posts, stories and reels.',
      it: 'Ho creato e gestito la pagina da zero, definendo identità visiva e tono di voce. Con strategie di crescita organica ho aumentato follower e interazioni in sei mesi, programmando post, storie e reel.',
    },
  },
  {
    id: 'sebatos',
    section: 'cm',
    name: "Sebato's Pizza",
    year: '2017 — 2018',
    tags: [{ es: '#DateGusto', en: '#DateGusto', it: '#DateGusto' }, { es: 'SEO', en: 'SEO', it: 'SEO' }, { es: 'Concursos', en: 'Contests', it: 'Concorsi' }],
    cover: '/work/sebatos.webp',
    images: ['/work/sebatos.webp'],
    title: { es: 'El hashtag que hizo marca', en: 'The hashtag that became the brand', it: "L'hashtag che è diventato brand" },
    desc: {
      es: 'Creé una presencia online eficaz: selección de imágenes, SEO y concursos que aumentaron la participación. #DateGusto se volvió un sello de la marca y mejoró su visibilidad en buscadores locales.',
      en: 'I built an effective online presence: image curation, SEO and contests that boosted participation. #DateGusto became a signature of the brand and improved its local search visibility.',
      it: "Ho costruito una presenza online efficace: selezione delle immagini, SEO e concorsi che hanno aumentato la partecipazione. #DateGusto è diventato un segno distintivo e ha migliorato la visibilità nelle ricerche locali.",
    },
  },
];

// Métricas reales del CV (un post de Estética Betsabed Escorihuela + Brendanails).
export const METRICS: { value: number; suffix?: string; label: L3; ring?: boolean }[] = [
  { value: 394, label: { es: 'visualizaciones en un solo post', en: 'views on a single post', it: 'visualizzazioni su un solo post' } },
  { value: 44, suffix: '%', ring: true, label: { es: 'vino de personas que no la seguían', en: 'came from people who did not follow the account', it: 'proveniva da persone che non seguivano il profilo' } },
  { value: 121, label: { es: 'cuentas alcanzadas', en: 'accounts reached', it: 'account raggiunti' } },
  { value: 3, label: { es: 'países en una sola estrategia (Brendanails)', en: 'countries in one strategy (Brendanails)', it: 'paesi in una sola strategia (Brendanails)' } },
];

// De dónde llegaron las 394 visualizaciones del post (captura de Instagram del CV)
export const VIEW_SOURCES: { value: number; label: L3 }[] = [
  { value: 305, label: { es: 'Perfil', en: 'Profile', it: 'Profilo' } },
  { value: 81, label: { es: 'Inicio', en: 'Home', it: 'Home' } },
  { value: 8, label: { es: 'Otros', en: 'Other', it: 'Altri' } },
];
// Quién vio el post: 55,6% seguidores / 44,4% no seguidores
export const AUDIENCE_SPLIT = { followers: 55.6, nonFollowers: 44.4 };

// ───────── Videos (sección "Contenido que creo") ─────────
// Para añadir un video: copia una línea de VIDEOS, pon la categoría (cat), la red, el enlace donde está publicado (url)
// y, si quieres preview, una imagen en /public/videos/ (thumb: '/videos/mi-video.webp', formato vertical 9:16).
// Sin url → se muestra como "Próximamente". Sin thumb → fondo elegante por defecto.
export const VIDEO_CATS: { id: string; label: L3 }[] = [
  { id: 'skincare', label: { es: 'Skin Care', en: 'Skin Care', it: 'Skin Care' } },
  { id: 'outfit', label: { es: 'Outfit', en: 'Outfit', it: 'Outfit' } },
  { id: 'makeup', label: { es: 'Make Up', en: 'Make Up', it: 'Make Up' } },
  { id: 'hair', label: { es: 'Hair Style', en: 'Hair Style', it: 'Hair Style' } },
  { id: 'vlogger', label: { es: 'Vlogger', en: 'Vlogger', it: 'Vlogger' } },
];

export type VideoItem = {
  id: string;
  cat: string; // id de VIDEO_CATS
  platform: 'tiktok' | 'instagram' | 'youtube';
  url: string; // enlace al video publicado
  thumb?: string; // opcional: si no, se busca /videos/<id>.jpg|png|webp
  title?: L3;
};

// Preview: guarda la captura en public/videos/<id>.jpg (o .png / .webp), p. ej. public/videos/sk1.jpg. Sin captura se muestra el fondo por defecto.
export const VIDEOS: VideoItem[] = [
  { id: 'sk1', cat: 'skincare', platform: 'tiktok', url: 'https://www.tiktok.com/@brigitteescorihuela/video/7706336932648717576' },
  { id: 'sk2', cat: 'skincare', platform: 'tiktok', url: 'https://www.tiktok.com/@brigitteescorihuela/video/7717815418676661512' },
  { id: 'sk3', cat: 'skincare', platform: 'tiktok', url: 'https://www.tiktok.com/@brigitteescorihuela/video/7706907183463566600' },
  { id: 'sk4', cat: 'skincare', platform: 'tiktok', url: 'https://www.tiktok.com/@brigitteescorihuela/video/7707070131892948232' },
  { id: 'of1', cat: 'outfit', platform: 'tiktok', url: 'https://www.tiktok.com/@brigitteescorihuela/video/7687745241503354119' },
  { id: 'of2', cat: 'outfit', platform: 'tiktok', url: 'https://www.tiktok.com/@brigitteescorihuela/video/7687366426415467794' },
  { id: 'of3', cat: 'outfit', platform: 'tiktok', url: 'https://www.tiktok.com/@brigitteescorihuela/video/7138070750723886342' },
  { id: 'mu1', cat: 'makeup', platform: 'tiktok', url: 'https://www.tiktok.com/@brigitteescorihuela/video/7680305347076099335' },
  { id: 'mu2', cat: 'makeup', platform: 'tiktok', url: 'https://www.tiktok.com/@brigitteescorihuela/video/7683650629335600402' },
  { id: 'mu3', cat: 'makeup', platform: 'tiktok', url: 'https://www.tiktok.com/@brigitteescorihuela/video/7682936196758031624' },
  { id: 'hs1', cat: 'hair', platform: 'tiktok', url: 'https://www.tiktok.com/@brigitteescorihuela/video/7688113916274117906' },
  { id: 'hs2', cat: 'hair', platform: 'tiktok', url: 'https://www.tiktok.com/@brigitteescorihuela/video/7699255362649689350' },
  { id: 'hs3', cat: 'hair', platform: 'tiktok', url: 'https://www.tiktok.com/@brigitteescorihuela/video/7682556680999111954' },
  { id: 'hs4', cat: 'hair', platform: 'tiktok', url: 'https://www.tiktok.com/@brigitteescorihuela/video/7679815725543968008' },
  { id: 'vl1', cat: 'vlogger', platform: 'tiktok', url: 'https://www.tiktok.com/@brigitteescorihuela/video/7491639324526660919' },
  { id: 'vl2', cat: 'vlogger', platform: 'tiktok', url: 'https://www.tiktok.com/@brigitteescorihuela/video/7680700933709286663' },
  { id: 'vl3', cat: 'vlogger', platform: 'tiktok', url: 'https://www.tiktok.com/@brigitteescorihuela/video/7694048464430288135' },
  { id: 'vl4', cat: 'vlogger', platform: 'tiktok', url: 'https://www.tiktok.com/@brigitteescorihuela/video/7696650722884046088' },
];

// Botón "ver más": solo aparecen las redes con href.
export const VIDEO_PROFILES: { id: string; label: string; href: string }[] = [
  { id: 'tiktok', label: 'TikTok', href: SOCIALS.find((s) => s.id === 'tiktok')?.href ?? '' },
  { id: 'instagram', label: 'Instagram', href: PROFILE.instagram },
];
