import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-projectsbg px-[6%] py-20">
      <h2 id="projects-title" className="mb-10 font-heading text-3xl text-white">
        Featured Projects -{' '}
        <span className="text-gray-400">A showcase of my recent work and creative solutions</span>
      </h2>

      <div className="grid grid-cols-3 gap-8 max-lg:grid-cols-1">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  )
}
