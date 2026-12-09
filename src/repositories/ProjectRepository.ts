import type ProjectContract from '@/contracts/datasources/ProjectContract'
import type { ProjectRecord } from '@/contracts/datasources/ProjectContract'
import type languages from '@/interfaces/Languages'
import Project from '@/entities/Project'
import Technology from '@/entities/Technology'
import _ from 'lodash'

export default class ProjectRepository {
    constructor(private datasource: ProjectContract) {}

    async findAll(lang: string = 'es'): Promise<Project[]> {
        const projects = await this.datasource.findAll()
        const translate = (text?: languages): string => (text ? _.get(text, lang, text.es) : '')

        return projects.map((project: ProjectRecord) => {
            const details = project.details

            return new Project({
                ...project,
                showOnHome: project.showOnHome ?? true,
                name: translate(project.name),
                description: translate(project.description),
                technologies: project.technologies.map((technology) => new Technology(technology)),
                details: {
                    tagline: translate(details.tagline),
                    context: translate(details.context),
                    period: details.period ?? '',
                    status: translate(details.status),
                    overview: details.overview.map(translate),
                    features: details.features.map(translate),
                    build: details.build.map(translate),
                    highlights: details.highlights.map((highlight) => ({
                        value: highlight.value,
                        label: translate(highlight.label),
                    })),
                    captions: (details.captions ?? []).map(translate),
                },
            })
        })
    }
}
