import type { Metadata } from 'next'
import {
  type Project,
  getFeaturedProjects,
  projectHref,
  sections,
} from './projects'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Apps, plugins and themes for Omarchy, plus tools for construction, the lab and healthcare.',
  alternates: {
    canonical: '/projects',
  },
}

function slugify(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="flex flex-col space-y-3">
      {projects.map((project) => (
        <li key={project.name}>
          <a
            href={projectHref(project)}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col"
          >
            <span className="text-neutral-900 dark:text-neutral-100 tracking-tight group-hover:underline decoration-neutral-400 dark:decoration-neutral-600 underline-offset-2">
              {project.name}
            </span>
            <span className="text-neutral-600 dark:text-neutral-400">
              {project.description}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function Page() {
  return (
    <section>
      <h1 className="font-semibold text-2xl mb-4 tracking-tighter">Projects</h1>
      <p className="mb-8 text-neutral-800 dark:text-neutral-200">
        Things I build, mostly because I needed them. Most are native apps for
        Omarchy; the rest are tools for construction, the lab and healthcare.
      </p>

      <nav aria-label="Project categories" className="mb-12 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        {sections.map((section) => (
          <a
            key={section.title}
            href={`#${slugify(section.title)}`}
            className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
          >
            {section.title}
          </a>
        ))}
      </nav>

      <h2 className="font-medium text-xl mb-4 tracking-tight">Featured</h2>
      <div className="mb-12">
        <ProjectList projects={getFeaturedProjects()} />
      </div>

      {sections.map((section) => (
        <div
          key={section.title}
          id={slugify(section.title)}
          className="mb-12 scroll-mt-8"
        >
          <h2 className="font-medium text-xl mb-2 tracking-tight">
            {section.title}
          </h2>
          {section.description && (
            <p className="mb-6 text-neutral-600 dark:text-neutral-400">
              {section.description}
            </p>
          )}
          {section.groups.map((group) =>
            section.groups.length > 1 ? (
              <div key={group.title} className="mb-8">
                <h3 className="mb-3 text-sm font-medium uppercase tracking-wider text-neutral-500">
                  {group.title}
                </h3>
                <ProjectList projects={group.projects} />
              </div>
            ) : (
              <div key={group.title} className={section.description ? '' : 'mt-4'}>
                <ProjectList projects={group.projects} />
              </div>
            )
          )}
        </div>
      ))}
    </section>
  )
}
