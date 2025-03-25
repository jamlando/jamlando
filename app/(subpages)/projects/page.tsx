import ProjectList from '@components/projects'

export const metadata = {
  title: 'Projects',
  description: 'Most of my projects',
  alternates: {
    canonical: 'https://taylorlarson.com/projects',
  },
}

const Projects = async () => {
  return <ProjectList showYears={true} projects={[]} seeMore={false} />
}

export default Projects
