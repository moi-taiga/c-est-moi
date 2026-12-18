// Copy for the home page (src/views/HomePage.astro and src/components/HeroSection.astro)
import type { Lang } from '../config';

const en = {
  title: 'Moi - Computational Biologist, Research Software Engineer, Climbing Instructor',
  hero: {
    eyebrow: 'Biology • Code • Climbing',
    heading: "Hi, I'm Moi",
    roles: 'Computational Biologist • Research Software Engineer • Climbing Instructor',
    intro:
      'I explore the intersection of data, biology, and computation, build tools to solve complex problems, and teach people how to scale cliffs safely.',
    aboutButton: 'More About Me',
    workButton: 'View My Work',
    climbingButton: 'Climbing',
  },
  welcome: {
    heading: 'Bridging Between Coding and Cliffs',
    body: 'Welcome to my digital home. I spend my days developing software and models for biological research, and my evenings sharing my passion for climbing. Take a look around to see my academic path, my coding projects, and my journey on rock.',
    cta: "Let's Connect",
  },
  about: {
    heading: 'About Me',
    intro: "I'm Moi, a computational biologist, research software engineer, and climbing instructor.",
    sections: [
      {
        heading: 'Academic Background',
        body: "I'm completing a doctorate in computational biology at the University of Southampton, developing new methods to analyse single-cell transcriptomic data with machine learning. Before that, I studied genetics at the University of Leicester.",
      },
      {
        heading: 'Research Software',
        body: "I design, build, and deploy research software, from R packages for single-cell trajectory modelling to generative models of gene expression. I'm currently on Imperial College London's RSE & HPC Experience Programme, and I teach R, Bash, Python, and Git on research computing courses. I'm passionate about open-source software and making research more accessible.",
      },
      {
        heading: 'Climbing',
        body: "When I'm not behind a screen, you'll likely find me at the local climbing gym or crag. I instruct climbers of all levels and love the problem-solving nature of the sport.",
      },
    ],
  },
  projects: {
    heading: 'Recent Projects',
    intro: 'Some of my recent coding and data science work.',
    viewAll: 'View All →',
  },
};

export const home: Record<Lang, typeof en> = {
  en,
  es: {
    title: 'Moi - Biología computacional, ingeniería de software de investigación e instrucción de escalada',
    hero: {
      eyebrow: 'Biología • Código • Escalada',
      heading: '¡Hola, soy Moi!',
      roles: 'Biología computacional • Ingeniería de software de investigación • Instrucción de escalada',
      intro:
        'Exploro la intersección entre los datos, la biología y la computación, creo herramientas para resolver problemas complejos y enseño a escalar paredes de roca con seguridad.',
      aboutButton: 'Más sobre mí',
      workButton: 'Ver mi trabajo',
      climbingButton: 'Escalada',
    },
    welcome: {
      heading: 'Entre el código y la roca',
      body: 'Te doy la bienvenida a mi rincón digital. Paso los días desarrollando software y modelos para la investigación biológica, y las tardes compartiendo mi pasión por la escalada. Echa un vistazo para conocer mi trayectoria académica, mis proyectos de programación y mi camino en la roca.',
      cta: 'Hablemos',
    },
    about: {
      heading: 'Sobre mí',
      intro:
        'Soy Moi y me dedico a la biología computacional, la ingeniería de software de investigación y la instrucción de escalada.',
      sections: [
        {
          heading: 'Formación académica',
          body: 'Estoy terminando un doctorado en biología computacional en la University of Southampton, donde desarrollo nuevos métodos para analizar datos transcriptómicos de célula única con aprendizaje automático. Antes estudié genética en la University of Leicester.',
        },
        {
          heading: 'Software de investigación',
          body: 'Diseño, desarrollo y despliego software de investigación, desde paquetes de R para modelar trayectorias de célula única hasta modelos generativos de expresión génica. Actualmente participo en el RSE & HPC Experience Programme del Imperial College London y enseño R, Bash, Python y Git en cursos de computación para la investigación. Me apasionan el software de código abierto y hacer que la investigación sea más accesible.',
        },
        {
          heading: 'Escalada',
          body: 'Cuando no estoy delante de una pantalla, lo más probable es que me encuentres en el rocódromo o en alguna escuela de escalada cercana. Doy clases a gente de todos los niveles y me encanta que este deporte consista, en el fondo, en resolver problemas.',
        },
      ],
    },
    projects: {
      heading: 'Proyectos recientes',
      intro: 'Algunos de mis trabajos recientes de programación y ciencia de datos.',
      viewAll: 'Ver todos →',
    },
  },
};
