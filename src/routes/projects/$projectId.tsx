import { createFileRoute, notFound } from '@tanstack/react-router'
import { findProject } from '../../data/projects'
import { ProjectPage } from '../../components/ProjectPage'
import {
  absUrl,
  breadcrumbSchema,
  jsonLd,
  ogImage,
  projectDescription,
  projectTitle,
} from '../../lib/seo'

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
            { title: projectTitle(loaderData) },
            { name: 'description', content: projectDescription(loaderData) },
            { property: 'og:title', content: projectTitle(loaderData) },
            { property: 'og:description', content: projectDescription(loaderData) },
            { property: 'og:type', content: 'article' },
            { property: 'og:url', content: absUrl(`/projects/${loaderData.slug}`) },
            { property: 'og:image', content: ogImage(loaderData.image) },
          ],
          links: [{ rel: 'canonical', href: absUrl(`/projects/${loaderData.slug}`) }],
          scripts: [jsonLd(breadcrumbSchema(loaderData))],
        }
      : {},
  component: ProjectRoute,
})

function ProjectRoute() {
  const project = Route.useLoaderData()
  return <ProjectPage key={project.slug} project={project} />
}
