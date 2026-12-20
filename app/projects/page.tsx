import type { Metadata } from 'next'
import ProjectsView from './ProjectsView'

export const metadata: Metadata = {
  title: 'Projects · Ben Probert',
  description: 'AI agents, full-stack apps and games by Ben Probert, with demo videos, code and live sites.',
}

export default function ProjectsPage() {
  return <ProjectsView />
}
