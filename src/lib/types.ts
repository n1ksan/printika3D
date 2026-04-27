export interface NavLink {
  label: string
  href: string
}

export interface Service {
  id: string
  icon: string
  title: string
  description: string
}

export interface PortfolioItem {
  id: number
  title: string
  category: string
  imageSrc: string
  imageAlt: string
}

export interface Material {
  name: string
  color: string
  tagline: string
  description: string
}

export interface HowItWorksStep {
  step: number
  title: string
  description: string
}

export interface ContactFormData {
  name: string
  contact: string
  message: string
  file?: FileList | null
}

export type FormStatus = 'idle' | 'submitting' | 'success' | 'error'
