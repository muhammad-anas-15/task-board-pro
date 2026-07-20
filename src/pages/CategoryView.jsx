import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';


export default function CategoryView() 
{
  const { categoryName } = useParams();
  const [tasks, setTasks] = useState([]);

  useEffect(() => 
  {
    const saved = JSON.parse(localStorage.getItem('tasks') || '[]');

    const filtered = saved.filter(t => 
      t.category.toLowerCase() === categoryName.toLowerCase()
    );

    setTasks(filtered);
  }, [categoryName]);

  const moveTask = (id, newStatus) => {
    const allTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const updatedTasks = allTasks.map(t => t.id === id ? { ...t, status: newStatus } : t);
    
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
    // Refresh the screen instantly
    setTasks(updatedTasks.filter(t => t.category.toLowerCase() === categoryName.toLowerCase()));
  };

  const deleteTask = (id) => {
    if (window.confirm('Delete this task?')) {
      const allTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
      const updatedTasks = allTasks.filter(t => t.id !== id);
      
      localStorage.setItem('tasks', JSON.stringify(updatedTasks));
      // Refresh the screen instantly
      setTasks(updatedTasks.filter(t => t.category.toLowerCase() === categoryName.toLowerCase()));
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Category: {categoryName}</h1>
      {tasks.map(task => (
        <div key={task.id} style={{ padding: '1rem', border: '1px solid #ccc', margin: '0.5rem 0' }}>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
        </div>
      ))}
    </div>
  );
}