export const profileData = {
  name: 'José Ramón Quinto Crespo',
  role: 'Desarrollador Full Stack Junior',
  tagline: 'Java (Spring Boot) · React (Vite) · MySQL · Entornos Linux',
  summary:
    'Desarrollo aplicaciones web de gestión con arquitectura desacoplada, control de acceso por roles y bases de datos relacionales. También aporto experiencia en creación web desde cero, CMS y administración de servidores Ubuntu con MySQL.',
  location: 'Murcia, España',
  contact: {
    email: 'jrquintus@hotmail.com',
    github: 'https://github.com/JrQuintoC',
    linkedin: 'https://www.linkedin.com/in/jos%C3%A9-ram%C3%B3n-quinto-61755753',
  },
};

export const aboutParagraphs = [
  'Soy Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM), con formación previa en Administración de Empresas (especialidad en Informática de Gestión) y Certificados de Profesionalidad de nivel 3 en desarrollo web, programación estructurada y sistemas informáticos.',
  'Esta combinación me permite comprender tanto la lógica operativa de un negocio como su arquitectura técnica. En entornos de prácticas he participado en desarrollos web y aplicaciones de gestión, así como en la administración de servidores Ubuntu, gestión de bases de datos MySQL y configuración y despliegue de aplicaciones web y Java en servidores Apache Tomcat.',
  'Trabajo habitualmente con Visual Studio Code y Eclipse tanto en Windows como en Ubuntu Linux, construyendo soluciones propias con Spring Boot (Java 21), React (Vite) y MySQL con especial atención a la seguridad, los perfiles por entorno y las pruebas automatizadas.',
];

export const projectsData = [
  {
    id: 'workforcehub',
    title: 'WorkforceHub',
    subtitle: 'Sistema de Control Horario y Gestión de Personal',
    status: 'Repositorio privado · Con Releases',
    description:
      'Aplicación web full-stack para optimizar el control horario, el registro de fichajes, la planificación de turnos, la tramitación de permisos y la administración de personal en entornos empresariales.',
    highlights: [
      'Arquitectura desacoplada cliente-servidor (workforcehub-backend + workforcehub-frontend).',
      'Seguridad y control de acceso por roles (Administrador, Gerente, Empleado) con Spring Security y JWT.',
      'Batería de pruebas automatizadas: 346 tests en backend (JUnit / Mockito) y 167 tests en frontend (Vitest).',
      'Carga inicial de datos de prueba (DataLoader) y notificaciones SMTP configurables por variables de entorno.',
    ],
    stack: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'React + Vite',
      'MySQL',
      'JUnit',
      'Mockito',
      'Vitest',
    ],
    screenshots: [
      '/screenshots/workforcehub-dashboard.png',
      '/screenshots/workforcehub-empleado-fichajes.png',
      '/screenshots/workforcehub-manager-turnos.png',
      '/screenshots/workforcehub-admin.png',
    ],
    screenshotHint:
      'Espacio preparado para capturas (ej. /screenshots/workforcehub-dashboard.png)',
    availabilityNote:
      'Código privado por propiedad intelectual. Disponible demostración funcional y revisión técnica en entrevista.',
  },
  {
    id: 'masamadre-togo',
    title: 'Masa Madre Murcia ToGo',
    subtitle: 'Gestión de Excedentes, Reservas y Fidelización en Obradores',
    status: 'Repositorio privado · Con Releases',
    description:
      'Sistema integral de gestión desarrollado tomando como caso de estudio los obradores de Masa Madre Murcia para optimizar el control diario de excedentes, la gestión de reservas y la fidelización de clientes.',
    highlights: [
      'Digitalización del flujo de excedentes y reservas para reducir mermas y agilizar pedidos.',
      'Backend REST en Spring Boot con perfiles diferenciados para desarrollo local (dev) y producción (prod).',
      'Persistencia relacional en MySQL con scripts SQL estructurados para despliegue e inicialización rápida.',
      'Pruebas automatizadas en backend (JUnit y Mockito) y frontend (Vitest), cubriendo las necesidades del sistema con mayor volumen de tests que WorkforceHub.',
      'Interfaz modular en React + Vite orientada a operativa diaria clara y directa.',
    ],
    stack: [
      'Java 21',
      'Spring Boot',
      'Maven',
      'React + Vite',
      'MySQL',
      'API REST',
      'JUnit',
      'Mockito',
      'Vitest',
    ],
    screenshots: [
      '/screenshots/masamadre-packs-disponibles.png',
      '/screenshots/masamadre-cliente-reservas.png',
      '/screenshots/masamadre-empleado-reservas.png',
      '/screenshots/masamadre-admin-panel.png',
    ],
    screenshotHint:
      'Espacio preparado para capturas (ej. /screenshots/masamadre-panel.png)',
    availabilityNote:
      'Código privado por propiedad intelectual. Disponible demostración funcional y revisión técnica en entrevista.',
  },
];

export const skillsData = [
  {
    category: 'Backend & Testing',
    items: [
      'Java 21',
      'Spring Boot',
      'Spring Security (JWT)',
      'Spring Data JPA',
      'APIs REST',
      'Maven',
      'JUnit & Mockito',
      'Vitest',
    ],
  },
  {
    category: 'Frontend & Web',
    items: [
      'React.js',
      'Vite',
      'JavaScript (ES6+)',
      'HTML5 & CSS3',
      'Vitest',
      'Desarrollo desde cero',
      'Gestores de Contenido (CMS)',
    ],
  },
  {
    category: 'Bases de Datos',
    items: [
      'MySQL',
      'MariaDB',
      'Diseño Relacional & SQL',
      'Administración en Linux',
      'phpMyAdmin / XAMPP / LAMP',
    ],
  },
  {
    category: 'Sistemas & Herramientas',
    items: [
      'Apache Tomcat',
      'Ubuntu Server (Linux)',
      'Windows & Ubuntu Desktop',
      'Visual Studio Code',
      'Eclipse',
      'Git & GitHub (Releases)',
      'Despliegue Cloud (Vercel, Render, Railway)',
    ],
  },
];

export const educationData = [
  {
    title: 'CFGS en Desarrollo de Aplicaciones Multiplataforma (DAM)',
    detail: 'Título Oficial de Formación Profesional de Grado Superior',
  },
  {
    title: 'FP2 en Administración de Empresas',
    detail: 'Especialidad en Informática de Gestión',
  },
  {
    title: 'Certificado de Profesionalidad (Nivel 3) — Desarrollo de Aplicaciones con Tecnología Web',
    detail: 'Acreditación oficial en desarrollo frontend, backend y despliegue web',
  },
  {
    title: 'Certificado de Profesionalidad (Nivel 3) — Programación de Sistemas Informáticos',
    detail: 'Acreditación oficial en arquitectura, sistemas y programación',
  },
  {
    title: 'Certificado de Profesionalidad (Nivel 3) — Programación en Lenguajes Estructurados',
    detail: 'Aplicaciones de gestión y bases de datos relacionales',
  },
];