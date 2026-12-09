import type Technology from './Technology'
import type { ProjectGroup } from '@/contracts/datasources/ProjectContract'

export interface ProjectHighlight {
    value: string
    label: string
}

export interface ProjectDetails {
    tagline: string
    context: string
    period: string
    status: string
    overview: string[]
    features: string[]
    build: string[]
    highlights: ProjectHighlight[]
    captions: string[]
}

export default class Project {
    public id: string = ''
    public slug: string = ''
    public group: ProjectGroup = 'client'
    public showOnHome: boolean = true
    public name: string = ''
    public description: string = ''
    public url: string = ''
    public images: string[] = []
    public technologies: Technology[] = []
    public details: ProjectDetails = {
        tagline: '',
        context: '',
        period: '',
        status: '',
        overview: [],
        features: [],
        build: [],
        highlights: [],
        captions: [],
    }

    constructor(data: Partial<Project>) {
        Object.assign(this, data)
    }
}
