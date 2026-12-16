'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { L3 } from '@/lib/data';

export type Lang = 'es' | 'en' | 'it';
export const LANGS: Lang[] = ['es', 'en', 'it'];

const T: Record<string, L3> = {
  'nav.home': { es: 'Inicio', en: 'Home', it: 'Home' },
  'nav.about': { es: 'Social Media Manager', en: 'Social Media Manager', it: 'Social Media Manager' },
  'nav.content': { es: 'Contenido', en: 'Content', it: 'Contenuti' },
  'nav.videos': { es: 'Videos', en: 'Videos', it: 'Video' },
  'videos.heading': { es: 'Contenido que creo', en: 'Content I create', it: 'Contenuti che creo' },
  'videos.lead': { es: 'Elige un tema y mira los videos.', en: 'Pick a topic and watch the videos.', it: 'Scegli un tema e guarda i video.' },
  'videos.title1': { es: 'Video', en: 'Video', it: 'Video' },
  'videos.title2': { es: 'Portfolio', en: 'Portfolio', it: 'Portfolio' },
  'videos.more': { es: 'Ver más', en: 'See more', it: 'Vedi altro' },
  'videos.watch': { es: 'Ver en', en: 'Watch on', it: 'Guarda su' },
  'videos.soon': { es: 'Próximamente', en: 'Coming soon', it: 'Prossimamente' },
  'nav.branding': { es: 'Branding', en: 'Branding', it: 'Branding' },
  'nav.cm': { es: 'CM', en: 'CM', it: 'CM' },
  'nav.metrics': { es: 'Métricas', en: 'Metrics', it: 'Metriche' },
  'nav.contact': { es: 'Contacto', en: 'Contact', it: 'Contatti' },
  'nav.languages': { es: 'Idiomas', en: 'Languages', it: 'Lingue' },

  'hero.role': { es: 'Social Media Manager', en: 'Social Media Manager', it: 'Social Media Manager' },
  'hero.lead': {
    es: 'Estrategias, comunidades e identidades de marca que conectan con el cliente ideal.',
    en: 'Strategies, communities and brand identities that connect with the ideal client.',
    it: 'Strategie, community e identità di marca che connettono con il cliente ideale.',
  },
  'hero.about': { es: 'Sobre mí', en: 'About me', it: 'Chi sono' },
  'hero.contact': { es: 'Contacto', en: 'Contact', it: 'Contatti' },
  'hero.social': { es: 'Redes sociales', en: 'Social media', it: 'Social media' },

  'about.title': { es: 'Sobre mí', en: 'About me', it: 'Chi sono' },
  'about.bio': {
    es: 'Hola, soy Brigitte Escorihuela. Soy una apasionada de las redes sociales y tengo experiencia en la gestión de comunidades. Me mantengo al día de las últimas tendencias para desarrollar estrategias eficaces y crear identidades de marca. Mi objetivo es conectar con el público a través de mensajes que atraigan al cliente ideal para generar una conexión emocional.',
    en: "Hi, I'm Brigitte Escorihuela. I'm passionate about social media and experienced in community management. I keep up with the latest trends to develop effective strategies and build brand identities. My goal is to connect with the audience through messages that attract the ideal client and create an emotional connection.",
    it: "Ciao, sono Brigitte Escorihuela. Sono appassionata di social media e ho esperienza nella gestione di community. Resto aggiornata sulle ultime tendenze per sviluppare strategie efficaci e creare identità di marca. Il mio obiettivo è connettermi con il pubblico attraverso messaggi che attraggano il cliente ideale e creino una connessione emotiva.",
  },
  'about.education': { es: 'Formación', en: 'Education', it: 'Formazione' },
  'about.tools': { es: 'Habilidades', en: 'Skills', it: 'Competenze' },
  'about.languages': { es: 'Idiomas', en: 'Languages', it: 'Lingue' },

  'branding.title': { es: 'Branding', en: 'Branding', it: 'Branding' },
  'branding.lead': { es: 'Logos e identidades para negocios reales.', en: 'Logos and identities for real businesses.', it: 'Logo e identità per attività reali.' },
  'content.title': { es: 'Contenido digital', en: 'Digital content', it: 'Contenuti digitali' },
  'content.lead': { es: 'Feeds, piezas y diseño para redes.', en: 'Feeds, pieces and design for social media.', it: 'Feed, grafiche e design per i social.' },
  'cm.title': { es: 'Community Manager', en: 'Community Manager', it: 'Community Manager' },
  'cm.lead': { es: 'Gestión de marcas desde cero y crecimiento orgánico.', en: 'Managing brands from scratch and organic growth.', it: 'Gestione di brand da zero e crescita organica.' },
  'metrics.title': { es: 'Métricas', en: 'Metrics', it: 'Metriche' },
  'metrics.lead': { es: 'Datos reales de mi trabajo.', en: 'Real data from my work.', it: 'Dati reali del mio lavoro.' },
  'metrics.note': {
    es: 'Resultados de un post de Estética Betsabed Escorihuela y de mi trabajo con Brendanails.',
    en: 'Results from one Estética Betsabed Escorihuela post and my work with Brendanails.',
    it: 'Risultati di un post di Estética Betsabed Escorihuela e del mio lavoro con Brendanails.',
  },
  'metrics.sources': { es: 'De dónde llegaron las visualizaciones', en: 'Where the views came from', it: 'Da dove arrivavano le visualizzazioni' },
  'metrics.audience': { es: 'Quién vio el post', en: 'Who saw the post', it: 'Chi ha visto il post' },
  'metrics.followers': { es: 'Seguidores', en: 'Followers', it: 'Follower' },
  'metrics.nonfollowers': { es: 'No seguidores', en: 'Non-followers', it: 'Non follower' },
  'metrics.views': { es: 'visualizaciones', en: 'views', it: 'visualizzazioni' },
  'case.instagram': { es: 'Ver en Instagram', en: 'View on Instagram', it: 'Vedi su Instagram' },
  'hero.labelL': { es: 'Social Media Manager y diseñadora gráfica', en: 'Social Media Manager and graphic designer', it: 'Social Media Manager e graphic designer' },
  'hero.labelR': { es: 'Portfolio creativo', en: 'Creative portfolio', it: 'Portfolio creativo' },
  'hero.statement': { es: 'Creo estrategias y marcas que conectan', en: 'I create strategies and brands that connect', it: 'Creo strategie e brand che connettono' },
  'hero.short': {
    es: 'Apasionada de las redes sociales, con experiencia en la gestión de comunidades e identidades de marca.',
    en: 'Passionate about social media, with experience in community management and brand identities.',
    it: 'Appassionata di social media, con esperienza nella gestione di community e identità di marca.',
  },
  'hero.avail': { es: 'Disponible para proyectos', en: 'Available for projects', it: 'Disponibile per progetti' },
  'tools.title': { es: 'Herramientas que uso', en: 'Tools I use', it: 'Strumenti che uso' },
  'cta.title': { es: 'Creemos algo increíble', en: "Let's create something amazing", it: 'Creiamo qualcosa di straordinario' },
  'cta.open': { es: 'Estoy abierta a nuevos proyectos', en: "I'm open to new projects", it: 'Sono aperta a nuovi progetti' },
  'cta.sub': { es: 'Construyamos juntos algo con impacto y belleza.', en: "Let's build something impactful and beautiful together.", it: "Costruiamo insieme qualcosa d'impatto e bello." },
  'thanks': { es: 'Gracias por visitarme', en: 'Thank you for visiting', it: 'Grazie per la visita' },
  'case.selected': { es: 'Proyectos seleccionados', en: 'Selected projects', it: 'Progetti selezionati' },
  'logos.hint': { es: 'Toca un logo para ver el original a color', en: 'Tap a logo to see the original in colour', it: "Tocca un logo per vedere l'originale a colori" },
  'logos.open': { es: 'Ver logo original', en: 'View original logo', it: 'Vedi logo originale' },
  'case.view': { es: 'Ver proyecto', en: 'View project', it: 'Vedi progetto' },
  'case.close': { es: 'Cerrar', en: 'Close', it: 'Chiudi' },
  'case.prev': { es: 'Anterior', en: 'Previous', it: 'Precedente' },
  'case.next': { es: 'Siguiente', en: 'Next', it: 'Successivo' },

  'contact.title': { es: 'Contacto', en: 'Contact', it: 'Contatti' },
  'contact.lead': { es: 'Cuéntame sobre tu marca.', en: 'Tell me about your brand.', it: 'Raccontami del tuo brand.' },
  'contact.name': { es: 'Nombre', en: 'Name', it: 'Nome' },
  'contact.email': { es: 'Correo', en: 'Email', it: 'Email' },
  'contact.message': { es: 'Mensaje', en: 'Message', it: 'Messaggio' },
  'contact.send': { es: 'Enviar por correo', en: 'Send by email', it: 'Invia per email' },
  'contact.hint': {
    es: 'Se abrirá tu app de correo con el mensaje listo para enviar.',
    en: 'Your email app will open with the message ready to send.',
    it: "Si aprirà la tua app di posta con il messaggio pronto da inviare.",
  },
  'footer.rights': { es: 'Todos los derechos reservados', en: 'All rights reserved', it: 'Tutti i diritti riservati' },
};

interface Ctx { lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string; l: (o: L3) => string }
const I18nContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('es');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('lang') as Lang | null;
      if (saved && LANGS.includes(saved)) setLangState(saved);
      else {
        const nav = navigator.language.slice(0, 2) as Lang;
        if (LANGS.includes(nav)) setLangState(nav);
      }
    } catch {}
  }, []);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem('lang', l); } catch {}
  };
  const t = (k: string) => T[k]?.[lang] ?? k;
  const l = (o: L3) => o[lang];

  return <I18nContext.Provider value={{ lang, setLang, t, l }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within LanguageProvider');
  return ctx;
}
