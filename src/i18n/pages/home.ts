// Copy for the home page (src/views/HomePage.astro and src/components/HeroSection.astro)
import type { Lang } from '../config';

const en = {
  title: 'Moi - Computational Biologist, Research Software Engineer, Rock Climbing Instructor',
  hero: {
    eyebrow: 'Biology • Code • Mountaineering',
    heading: "Hi, I'm Moi",
    roles: 'Computational Biologist • Research Software Engineer • Rock Climbing Instructor',
    intro: 'I build software for biological research, support research computing and teach rock climbing skills.',
    aboutButton: 'About me',
    workButton: 'My projects',
    climbingButton: 'Mountaineering',
  },
  welcome: {
    heading: 'Research, Software and Getting Outdoors',
    body: 'I’m a computational biologist and research software engineer building tools for reproducible biological analysis. Away from the office, I teach climbing skills and enjoy surfing.',
    cta: 'Get in touch',
  },
  about: {
    heading: 'About Me',
    intro: 'I’m Moi, a computational biologist, research software engineer and Rock Climbing Instructor.',
    sections: [
      {
        heading: 'Academic Background',
        body: 'Currently, I work at Imperial College London as part of the Research Software Engineering and High Performance Computing Programme. I completed my doctorate in computational biology at the University of Southampton, where I developed machine learning methods for single-cell transcriptomic data. Before that, I studied genetics at the University of Leicester.',
      },
      {
        heading: 'Research Software',
        body: 'I build research software ranging from highly parallelised HPC pipelines to generative machine learning models of gene expression. I’m currently part of Imperial College London’s RSE & HPC Experience Programme, and I have experience teaching R, Bash, Python and Git. I care about open-source software and making research tools easier to use.',
      },
      {
        heading: 'Mountaineering',
        body: 'When I can get away from the office, I enjoy getting outside and into the mountains. I teach the foundations of traditional climbing safety systems.',
      },
    ],
  },
  projects: {
    heading: 'Recent Projects',
    intro: 'A few recent pieces of work.',
    viewAll: 'All projects →',
  },
};

export const home: Record<Lang, typeof en> = {
  en,
  es: {
    title: 'Moi - Biología computacional, ingeniería de software de investigación e instrucción de escalada en roca',
    hero: {
      eyebrow: 'Biología • Código • Montañismo',
      heading: '¡Hola, soy Moi!',
      roles: 'Biología computacional • Ingeniería de software de investigación • Instrucción de escalada en roca',
      intro:
        'Desarrollo software para la investigación biológica, doy soporte a la computación científica y enseño técnicas de escalada en roca.',
      aboutButton: 'Sobre mí',
      workButton: 'Mis proyectos',
      climbingButton: 'Montañismo',
    },
    welcome: {
      heading: 'Investigación, software y aire libre',
      body: 'Me dedico a la biología computacional y a la ingeniería de software de investigación, y desarrollo herramientas para análisis biológicos reproducibles. Fuera de la oficina, enseño técnicas de escalada y disfruto del surf.',
      cta: 'Contacta conmigo',
    },
    about: {
      heading: 'Sobre mí',
      intro:
        'Soy Moi y me dedico a la biología computacional, la ingeniería de software de investigación y la instrucción de escalada en roca.',
      sections: [
        {
          heading: 'Formación académica',
          body: 'Actualmente trabajo en el Imperial College London, dentro del Research Software Engineering and High Performance Computing Programme. Hice el doctorado en biología computacional en la University of Southampton, donde desarrollé métodos de aprendizaje automático para datos transcriptómicos de célula única. Antes estudié genética en la University of Leicester.',
        },
        {
          heading: 'Software de investigación',
          body: 'Desarrollo software de investigación que va desde pipelines de HPC altamente paralelizados hasta modelos generativos de aprendizaje automático de la expresión génica. Actualmente formo parte del RSE & HPC Experience Programme del Imperial College London y tengo experiencia enseñando R, Bash, Python y Git. Me importan el software de código abierto y que las herramientas de investigación sean más fáciles de usar.',
        },
        {
          heading: 'Montañismo',
          body: 'Cuando puedo escaparme de la oficina, me gusta salir al aire libre y a la montaña. Enseño los fundamentos de los sistemas de seguridad de la escalada clásica.',
        },
      ],
    },
    projects: {
      heading: 'Proyectos recientes',
      intro: 'Algunos de mis trabajos recientes.',
      viewAll: 'Todos los proyectos →',
    },
  },
};
