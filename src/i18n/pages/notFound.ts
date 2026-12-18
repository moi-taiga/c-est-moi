// Copy for the 404 page (src/pages/404.astro). GitHub Pages serves a single 404 page for
// every language, so the English page also shows a short message in each other language.
import type { Lang } from '../config';

const en = {
  title: 'Page not found - Moi',
  description: "Sorry, this page doesn't exist.",
  heading: 'Page not found',
  body: "Sorry, this page doesn't exist or may have moved.",
  homeLink: 'Go to the home page',
  tryPrefix: 'Or try my',
  projects: 'projects',
  cv: 'CV',
  or: 'or',
  blog: 'blog',
};

export const notFound: Record<Lang, typeof en> = {
  en,
  es: {
    title: 'Página no encontrada - Moi',
    description: 'Lo siento, esta página no existe.',
    heading: 'Página no encontrada',
    body: 'Lo siento, esta página no existe o se ha movido.',
    homeLink: 'Ir a la página de inicio',
    tryPrefix: 'O echa un vistazo a mis',
    projects: 'proyectos',
    cv: 'CV',
    or: 'o',
    blog: 'blog',
  },
};
