import { createFileRoute, notFound } from '@tanstack/react-router'
import { findProject } from '../../data/projects'
import { site } from '../../data/site'
import { ProjectPage } from '../../components/ProjectPage'

export const Route = createFileRoute('/projects/$projectId')({
  loader: ({ params }) => {
    const project = findProject(params.projectId)
    if (!project) throw notFound()
    return project
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.name}, ${loaderData.location} | ${site.name}` },
            { name: 'description', content: loaderData.summary },
            { property: 'og:title', content: `${loaderData.name} | ${site.name}` },
            { property: 'og:description', content: loaderData.summary },
            { property: 'og:image', content: `/.netlify/images?url=${loaderData.image}&w=1200&fm=jpg` },
          ],
        }
      : {},
  component: ProjectRoute,
})

function ProjectRoute() {
  const project = Route.useLoaderData()
  return <ProjectPage key={project.slug} project={project} />
}
