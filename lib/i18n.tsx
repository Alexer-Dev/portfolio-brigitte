'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export type Lang = 'es' | 'en' | 'it';

const langOrder: Lang[] = ['es', 'en', 'it'];

interface I18nContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  nextLang: () => void;
  t: (key: string) => string;
}

const translations: Record<Lang, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.smm': 'Social Media Manager',
    'nav.content': 'Content',
    'nav.branding': 'Branding',
    'nav.cm': 'CM',
    'nav.metrics': 'Metrics',
    'nav.languages': 'Languages',
    'nav.contact': 'Contact',

    'hero.badge': 'Available for projects',
    'hero.title': 'Creative',
    'hero.role.1': 'Social Media Manager',
    'hero.role.2': 'Content Creator',
    'hero.role.3': 'Brand Strategist',
    'hero.role.4': 'Digital Storyteller',
    'hero.subtitle': 'Crafting viral stories, building brands, and turning followers into communities.',
    'hero.subtitle2': 'With a sprinkle of cat magic.',
    'hero.cta.work': 'View My Work',
    'hero.cta.contact': 'Get in Touch',
    'hero.social.title': 'Social Media',

    'about.tag': '// About Me',
    'about.title1': 'The story behind',
    'about.title2': 'the',
    'about.title3': 'brand',
    'about.cat': 'cat_lover = true',
    'about.exp': '5+ years exp.',
    'about.p1': "I'm a passionate social media manager who believes every brand has a unique story waiting to be told. With over 5 years of experience, I've helped brands go from zero to viral, turning pixels into profit.",
    'about.p2': "When I'm not crafting the perfect caption or analyzing engagement metrics, you'll find me cuddling with my cats",
    'about.p2b': 'who are honestly my best creative directors.',
    'about.p3': 'My approach combines data-driven strategy with creative storytelling, ensuring every piece of content not only looks stunning but delivers measurable results.',
    'about.skills': 'Tools & Platforms',

    'projects.tag': '// Projects',
    'projects.title1': 'Selected',
    'projects.title2': 'works',
    'projects.all': 'All',
    'projects.branding': 'Branding',
    'projects.social': 'Social Media',
    'projects.campaigns': 'Campaigns',
    'projects.content': 'Content',
    'projects.client': 'Client',

    'results.tag': '// Results',
    'results.title1': 'Numbers that',
    'results.title2': 'speak',

    'videos.tag': '// Videos & Editions',
    'videos.title1': 'Motion &',
    'videos.title2': 'magic',
    'videos.featured': 'Featured',
    'videos.all': 'All',
    'videos.reels': 'Reels',
    'videos.tiktok': 'TikTok',
    'videos.youtube': 'YouTube',

    'contact.tag': '// Contact',
    'contact.title1': "Let's",
    'contact.title2': 'connect',
    'contact.name': 'Name',
    'contact.name.placeholder': 'Your name',
    'contact.email': 'Email',
    'contact.email.placeholder': 'your@email.com',
    'contact.message': 'Message',
    'contact.message.placeholder': 'Tell me about your project...',
    'contact.send': 'Send Message',
    'contact.sending': 'Sending...',
    'contact.sent': 'Message Sent!',
    'contact.error': 'Error - Try Again',
    'contact.getintouch': 'Get in touch',
    'contact.followme': 'Follow me',
    'contact.location': 'Working remotely, worldwide',
    'contact.funfact': 'Fun fact',
    'contact.funtext': 'My cats approve every design before it goes live. They have impeccable taste and a strict "no boring content" policy.',

    'footer.tagline': 'Turning brands into movements, one post at a time. Fueled by creativity, strategy, and an unhealthy amount of coffee.',
    'footer.nav': 'Navigation',
    'footer.social': 'Social',
    'footer.made': 'Made with',
    'footer.cats': 'and supervised by cats.',

    'marquee.social': 'Social Media',
    'marquee.content': 'Content Creation',
    'marquee.brand': 'Brand Strategy',
    'marquee.cat': 'Cat Approved',
    'marquee.viral': 'Viral Content',
    'marquee.community': 'Community Building',
    'marquee.analytics': 'Analytics',
    'marquee.story': 'Storytelling',
  },
  es: {
    'nav.home': 'Inicio',
    'nav.smm': 'Social Media Manager',
    'nav.content': 'Contenido',
    'nav.branding': 'Branding',
    'nav.cm': 'CM',
    'nav.metrics': 'M\u00e9tricas',
    'nav.languages': 'Idiomas',
    'nav.contact': 'Contacto',

    'hero.badge': 'Disponible para proyectos',
    'hero.title': 'Creativa',
    'hero.role.1': 'Social Media Manager',
    'hero.role.2': 'Creadora de Contenido',
    'hero.role.3': 'Estratega de Marca',
    'hero.role.4': 'Narradora Digital',
    'hero.subtitle': 'Creando historias virales, construyendo marcas y convirtiendo seguidores en comunidades.',
    'hero.subtitle2': 'Con un toque de magia gatuna.',
    'hero.cta.work': 'Ver Mi Trabajo',
    'hero.cta.contact': 'Contactar',
    'hero.social.title': 'Redes Sociales',

    'about.tag': '// Acerca de Mi',
    'about.title1': 'La historia detr\u00e1s',
    'about.title2': 'de la',
    'about.title3': 'marca',
    'about.cat': 'cat_lover = true',
    'about.exp': '5+ a\u00f1os exp.',
    'about.p1': 'Soy una apasionada social media manager que cree que cada marca tiene una historia \u00fanica esperando ser contada. Con m\u00e1s de 5 a\u00f1os de experiencia, he ayudado a marcas a pasar de cero a viral, convirtiendo p\u00edxeles en ganancias.',
    'about.p2': 'Cuando no estoy creando el caption perfecto o analizando m\u00e9tricas de engagement, me encontrar\u00e1s acurrucada con mis gatos',
    'about.p2b': 'que honestamente son mis mejores directores creativos.',
    'about.p3': 'Mi enfoque combina estrategia basada en datos con narrativa creativa, asegurando que cada pieza de contenido no solo se vea incre\u00edble sino que entregue resultados medibles.',
    'about.skills': 'Herramientas y Plataformas',

    'projects.tag': '// Proyectos',
    'projects.title1': 'Trabajos',
    'projects.title2': 'seleccionados',
    'projects.all': 'Todos',
    'projects.branding': 'Branding',
    'projects.social': 'Redes Sociales',
    'projects.campaigns': 'Campa\u00f1as',
    'projects.content': 'Contenido',
    'projects.client': 'Cliente',

    'results.tag': '// Resultados',
    'results.title1': 'N\u00fameros que',
    'results.title2': 'hablan',

    'videos.tag': '// Videos y Ediciones',
    'videos.title1': 'Movimiento y',
    'videos.title2': 'magia',
    'videos.featured': 'Destacado',
    'videos.all': 'Todos',
    'videos.reels': 'Reels',
    'videos.tiktok': 'TikTok',
    'videos.youtube': 'YouTube',

    'contact.tag': '// Contacto',
    'contact.title1': 'Hablemos y',
    'contact.title2': 'conectemos',
    'contact.name': 'Nombre',
    'contact.name.placeholder': 'Tu nombre',
    'contact.email': 'Correo',
    'contact.email.placeholder': 'tu@email.com',
    'contact.message': 'Mensaje',
    'contact.message.placeholder': 'Cu\u00e9ntame sobre tu proyecto...',
    'contact.send': 'Enviar Mensaje',
    'contact.sending': 'Enviando...',
    'contact.sent': '\u00a1Mensaje Enviado!',
    'contact.error': 'Error - Intenta de Nuevo',
    'contact.getintouch': 'Ponte en contacto',
    'contact.followme': 'S\u00edgueme',
    'contact.location': 'Trabajando remoto, en todo el mundo',
    'contact.funfact': 'Dato curioso',
    'contact.funtext': 'Mis gatos aprueban cada dise\u00f1o antes de publicarse. Tienen un gusto impecable y una estricta pol\u00edtica de "cero contenido aburrido".',

    'footer.tagline': 'Convirtiendo marcas en movimientos, un post a la vez. Impulsada por creatividad, estrategia y una cantidad poco saludable de caf\u00e9.',
    'footer.nav': 'Navegaci\u00f3n',
    'footer.social': 'Redes',
    'footer.made': 'Hecho con',
    'footer.cats': 'y supervisado por gatos.',

    'marquee.social': 'Redes Sociales',
    'marquee.content': 'Creaci\u00f3n de Contenido',
    'marquee.brand': 'Estrategia de Marca',
    'marquee.cat': 'Aprobado por Gatos',
    'marquee.viral': 'Contenido Viral',
    'marquee.community': 'Comunidad',
    'marquee.analytics': 'Anal\u00edtica',
    'marquee.story': 'Storytelling',
  },
  it: {
    'nav.home': 'Home',
    'nav.smm': 'Social Media Manager',
    'nav.content': 'Contenuti',
    'nav.branding': 'Branding',
    'nav.cm': 'CM',
    'nav.metrics': 'Metriche',
    'nav.languages': 'Lingue',
    'nav.contact': 'Contatti',

    'hero.badge': 'Disponibile per progetti',
    'hero.title': 'Creativa',
    'hero.role.1': 'Social Media Manager',
    'hero.role.2': 'Creatrice di Contenuti',
    'hero.role.3': 'Stratega del Brand',
    'hero.role.4': 'Narratrice Digitale',
    'hero.subtitle': 'Creo storie virali, costruisco brand e trasformo i follower in comunit\u00e0.',
    'hero.subtitle2': 'Con un pizzico di magia felina.',
    'hero.cta.work': 'Vedi i Miei Lavori',
    'hero.cta.contact': 'Contattami',
    'hero.social.title': 'Social Media',

    'about.tag': '// Chi Sono',
    'about.title1': 'La storia dietro',
    'about.title2': 'il',
    'about.title3': 'brand',
    'about.cat': 'cat_lover = true',
    'about.exp': '5+ anni esp.',
    'about.p1': 'Sono una social media manager appassionata che crede che ogni brand abbia una storia unica da raccontare. Con oltre 5 anni di esperienza, ho aiutato i brand a passare da zero a virali, trasformando i pixel in profitto.',
    'about.p2': 'Quando non sto creando la didascalia perfetta o analizzando le metriche di engagement, mi troverai a coccolare i miei gatti',
    'about.p2b': 'che onestamente sono i miei migliori direttori creativi.',
    'about.p3': 'Il mio approccio combina strategia basata sui dati con narrazione creativa, assicurando che ogni contenuto non solo sia splendido ma produca risultati misurabili.',
    'about.skills': 'Strumenti e Piattaforme',

    'projects.tag': '// Progetti',
    'projects.title1': 'Lavori',
    'projects.title2': 'selezionati',
    'projects.all': 'Tutti',
    'projects.branding': 'Branding',
    'projects.social': 'Social Media',
    'projects.campaigns': 'Campagne',
    'projects.content': 'Contenuti',
    'projects.client': 'Cliente',

    'results.tag': '// Risultati',
    'results.title1': 'Numeri che',
    'results.title2': 'parlano',

    'videos.tag': '// Video ed Edizioni',
    'videos.title1': 'Movimento e',
    'videos.title2': 'magia',
    'videos.featured': 'In Evidenza',
    'videos.all': 'Tutti',
    'videos.reels': 'Reels',
    'videos.tiktok': 'TikTok',
    'videos.youtube': 'YouTube',

    'contact.tag': '// Contatti',
    'contact.title1': 'Parliamo e',
    'contact.title2': 'connettiamoci',
    'contact.name': 'Nome',
    'contact.name.placeholder': 'Il tuo nome',
    'contact.email': 'Email',
    'contact.email.placeholder': 'tua@email.com',
    'contact.message': 'Messaggio',
    'contact.message.placeholder': 'Raccontami del tuo progetto...',
    'contact.send': 'Invia Messaggio',
    'contact.sending': 'Invio in corso...',
    'contact.sent': 'Messaggio Inviato!',
    'contact.error': 'Errore - Riprova',
    'contact.getintouch': 'Mettiti in contatto',
    'contact.followme': 'Seguimi',
    'contact.location': 'Lavoro da remoto, in tutto il mondo',
    'contact.funfact': 'Curiosit\u00e0',
    'contact.funtext': 'I miei gatti approvano ogni design prima della pubblicazione. Hanno un gusto impeccabile e una rigida politica "zero contenuti noiosi".',

    'footer.tagline': 'Trasformo brand in movimenti, un post alla volta. Alimentata da creativit\u00e0, strategia e una quantit\u00e0 malsana di caff\u00e8.',
    'footer.nav': 'Navigazione',
    'footer.social': 'Social',
    'footer.made': 'Fatto con',
    'footer.cats': 'e supervisionato dai gatti.',

    'marquee.social': 'Social Media',
    'marquee.content': 'Creazione Contenuti',
    'marquee.brand': 'Strategia di Brand',
    'marquee.cat': 'Approvato dai Gatti',
    'marquee.viral': 'Contenuti Virali',
    'marquee.community': 'Community Building',
    'marquee.analytics': 'Analisi',
    'marquee.story': 'Storytelling',
  },
};

const I18nContext = createContext<I18nContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('es');

  const nextLang = () => {
    const idx = langOrder.indexOf(lang);
    setLang(langOrder[(idx + 1) % langOrder.length]);
  };

  const t = (key: string): string => {
    return translations[lang][key] || key;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, nextLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within LanguageProvider');
  return ctx;
}
