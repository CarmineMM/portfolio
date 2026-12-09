import type languages from '@/interfaces/Languages'
import type { TechnologyRecord } from './ExperienceContract'

/**
 * Who the project was built for: a product of my own or work for an employer/client.
 * It decides the tab of the projects page where the project is shown.
 */
export type ProjectGroup = 'own' | 'client'

export interface ProjectHighlightRecord {
    value: string
    label: languages
}

/**
 * The long version of a project, shown as a case study on the projects page.
 * Texts may contain inline HTML (<b>, <a>), like the short description.
 */
export interface ProjectDetailsRecord {
    tagline: languages
    context: languages
    period?: string
    status?: languages
    overview: languages[]
    features: languages[]
    build: languages[]
    highlights: ProjectHighlightRecord[]
    /** One caption per image, in the same order; also used as the alt text. */
    captions?: languages[]
}

export interface ProjectRecord {
    id: string
    slug: string
    group: ProjectGroup
    /** Shown in the projects section of the home page (default true). */
    showOnHome?: boolean
    name: languages
    description: languages
    url: string
    images: string[]
    technologies: TechnologyRecord[]
    details: ProjectDetailsRecord
}

abstract class ProjectContract {
    abstract findAll(): Promise<ProjectRecord[]>
}

export default ProjectContract
