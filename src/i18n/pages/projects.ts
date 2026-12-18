// Copy for the projects list (src/views/ProjectsPage.astro)
import type { Lang } from '../config';

const en = {
  title: 'Projects - Moi',
  heading: 'Projects',
  intro: "Here is a selection of tools, resources, and apps I've built or contributed to.",
  /** Shown on non-English pages, because project write-ups are only in English */
  englishOnlyNote: '',
};

export const projects: Record<Lang, typeof en> = {
  en,
  es: {
    title: 'Proyectos - Moi',
    heading: 'Proyectos',
    intro: 'Una selección de herramientas, recursos y aplicaciones que he creado o en los que he colaborado.',
    englishOnlyNote: 'Las descripciones de los proyectos solo están disponibles en inglés.',
  },
};
