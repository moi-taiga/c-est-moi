// Copy and data for the CV page (src/views/ResumePage.astro).
//
// Entries are shared between languages: organisations, dates and project links are written
// once, and every translatable field is an object keyed by language ({ en: ..., es: ... }).
// Dates are 'YYYY-MM' (or 'present') and are formatted for each language on the page.
import { langs, type Lang } from '../config';

/** Text in every language */
type T = Record<Lang, string>;

/** The same text in every language, for names that are not translated */
const same = (text: string) => Object.fromEntries(langs.map((lang) => [lang, text])) as T;

export interface Entry {
  org: string;
  role: T;
  start: string;
  end?: string;
  points: Record<Lang, string[]>;
  related?: { label: T; slug: string }[];
}

const en = {
  title: 'CV - Moi',
  heading: 'CV',
  tagline: 'Computational Biologist & Research Software Engineer',
  intro:
    'A snapshot of my education, experience, projects, and skills, from single-cell transcriptomics and machine learning to HPC and teaching research computing.',
  education: 'Education',
  experience: 'Experience',
  relatedProjects: 'Related projects:',
  projects: 'Projects',
  paper: 'Paper ↗',
  skills: 'Skills',
  familiarWith: 'Also familiar with',
  familiarWithNote: 'Tools I have used and am still building confidence in.',
  courses: 'Courses Attended',
  irrelevantCourses: 'Hopefully Irrelevant Courses',
  affiliations: 'Affiliations',
};

export const resume: Record<Lang, typeof en> = {
  en,
  es: {
    title: 'CV - Moi',
    heading: 'CV',
    tagline: 'Biología computacional e ingeniería de software de investigación',
    intro:
      'Un resumen de mi formación, experiencia, proyectos y competencias: desde la transcriptómica de célula única y el aprendizaje automático hasta la HPC y la enseñanza de computación para la investigación.',
    education: 'Formación',
    experience: 'Experiencia',
    relatedProjects: 'Proyectos relacionados:',
    projects: 'Proyectos',
    paper: 'Artículo ↗',
    skills: 'Competencias',
    familiarWith: 'También he trabajado con',
    familiarWithNote: 'Herramientas que he usado y con las que sigo ganando soltura.',
    courses: 'Cursos realizados',
    irrelevantCourses: 'Cursos que espero no necesitar',
    affiliations: 'Afiliaciones',
  },
};

export const education: Entry[] = [
  {
    org: 'University of Southampton',
    role: {
      en: 'Doctorate in Computational Biology (Single-Cell Transcriptomics & Machine Learning)',
      es: 'Doctorado en Biología Computacional (transcriptómica de célula única y aprendizaje automático)',
    },
    start: '2023-01',
    end: '2026-12',
    points: {
      en: [
        'Developing new methods to analyse single-cell transcriptomic data.',
        'Designing, implementing, and deploying research software, including an R package for single-cell trajectory modelling and a variational autoencoder for cell representation.',
      ],
      es: [
        'Desarrollo de nuevos métodos para analizar datos transcriptómicos de célula única.',
        'Diseño, implementación y despliegue de software de investigación, incluido un paquete de R para modelar trayectorias de célula única y un autocodificador variacional para la representación celular.',
      ],
    },
    related: [
      { label: same('PathPinpointR'), slug: 'pseudotime-prediction' },
      { label: { en: 'Generative autoencoder', es: 'Autocodificador generativo' }, slug: 'novel-gene-expression' },
    ],
  },
  {
    org: 'University of Leicester',
    role: {
      en: 'BSc Biological Sciences (Genetics), First Class',
      es: 'Grado (BSc) en Ciencias Biológicas (Genética), First Class (máxima calificación)',
    },
    start: '2018-09',
    end: '2022-06',
    points: {
      en: [
        'Focused on traditional genetics, with an introduction to R, Bash, and HPC for computational biology.',
        "Achieved over 90% in the 'Statistics in R' module.",
      ],
      es: [
        'Centrado en la genética clásica, con una introducción a R, Bash y HPC para la biología computacional.',
        'Más del 90 % en la asignatura «Statistics in R».',
      ],
    },
  },
];

export const experience: Entry[] = [
  {
    org: 'Imperial College London',
    role: same('RSE & HPC Experience Programme'),
    start: '2026-07',
    end: '2027-03',
    points: {
      en: [
        'Work with both the HPC and research software engineering (RSE) teams to develop, test, and deploy software that supports the operation of the compute services and academic research.',
        "Produce a report on the extent of computational biologists' engagement with the research compute services.",
      ],
      es: [
        'Colaboración con los equipos de HPC y de ingeniería de software de investigación (RSE) para desarrollar, probar y desplegar software que da soporte a los servicios de computación y a la investigación académica.',
        'Elaboración de un informe sobre el uso que hace la comunidad de biología computacional de los servicios de computación para la investigación.',
      ],
    },
  },
  {
    org: 'University of Southampton',
    role: { en: 'Software Training Instructor', es: 'Docente de formación en software' },
    start: '2023-07',
    end: 'present',
    points: {
      en: [
        'Instruct a Software Carpentry-style course on Data Analysis and Visualisation in R.',
        "Support other courses covering R, Bash, Python, and Git in the Southampton Research Software Group's computational research skills training.",
      ],
      es: [
        'Impartición de un curso al estilo de Software Carpentry sobre análisis y visualización de datos en R.',
        'Apoyo en otros cursos de R, Bash, Python y Git dentro de la formación en competencias de investigación computacional del Southampton Research Software Group.',
      ],
    },
  },
  {
    org: 'University of Southampton',
    role: { en: 'Teaching Assistant', es: 'Asistente de docencia' },
    start: '2023-09',
    end: 'present',
    points: {
      en: [
        'Assist in running courses ranging from basic coding to advanced transcriptomic and genomic analyses.',
        'Develop and test teaching materials, support students one-to-one, assist with practical sessions, and mark assignments.',
      ],
      es: [
        'Apoyo en cursos que van desde la programación básica hasta análisis transcriptómicos y genómicos avanzados.',
        'Desarrollo y prueba de materiales docentes, apoyo individual al alumnado, ayuda en las sesiones prácticas y corrección de trabajos.',
      ],
    },
  },
  {
    org: 'Bangor University',
    role: { en: 'Teaching Assistant', es: 'Asistente de docencia' },
    start: '2025-09',
    end: 'present',
    points: {
      en: ['Assist in teaching coding in R and basic statistics.', 'Host drop-in sessions and mark assignments.'],
      es: [
        'Apoyo en la enseñanza de programación en R y estadística básica.',
        'Organización de tutorías abiertas y corrección de trabajos.',
      ],
    },
  },
  {
    org: 'University of Southampton',
    role: { en: 'Postgraduate Researcher', es: 'Personal investigador de posgrado' },
    start: '2022-07',
    end: '2022-12',
    points: {
      en: ['Analysed phage genomes in the gut microbiome.'],
      es: ['Análisis de genomas de fagos del microbioma intestinal.'],
    },
  },
  {
    org: 'University of Leicester',
    role: { en: 'Bioinformatics Intern', es: 'Prácticas en bioinformática' },
    start: '2021-07',
    points: {
      en: ['Preprocessed honey bee genomic and methylomic data using HPC.'],
      es: ['Preprocesamiento de datos genómicos y metilómicos de abejas melíferas con HPC.'],
    },
    related: [
      {
        label: { en: 'DNA methylation analysis in bees', es: 'Análisis de la metilación del ADN en abejas' },
        slug: 'honey-bee-methylation',
      },
    ],
  },
];

export const skills: { area: T; items: T }[] = [
  { area: { en: 'Programming', es: 'Programación' }, items: same('R, Python, Bash, Git') },
  {
    area: { en: 'High-performance computing', es: 'Computación de alto rendimiento' },
    items: {
      en: 'Unix-based HPC, Slurm and PBS job schedulers, GPU model training, Conda/Mamba environments',
      es: 'HPC basada en Unix, gestores de colas Slurm y PBS, entrenamiento de modelos en GPU, entornos Conda/Mamba',
    },
  },
  {
    area: { en: 'Machine learning', es: 'Aprendizaje automático' },
    items: {
      en: 'Machine learning development, including variational autoencoders',
      es: 'Desarrollo de modelos de aprendizaje automático, incluidos autocodificadores variacionales',
    },
  },
  {
    area: { en: 'Single-cell transcriptomics', es: 'Transcriptómica de célula única' },
    items: {
      en: 'Single-cell analysis and trajectory modelling with Seurat, Bioconductor, Scanpy, and AnnData',
      es: 'Análisis de célula única y modelado de trayectorias con Seurat, Bioconductor, Scanpy y AnnData',
    },
  },
  {
    area: { en: 'R package development', es: 'Desarrollo de paquetes de R' },
    items: same('devtools, roxygen2, testthat, R CMD check'),
  },
  {
    area: { en: 'Teaching', es: 'Docencia' },
    items: {
      en: 'Software Carpentry-style instruction, developing course materials, one-to-one support',
      es: 'Formación al estilo de Software Carpentry, desarrollo de materiales didácticos, apoyo individual',
    },
  },
];

// Skills I have used but am not yet confident in
export const familiarWith: T[] = [
  { en: 'Containers (Podman, Docker)', es: 'Contenedores (Podman, Docker)' },
  same('Django'),
  same('PyTorch'),
  same('scikit-learn'),
  { en: 'Python testing', es: 'Testing en Python' },
  same('GitHub Actions'),
  same('MkDocs'),
];

const days = (n: number): T => ({ en: n === 1 ? '1 day' : `${n} days`, es: n === 1 ? '1 día' : `${n} días` });
const halfDay: T = { en: 'half a day', es: 'medio día' };

// Course names are the courses' own titles, so they stay in English
export const courses: { name: T; duration: T }[] = [
  { name: same("SSI's Industry Skills for Software Engineering"), duration: days(5) },
  { name: same('Software Carpentry-Style Instructor Training'), duration: days(1) },
  { name: same('Project Management for Software Engineering'), duration: days(1) },
  { name: same('Introduction to Qualitative Research Methods'), duration: halfDay },
  { name: same('Machine Learning for Tabular Data in R'), duration: days(2) },
  { name: same('Containers for Reproducible Research'), duration: days(1) },
  { name: same('Data Analysis and Visualisation in R'), duration: days(1) },
  { name: same('Parallelisation in R'), duration: days(1) },
  { name: same('Green Use of HPC'), duration: days(1) },
];

export const irrelevantCourses: { name: T; duration: T }[] = [
  { name: { en: 'First Aid (16 hours)', es: 'Primeros auxilios (16 horas)' }, duration: days(2) },
];

export const affiliations: { name: string; role: T }[] = [
  { name: 'Society of Research Software Engineering', role: { en: 'Member', es: 'Miembro' } },
];
