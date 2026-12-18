// Strings shared across the site: navigation, footer, metadata and project components.
// Page-specific copy lives in src/i18n/pages/.
//
// Every language must define every key: `astro check` fails if one is missing.
import type { Lang } from './config';

const en = {
  'site.title': 'Moi',
  'site.description':
    "Moi's personal site: computational biologist, research software engineer and Rock Climbing Instructor. Projects, CV, mountaineering and blog.",
  'site.jobTitle': 'Computational Biologist',

  'nav.label': 'Main',
  'nav.menu': 'Menu',
  'nav.projects': 'Projects',
  'nav.cv': 'CV',
  'nav.climbing': 'Mountaineering',
  'nav.blog': 'Blog',
  'nav.contact': 'Contact',
  'lang.label': 'Language',

  'footer.tagline': 'Computational Biologist, Research Software Engineer & Rock Climbing Instructor',
  'footer.contact': 'Contact me',
  'footer.rights': 'All rights reserved.',
  'footer.builtWith': 'Built with',

  'date.present': 'present',

  'project.back': '← Back to Projects',
  'project.role': 'My role:',
  'project.englishOnly': 'This project write-up is only available in English.',
  'project.archived': 'archived',
  'project.link.github': 'Open GitHub',
  'project.link.paper': 'Open Paper',
  'project.link.website': 'Open Website',
  'project.link.viewer': 'Open Viewer',
};

export type UiKey = keyof typeof en;

export const ui: Record<Lang, Record<UiKey, string>> = {
  en,
  es: {
    'site.title': 'Moi',
    'site.description':
      'Web personal de Moi: biología computacional, ingeniería de software de investigación e instrucción de escalada en roca. Proyectos, CV, montañismo y blog.',
    'site.jobTitle': 'Biología computacional',

    'nav.label': 'Principal',
    'nav.menu': 'Menú',
    'nav.projects': 'Proyectos',
    'nav.cv': 'CV',
    'nav.climbing': 'Montañismo',
    'nav.blog': 'Blog',
    'nav.contact': 'Contacto',
    'lang.label': 'Idioma',

    'footer.tagline': 'Biología computacional, ingeniería de software de investigación e instrucción de escalada en roca',
    'footer.contact': 'Contacta conmigo',
    'footer.rights': 'Todos los derechos reservados.',
    'footer.builtWith': 'Hecho con',

    'date.present': 'actualidad',

    'project.back': '← Volver a Proyectos',
    'project.role': 'Mi papel:',
    'project.englishOnly': 'La descripción de este proyecto solo está disponible en inglés.',
    'project.archived': 'archivado',
    'project.link.github': 'Ver en GitHub',
    'project.link.paper': 'Leer el artículo',
    'project.link.website': 'Visitar la web',
    'project.link.viewer': 'Abrir el visor',
  },
};
