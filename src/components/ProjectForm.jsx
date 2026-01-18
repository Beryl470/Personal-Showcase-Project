import React, { useState } from 'react';

const AddProjectForm = ({ onAddProject }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Project title is required!');
      return;
    }
    onAddProject({ title, description });
    setTitle('');
    setDescription('');
  };

  return (
    <section className="add-project-form">
      <h2>Add Project</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter project title"
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            rows="4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter project description"
          ></textarea>
        </div>
        <button type="submit" className="btn btn-primary">Add</button>
      </form>
    </section>
  );
};

export default AddProjectForm;