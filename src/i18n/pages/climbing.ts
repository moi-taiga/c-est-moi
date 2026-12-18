// Copy for the climbing page (src/views/ClimbingPage.astro)
import type { Lang } from '../config';

const en = {
  title: 'Mountaineering - Moi',
  heading: 'Mountaineering',
  intro:
    'Time in the mountains is a good counterweight to working at a computer. It asks for focus, patience and clear decisions; I enjoy teaching people to build skills in both of those environments.',
  approachHeading: 'How I teach',
  approach:
    'I primarily focus on teaching beginner climbers foundational safety techniques so they can safely build the confidence to become competent, independent climbers.',
  qualificationsHeading: 'Qualifications',
  // Qualification names are Mountain Training's own titles, so they stay in English
  rci: 'This qualification lets me teach climbing indoors and outdoors, including single-pitch trad and sport; it does not cover multi-pitch climbing or sea cliffs.',
  ml: 'I’m working towards the Mountain Leader qualification so I can lead groups walking and camping in the mountains.',
  logoAlt: 'Mountain Training Logo',
  bookingHeading: 'Book a session',
  bookingBeforeLink: 'If you’d like instruction or advice on getting started outdoors, please ',
  bookingLink: 'get in touch',
  bookingAfterLink: '.',
};

export const climbing: Record<Lang, typeof en> = {
  en,
  es: {
    title: 'Montañismo - Moi',
    heading: 'Montañismo',
    intro:
      'Pasar tiempo en la montaña es un buen contrapeso a trabajar delante de un ordenador. Exige concentración, paciencia y decisiones claras, y disfruto enseñando a la gente a desarrollar habilidades en ambos entornos.',
    approachHeading: 'Cómo enseño',
    approach:
      'Me centro sobre todo en enseñar las técnicas de seguridad básicas a quienes empiezan a escalar, para que ganen confianza de forma segura y lleguen a escalar con competencia y autonomía.',
    qualificationsHeading: 'Titulaciones',
    rci: 'Esta titulación me permite enseñar escalada en interior y exterior, incluidas vías de un solo largo de clásica y deportiva; no cubre vías de varios largos ni acantilados marinos.',
    ml: 'Estoy en formación para obtener la titulación de Mountain Leader, que me permitirá guiar acampadas y rutas a pie por la montaña.',
    logoAlt: 'Logotipo de Mountain Training',
    bookingHeading: 'Reservar una sesión',
    bookingBeforeLink: 'Si quieres clases o consejos para empezar a escalar en exterior, ',
    bookingLink: 'escríbeme',
    bookingAfterLink: '.',
  },
};
