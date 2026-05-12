import { useState } from 'react'
import './ProjectForm.css'

function ProjectForm({ onAddProject }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    technologies: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.title.trim() || !formData.description.trim() || !formData.technologies.trim()) {
      alert('Please fill in all fields')
      return
    }

    const newProject = {
      title: formData.title,
      description: formData.description,
      technologies: formData.technologies.split(',').map(tech => tech.trim()),
      image: `Project ${Math.floor(Math.random() * 1000)}`
    }

    onAddProject(newProject)
    setFormData({ title: '', description: '', technologies: '' })
    setSubmitted(true)
    
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="project-form">
      <h2>Add New Project</h2>
      
      {submitted && (
        <div className="success-message">
          Project added successfully!
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Project Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter project title"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter project description"
            rows="4"
          />
        </div>

        <div className="form-group">
          <label htmlFor="technologies">Technologies (comma-separated)</label>
          <input
            type="text"
            id="technologies"
            name="technologies"
            value={formData.technologies}
            onChange={handleChange}
            placeholder="e.g., React, Node.js, MongoDB"
          />
        </div>

        <button type="submit" className="submit-btn">
          Add Project
        </button>
      </form>
    </div>
  )
}

export default ProjectForm
