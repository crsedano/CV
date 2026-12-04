export interface NavItem {
  label: string
  href: string
}

export interface Specialty {
  id: string
  number: string
  title: string
  description: string
  icon: string
}

export interface ApproachStep {
  number: string
  title: string
  description: string
}

export interface ExperienceStat {
  value: string
  label: string
}

export interface ContactLink {
  platform: string
  label: string
  href: string
  icon: string
}

export interface PersonInfo {
  name: string
  shortName: string
  role: string
  tagline: string
  about: string[]
  location: string
  experience: string
  specialty: string
  photo: string
}
