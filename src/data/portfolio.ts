import type { ApproachStep, ContactLink, NavItem, PersonInfo, Specialty } from '@/types'

export const NAV_ITEMS: NavItem[] = [
  { label: 'Sobre mí', href: '#perfil' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Enfoque', href: '#enfoque' },
  { label: 'Contacto', href: '#contacto' },
]

export const PERSON: PersonInfo = {
  name: 'Cristian Ricardo Sedano Quiñones',
  shortName: 'Cristian Sedano',
  role: 'Ingeniero de Sistemas y Computación',
  tagline:
    'Diseño y desarrollo soluciones de software empresarial que transforman procesos complejos en sistemas eficientes, escalables y fáciles de mantener.',
  about: [
    'Durante mi trayectoria he participado en el desarrollo de soluciones utilizadas en procesos académicos, administrativos, documentarios y de gestión institucional.',
    'Mi trabajo abarca desde el análisis del problema hasta la implementación y evolución de las aplicaciones, con el objetivo de que cada sistema sea eficiente, escalable y fácil de mantener a lo largo del tiempo.',
  ],
  location: 'Huancayo, Perú',
  experience: 'Más de 7 años',
  specialty: 'Software Development',
  photo: `${import.meta.env.BASE_URL}zQfSS5L8fKfkqDah9aqe5VmTmes.avif`,
}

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
