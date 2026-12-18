// Copy for the blog list (src/views/BlogPage.astro)
import type { Lang } from '../config';

const en = {
  title: 'Blog - Moi',
  heading: 'Blog',
  intro: 'Thoughts on coding, data science, climbing, and academia.',
  empty: 'No posts yet. Check back soon!',
  /** Shown on non-English pages, because posts are only in English */
  englishOnlyNote: '',
};

export const blog: Record<Lang, typeof en> = {
  en,
  es: {
    title: 'Blog - Moi',
    heading: 'Blog',
    intro: 'Reflexiones sobre programación, ciencia de datos, escalada y el mundo académico.',
    empty: 'Todavía no hay entradas. ¡Vuelve pronto!',
    englishOnlyNote: 'Las entradas del blog solo están disponibles en inglés.',
  },
};
