import React from 'react';
import ProjectCard from './ProjectCard';

const ProjectList = ({ projects, onDeleteProject }) => {
  if (projects.length === 0) {
    return <p>No projects found. Add one above!</p>;
  }

  return (
    <div className="project-list">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onDeleteProject={onDeleteProject}
        />
      ))}
    </div>
  );
};

export default ProjectList;