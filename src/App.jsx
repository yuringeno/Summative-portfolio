
import { useState } from 'react'
import './App.css'
import ProjectList from './components/ProjectList'
import ProjectForm from './components/ProjectForm'
import SearchBar from './components/SearchBar'

function App() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: 'E-commerce Platform',
      description: 'Full-stack web application for online retail with payment integration',
      technologies: ['React', 'Node.js', 'MongoDB'],
      image: 'Project 1'
    },
    {
      id: 2,
      title: 'Mobile Fitness App',
      description: 'Cross-platform mobile application for tracking workouts and nutrition',
      technologies: ['React Native', 'Firebase'],
      image: 'Project 2'
    },
    {
      id: 3,
      title: 'Data Analytics Dashboard',
      description: 'Real-time analytics dashboard with interactive visualizations',
      technologies: ['React', 'D3.js', 'Python'],
      image: 'Project 3'
    }
  ])
  
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  const addProject = (newProject) => {
    const projectWithId = {
      ...newProject,
      id: Math.max(...projects.map(p => p.id), 0) + 1
    }
    setProjects([...projects, projectWithId])
  }

  const deleteProject = (id) => {
    setProjects(projects.filter(project => project.id !== id))
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Creative Portfolio</h1>
        <p>Showcase of our latest projects and work</p>
      </header>

      <main className="main-content">
        <div className="search-section">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        </div>

        <div className="content-grid">
          <div className="form-section">
            <ProjectForm onAddProject={addProject} />
          </div>

          <div className="projects-section">
            <ProjectList 
              projects={filteredProjects} 
              onDeleteProject={deleteProject}
              searchTerm={searchTerm}
            />
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>&copy; 2026 Creative Agency. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
