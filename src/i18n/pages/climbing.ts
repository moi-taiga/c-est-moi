// Copy for the climbing page (src/views/ClimbingPage.astro)
import type { Lang } from '../config';

const en = {
  title: 'Climbing - Moi',
  heading: 'Climbing Info',
  intro:
    'Climbing has taught me focus, patience, and problem-solving beyond the keyboard. As an instructor, I aim to help others find that same mental clarity and physical challenge.',
  approachHeading: 'My Approach',
  approach:
    'I coach climbers from beginner to intermediate levels, focusing on body awareness, footwork, and reading the rock. Whether in the gym training on plastic, or heading outside for real rock, safety and steady progression are core to my teaching method.',
  qualificationsHeading: 'Qualifications',
  // Qualification names are Mountain Training's own titles, so they stay in English
  rci: 'Qualified means I can teach indoors/outdoors/sport/trad so long as it is single-pitch and not a sea cliff.',
  ml: 'Working towards becoming a mountain leader, allowing for the leading of camping and walking in the mountains.',
  logoAlt: 'Mountain Training Logo',
  bookingHeading: 'Booking a Session',
  bookingBeforeLink:
    "I currently hold regular sessions locally. If you're interested in climbing instruction or want some tips on breaking into the sport, get in touch through my ",
  bookingLink: 'contact page',
  bookingAfterLink: '.',
};

export const climbing: Record<Lang, typeof en> = {
  en,
  es: {
    title: 'Escalada - Moi',
    heading: 'Escalada',
    intro:
      'La escalada me ha enseñado concentración, paciencia y a resolver problemas más allá del teclado. Cuando enseño, mi objetivo es ayudar a otras personas a encontrar esa misma claridad mental y ese reto físico.',
    approachHeading: 'Mi enfoque',
    approach:
      'Entreno a gente de nivel principiante a intermedio, con especial atención a la conciencia corporal, el trabajo de pies y la lectura de la roca. Tanto si entrenamos en el rocódromo como si salimos a la roca de verdad, la seguridad y una progresión constante son la base de mi forma de enseñar.',
    qualificationsHeading: 'Titulaciones',
    rci: 'Esta titulación me permite enseñar en interior y exterior, en deportiva y en clásica, siempre que sean vías de un solo largo y no acantilados marinos.',
    ml: 'Estoy en formación para obtener la titulación de Mountain Leader, que me permitirá guiar acampadas y rutas a pie por la montaña.',
    logoAlt: 'Logotipo de Mountain Training',
    bookingHeading: 'Reservar una sesión',
    bookingBeforeLink:
      'Ahora mismo doy sesiones con regularidad en mi zona. Si te interesa aprender a escalar o quieres algunos consejos para empezar en este deporte, escríbeme a través de mi ',
    bookingLink: 'página de contacto',
    bookingAfterLink: '.',
  },
};
