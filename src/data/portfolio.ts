import type { ApproachStep, ContactLink, NavItem, PersonInfo, Specialty, WorkExperience, TechGroup } from '@/types'

export const NAV_ITEMS: NavItem[] = [
  { label: 'Sobre mí', href: '#perfil' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Stack', href: '#stack' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Contacto', href: '#contacto' },
]

export const PERSON: PersonInfo = {
  name: 'Cristian Ricardo Sedano Quiñones',
  shortName: 'Cristian Sedano',
  role: 'Ingeniero de Sistemas y Computación',
  tagline:
    'Diseño y desarrollo soluciones de software empresarial con .NET, React y SQL Server — transformando procesos complejos en sistemas eficientes, escalables y mantenibles.',
  about: [
    'Ingeniero de Sistemas especializado en el desarrollo de aplicaciones web empresariales, con más de 8 años construyendo soluciones que digitalizan y optimizan procesos institucionales.',
    'Mi trabajo abarca el ciclo completo: análisis del problema, diseño de arquitectura, implementación Full Stack y evolución continua. Trabajo principalmente con C# / .NET en el backend, React / TypeScript en el frontend y SQL Server como motor de datos.',
    'Me interesa que el software pueda crecer junto con la organización — aplicando Clean Architecture, buenas prácticas y una visión orientada a la mantenibilidad a largo plazo.',
  ],
  location: 'Huancayo, Perú',
  experience: 'Más de 8 años',
  specialty: 'Software Development',
  education: 'Bachillerato, Ing. de Sistemas · UPLA 2013–2018',
  photo: `${import.meta.env.BASE_URL}zQfSS5L8fKfkqDah9aqe5VmTmes.avif`,
}

export const EXPERIENCES: WorkExperience[] = [
  {
    id: 'upla-programmer',
    company: 'Universidad Peruana Los Andes',
    role: 'Software Programmer',
    startDate: 'mar. 2022',
    endDate: null,
    location: 'Huancayo, Junín, Perú',
    description:
      'Análisis, diseño, desarrollo, implementación y evolución de soluciones de software orientadas a la digitalización de procesos institucionales.',
    highlights: [
      'Aplicaciones web empresariales con C# / .NET y React / TypeScript',
      'APIs REST para integración entre aplicaciones y servicios institucionales',
      'Arquitecturas orientadas a mantenibilidad, escalabilidad y separación de responsabilidades',
      'Soluciones sobre SQL Server con Entity Framework, Dapper y T-SQL',
      'Despliegue y mantenimiento en IIS, Nginx, Docker y Linux',
    ],
    projects: [
      'Trámite documentario',
      'Gestión académica',
      'Grados y títulos',
      'Verificación de diplomas',
      'Procesos electorales',
      'Educación continua',
      'Gestión administrativa',
    ],
  },
  {
    id: 'grupo-grande-ti',
    company: 'Inmobiliaria Grupo Grande SAC',
    role: 'Asistente de TI',
    startDate: 'ago. 2020',
    endDate: 'oct. 2021',
    location: 'Perú',
    description: 'Desarrollo de software y análisis de datos en entornos inmobiliarios.',
    highlights: [
      'Desarrollo front-end con React.js, Redux y Tailwind CSS',
      'Desarrollo back-end con .NET Core, PHP y Java',
      'Gestión de bases de datos MySQL y SQL Server',
    ],
  },
  {
    id: 'grupo-grande-analista',
    company: 'Grupo Grande S.A.C',
    role: 'Analista de Sistemas',
    startDate: 'sep. 2019',
    endDate: 'jul. 2020',
    location: 'Huancayo, Perú',
    description:
      'Análisis, desarrollo y mantenimiento de sistemas para optimizar procesos operativos en el sector inmobiliario.',
    highlights: [
      'Plataformas web con PHP y Prestashop',
      'Consultas SQL en MySQL para análisis de datos y reportes estratégicos',
    ],
  },
  {
    id: 'upla-asistente',
    company: 'Universidad Peruana Los Andes',
    role: 'Asistente de Sistemas',
    startDate: 'sep. 2018',
    endDate: 'jul. 2019',
    location: 'Huancayo, Perú',
    description: '',
    highlights: ['Desarrollo de software de gestión de incidencias con C# y SQL Server'],
  },
  {
    id: 'gk-kio',
    company: 'Grupo GK KIO',
    role: 'Asistente de Sistemas',
    startDate: 'ago. 2017',
    endDate: 'ago. 2017',
    location: 'Lima, Perú',
    description: '',
    highlights: ['Implementación de Access Point en áreas especificadas'],
  },
]

export const TECH_STACK: TechGroup[] = [
  {
    category: 'Backend',
    items: ['C#', '.NET', 'ASP.NET Core', 'Entity Framework', 'Dapper', 'Laravel'],
  },
  {
    category: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'MUI', 'DevExpress', 'Tailwind CSS'],
  },
  {
    category: 'Datos',
    items: ['SQL Server', 'T-SQL', 'Stored Procedures', 'MySQL'],
  },
  {
    category: 'Infraestructura',
    items: ['Docker', 'IIS', 'Nginx', 'Linux'],
  },
  {
    category: 'Arquitectura',
    items: ['REST APIs', 'Clean Architecture', 'MediatR'],
  },
]

export const SPECIALTIES: Specialty[] = [
  {
    id: 'academicos',
    number: '01',
    title: 'Procesos académicos',
    description:
      'Sistemas de gestión de matrículas, calificaciones, horarios y reportes académicos. Automatización de flujos que conectan docentes, estudiantes y administración.',
    icon: 'GraduationCap',
  },
  {
    id: 'administrativos',
    number: '02',
    title: 'Gestión administrativa',
    description:
      'Automatización de procesos internos, flujos de aprobación, control de recursos y generación de reportes operativos para optimizar la toma de decisiones.',
    icon: 'Building2',
  },
  {
    id: 'documental',
    number: '03',
    title: 'Gestión documental',
    description:
      'Organización, almacenamiento, trazabilidad y control de versiones de documentos institucionales con auditoría completa de accesos y modificaciones.',
    icon: 'FileText',
  },
  {
    id: 'institucional',
    number: '04',
    title: 'Gestión institucional',
    description:
      'Plataformas de gobernanza con indicadores de gestión, reportes ejecutivos y herramientas de control estratégico para instituciones educativas y públicas.',
    icon: 'Landmark',
  },
]

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: '01',
    title: 'Análisis del problema',
    description:
      'Levantamiento de requisitos, mapeo de procesos actuales e identificación de puntos críticos para definir el alcance real de la solución.',
  },
  {
    number: '02',
    title: 'Diseño de la solución',
    description:
      'Arquitectura de software, modelado de datos y prototipado de interfaces. Cada decisión técnica está justificada por los requisitos del negocio.',
  },
  {
    number: '03',
    title: 'Implementación',
    description:
      'Desarrollo iterativo con pruebas continuas, integración con sistemas existentes y despliegue controlado con validación de los usuarios finales.',
  },
  {
    number: '04',
    title: 'Evolución continua',
    description:
      'Mantenimiento, mejoras incrementales y soporte post-implementación. Los sistemas crecen junto con las necesidades de la institución.',
  },
]

export const CONTACT_LINKS: ContactLink[] = [
  {
    platform: 'Teléfono',
    label: '+51 968 328 984',
    href: 'tel:+51968328984',
    icon: 'Phone',
  },
  {
    platform: 'Email',
    label: 'crsedano@gmail.com',
    href: 'mailto:crsedano@gmail.com',
    icon: 'Mail',
  },
  {
    platform: 'LinkedIn',
    label: 'Cristian Sedano',
    href: 'https://www.linkedin.com/in/crsedano/',
    icon: 'Linkedin',
  },
  {
    platform: 'GitHub',
    label: 'Cristian Sedano',
    href: 'https://github.com/crsedano',
    icon: 'Github',
  },
]
