import ProjectRepository from '@/repositories/ProjectRepository'
import ProjectDatasourceJson from '@/datasources/ProjectDatasourceJson'
import type Project from '@/entities/Project'
import type { ProjectGroup } from '@/contracts/datasources/ProjectContract'

export default class ProjectImplementer {
    private repository: ProjectRepository

    constructor(public lang: string = 'es') {
        this.repository = new ProjectRepository(new ProjectDatasourceJson())
    }

    async getAllProjects(): Promise<Project[]> {
        return this.repository.findAll(this.lang)
    }

    async getHomeProjects(): Promise<Project[]> {
        const projects = await this.getAllProjects()
        return projects.filter((project) => project.showOnHome)
    }

    async getProjectsByGroup(group: ProjectGroup): Promise<Project[]> {
        const projects = await this.getAllProjects()
        return projects.filter((project) => project.group === group)
    }
}
