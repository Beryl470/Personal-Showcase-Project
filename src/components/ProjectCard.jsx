import React from 'react';

const ProjectCard = ({ project, onDeleteProject }) => {
  return (
    <div className="project-item">
      <button 
        className="delete-btn" 
        onClick={() => onDeleteProject(project.id)}
        aria-label={`Delete ${project.title}`}
      >
        X
      </button>
      <div className="project-details">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </div>
  );
};

export default ProjectCard;