import { Injectable } from '@angular/core';
import { Project } from '../models/project.model';
import { Course } from '../models/course.model';
import { Skill, Methodology } from '../models/skill.model';
import { NavItem } from '../models/nav-item.model';

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  readonly navItems: NavItem[] = [
    { label: 'Inicio', route: '/inicio' },
    { label: 'Sobre mí', route: '/sobre-mi' },
    { label: 'Experiencia', route: '/experiencia' },
    { label: 'Skills', route: '/skills/metodologias' },
    { label: 'Contacto', route: '/contacto' },
  ];

  readonly personalInfo = {
    name: 'Rolón Gabriel',
    role: 'Desarrollador de software',
    email: 'gabrielomarrolon.c@gmail.com',
    github: 'GabrielR-Dev',
    linkedin: 'gabrielomarrolon96',
    bio: `Soy un desarrollador de software apasionado por la tecnología y la creación de soluciones innovadoras. Me especializo en el desarrollo de aplicaciones web y móviles, con un enfoque en la calidad del código y la experiencia del usuario. Mi objetivo es seguir aprendiendo y creciendo profesionalmente, contribuyendo a proyectos que tengan un impacto positivo.`,
    skills: ['Trabajo en equipo', 'Resolución de problemas', 'Comunicación efectiva', 'Aprendizaje autodidacta'],
    languages: ['Español (Nativo)', 'Inglés (Basico - A1)'],
    hobbies: ['Programación', 'Música', 'Videojuegos', 'Ciberseguridad'],
  };

  readonly projects: Project[] = [
    {
      id: 1,
      title: 'Asapp',
      description: 'El propósito de la aplicación es facilitar la gestión del presentismo en eventos, clases, reuniones, entre otros, para mejorar la organización y control de asistencia.',
      imageUrl: '',
      technologies: ['Ionic', 'Angular', 'TypeScript', 'Firebase', 'Node.js'],
      repoFrontend: 'https://github.com/GabrielR-Dev/app-asistencias-frontend',
      repoBackend: 'https://github.com/GabrielR-Dev/app-asistencias-backend',
      downloadApk: 'https://drive.google.com/drive/folders/1MvWpj9cjhEWZht-hf9NynAzdmd7FqoXO',
    },
    {
      id: 2,
      title: 'Plataforma de Turismo',
      description: 'Plataforma web de gestión de tareas y proyectos colaborativos, diseñada para equipos de trabajo ágiles. Permite la creación de tableros Kanban, asignación de tareas, seguimiento de sprints y generación de reportes de productividad.',
      imageUrl: '',
      technologies: ['Angular', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'Bootstrap'],
      repoFrontend: 'https://github.com/gabrielrolon/kiago-frontend',
      repoBackend: 'https://github.com/gabrielrolon/kiago-backend',
      downloadApk: '',
    },
  ];

  readonly courses: Course[] = [
    {
      id: 1,
      title: 'Inglés',
      institution: '',
      date: 'Presente',
      description: 'Mejora de habilidades de lectura, escritura y comunicación oral para expresar y comprender ideas en contextos cotidianos y laborales.',
    },
    {
      id: 2,
      title: 'Tecnicatura Superior en Desarrollo de Software',
      institution: 'IFTS N°11, Parque Patricios',
      date: 'Mar 2024 - Presente',
      description: 'Formación en análisis, modelado y diseño de soluciones de software utilizando UML y patrones de diseño. Desarrollo y optimización de código con buenas prácticas, control de versiones y documentación técnica. Pruebas unitarias con criterios de seguridad y confidencialidad, y trabajo colaborativo.',
    },
    {
      id: 3,
      title: 'AWS Cloud Practitioner',
      institution: 'Amazon Web Services',
      date: '2024',
      description: 'Certificación que valida conocimientos fundamentales sobre la nube de AWS, incluyendo servicios principales, arquitectura, seguridad, facturación y modelos de implementación.',
      technologies: ['aws'],
      badgeLink: 'https://www.credly.com/badges/dcda39fa-f6c5-46c0-879f-9e7202629cd2/linked_in_profile',
    },
    {
      id: 4,
      title: 'Desarrollo Web',
      institution: 'CoderHouse',
      date: 'Jul 2023',
      description: 'Conocimientos sólidos en las bases del desarrollo frontend, para la creación de sitios web dinámicos. Aprendí a estructurar páginas, darles estilo y aplicar buenas prácticas de diseño responsivo.',
      technologies: ['html', 'css', 'javascript', 'bootstrap', 'git'],
      imageUrl: 'img/cert-des-web-coderhouse.jpg',
    },
    {
      id: 5,
      title: 'Fullstack Java',
      institution: 'Codo a Codo',
      date: 'Mar 2023',
      description: 'Formación en desarrollo frontend y backend, trabajando con HTML5, CSS3, JavaScript, JSON y Java para la construcción de aplicaciones web integrales.',
      technologies: ['html', 'css', 'javascript', 'java', 'mysql'],
      imageUrl: 'img/cert-codo-a-codo.jpg',
    },
    {
      id: 6,
      title: 'Desarrollador Fullstack',
      institution: 'Argentina Programa',
      date: 'Mar 2022',
      description: 'Formación orientada al desarrollo completo de aplicaciones web, abarcando tanto la construcción de interfaces de usuario como la lógica de negocio y la gestión de datos. Incluyó prácticas en proyectos integrales, metodologías ágiles y buenas prácticas de programación.',
      technologies: ['html', 'css', 'javascript', 'java', 'spring', 'mysql', 'postgresql', 'git', 'github'],
      imageUrl: 'img/cert-argentina-programa.jpg',
    }

  ];

  readonly methodologies: Methodology[] = [
    {
      id: 1,
      title: 'Scrum',
      description: 'Metodología ágil para la gestión de proyectos que facilita el trabajo colaborativo, la adaptación al cambio y la entrega continua de valor mediante sprints y ceremonias.',
      icon: 'scrum',
    },
    {
      id: 2,
      title: 'UML',
      description: 'Lenguaje de modelado unificado utilizado para visualizar, especificar, construir y documentar los artefactos de un sistema de software orientado a objetos.',
      icon: 'uml',
    },
    {
      id: 3,
      title: 'Kanban',
      description: 'Método visual para gestionar el flujo de trabajo, limitando el trabajo en progreso y optimizando la eficiencia del equipo mediante tableros y columnas.',
      icon: 'kanban',
    },
  ];

  readonly techSkills: Skill[] = [
    { id: 1, name: 'HTML', icon: 'html' },
    { id: 2, name: 'CSS', icon: 'css' },
    { id: 3, name: 'SCSS', icon: 'scss' },
    { id: 4, name: 'JavaScript', icon: 'javascript' },
    { id: 5, name: 'Angular', icon: 'angular' },
    { id: 6, name: 'TypeScript', icon: 'typescript' },
    { id: 7, name: 'Ionic', icon: 'ionic' },
    { id: 8, name: 'Bootstrap', icon: 'bootstrap' },
    { id: 9, name: 'Java', icon: 'java' },
    { id: 10, name: 'Spring', icon: 'spring' },
    { id: 11, name: 'Spring Boot', icon: 'springboot' },
    { id: 12, name: 'MySQL', icon: 'mysql' },
    { id: 13, name: 'PostgreSQL', icon: 'postgresql' },
    { id: 14, name: 'AWS', icon: 'aws' },
  ];

  readonly tools: Skill[] = [
    { id: 1, name: 'Git', icon: 'git' },
    { id: 2, name: 'GitHub', icon: 'github' },
    { id: 3, name: 'VS Code', icon: 'vscode' },
    { id: 4, name: 'IntelliJ', icon: 'intellij' },
    { id: 5, name: 'Postman', icon: 'postman' },
    { id: 6, name: 'Docker', icon: 'docker' },
    { id: 7, name: 'n8n', icon: 'n8n' },
    { id: 8, name: 'Claude Code', icon: 'claude' },
    { id: 9, name: 'Ollama', icon: 'ollama' },
  ];
}
