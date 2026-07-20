import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function TaskDetail() 
{
  const { taskId } = useParams();
  const navigate = useNavigate();

  const [editedTask, setEditedTask] = useState(null);

  // Load from localStorage on mount
  useEffect(() => 
    {
    const savedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const foundTask = savedTasks.find(t => t.id === Number(taskId));
    
    if (foundTask) {
      setEditedTask(foundTask);
    }
  }, [taskId]);

  const handleSave = () => 
  {
    // Read current tasks, update the array, and save back to localStorage directly
    const allTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const updatedTasks = allTasks.map(t => t.id === Number(taskId) ? editedTask : t);
    
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
    navigate('/board');
  };

  if (!editedTask) return <div style={{ padding: '2rem' }}>Task not found</div>;

  return (
    <div style={{ padding: '2rem', maxWidth: '600px' }}>
      <h1>Edit Task</h1>
      
      <label style={{ display: 'block', marginTop: '1rem' }}><strong>Title</strong></label>
      <input
        value={editedTask.title || ''}
        onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
        style={{ width: '100%', margin: '0.5rem 0', padding: '0.5rem' }}
      />

      <label style={{ display: 'block', marginTop: '1rem' }}><strong>Description</strong></label>
      <textarea
        value={editedTask.description || ''}
        onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
        style={{ width: '100%', margin: '0.5rem 0', padding: '0.5rem', minHeight: '100px' }}
      />

      <label style={{ display: 'block', marginTop: '1rem' }}><strong>Category</strong></label>
      <select
        value={editedTask.category || ''}
        onChange={(e) => setEditedTask({ ...editedTask, category: e.target.value })}
        style={{ width: '100%', margin: '0.5rem 0', padding: '0.5rem' }}
      >
        <option value="Work">Work</option>
        <option value="Personal">Personal</option>
        <option value="Learning">Learning</option>
      </select>

      <label style={{ display: 'block', marginTop: '1rem' }}><strong>Priority</strong></label>
      <select
        value={editedTask.priority || ''}
        onChange={(e) => setEditedTask({ ...editedTask, priority: e.target.value })}
        style={{ width: '100%', margin: '0.5rem 0', padding: '0.5rem' }}
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <div style={{ display: 'flex', gap: '10px', marginTop: '1.5rem' }}>
        <button onClick={handleSave} style={{ flex: 1, padding: '0.5rem', background: '#333', color: 'white' }}>
          Save Changes
        </button>
        <button onClick={() => navigate('/board')} style={{ flex: 1, padding: '0.5rem' }}>
          Cancel
        </button>
      </div>
    </div>
  );
}