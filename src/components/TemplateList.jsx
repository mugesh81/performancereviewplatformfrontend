import React, { useState } from 'react';
import { addTemplate } from '../services/api';

function TemplateList({ templates, setTemplates }) {
  const [newTemplate, setNewTemplate] = useState({ title: '', description: '' });
  const [error, setError] = useState('');

  const handleAddTemplate = async (e) => {
    e.preventDefault();
    
    if (!newTemplate.title.trim()) {
      setError('Template title is required');
      return;
    }
    
    try {
      const res = await addTemplate(newTemplate);
      setTemplates([...templates, res.data]);
      setNewTemplate({ title: '', description: '' });
      setError('');
    } catch (error) {
      console.error('Error adding template:', error);
      setError('Failed to add template');
    }
  };

  return (
    <div className="template-list">
      <h3>Review Templates</h3>
      
      <form onSubmit={handleAddTemplate} className="add-form">
        <input
          type="text"
          value={newTemplate.title}
          onChange={(e) => setNewTemplate({...newTemplate, title: e.target.value})}
          placeholder="Template title"
        />
        <textarea
          value={newTemplate.description}
          onChange={(e) => setNewTemplate({...newTemplate, description: e.target.value})}
          placeholder="Template description"
        />
        <button type="submit">Add Template</button>
      </form>
      
      {error && <p className="error">{error}</p>}
      
      <ul className="list">
        {templates.map(template => (
          <li key={template.id}>
            <strong>{template.title}</strong>
            <p>{template.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TemplateList;