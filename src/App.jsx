
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import AddProjectForm from './components/ProjectForm';
import SearchBar from './components/SearchBar';
import ProjectList from './components/ProjectList';
import './App.css';

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: 'Project 1', description: 'Description of the project' },
    { id: 2, title: 'Project 2', description: 'Description of the project' },
    { id: 3, title: 'Project 3', description: 'Description of the project' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const handleAddProject = (newProject) => {
    const projectToAdd = {
      ...newProject,
      id: Date.now(), 
    };
    setProjects((prevProjects) => [...prevProjects, projectToAdd]);
  };

  const handleDeleteProject = (idToDelete) => {
    setProjects((prevProjects) =>
      prevProjects.filter((project) => project.id !== idToDelete)
    );
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term);
  };

  const filteredProjects = useMemo(() => {
    return projects.filter((project) =>
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [projects, searchTerm]);

  return (
    <div className="App">
      <Header />
      <main className="container">
        <AddProjectForm onAddProject={handleAddProject} />
        
        <section className="project-section">
          <h2>Search Projects</h2>
          <SearchBar 
            searchTerm={searchTerm} 
            onSearchChange={handleSearchChange} 
          />
          <ProjectList 
            projects={filteredProjects} 
            onDeleteProject={handleDeleteProject} 
          />
        </section>
      </main>
    </div>
  );
}

export default App;