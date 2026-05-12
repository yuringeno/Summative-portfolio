import './ProjectList.css'

function ProjectList({ projects, onDeleteProject, searchTerm }) {
  return (
    <div className="project-list">
      <h2>
        {searchTerm ? `Search Results (${projects.length})` : `All Projects (${projects.length})`}
      </h2>
      
      {projects.length === 0 ? (
        <p className="no-projects">
          {searchTerm 
            ? 'No projects match your search. Try a different keyword.'
            : 'No projects yet. Add your first project to get started!'}
        </p>
      ) : (
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                {project.image}
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p className="description">{project.description}</p>
                <div className="technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
              <div className="project-actions">
                <button 
                  onClick={() => onDeleteProject(project.id)}
                  className="delete-btn"
                  aria-label={`Delete ${project.title}`}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProjectList
