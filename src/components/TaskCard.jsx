import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';

const TaskCard = memo(function TaskCard({ task }) {
  const navigate = useNavigate();

  // Grab the dispatch from Context
  const { dispatch } = useTasks();
  
  const statusOptions = [
    { value: 'todo', label: 'To Do' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'done', label: 'Done' }
  ];

  return (
    <div draggable // 1. Tells the browser this element can be picked up
      onDragStart={(e) => {
        // 2. Attaches the task.id to the drag event payload
        e.dataTransfer.setData('text/plain', task.id.toString());
      }}
      onClick={() => navigate(`/tasks/${task.id}`)}
      style={{
        border: '1px solid #ccc', 
        padding: '1rem', 
        marginBottom: '1rem',
        borderRadius: '8px',
        background: '#f9f9f9',
        cursor: 'pointer' 
      }}
    >
      <h4>{task.title}</h4>
      <p><strong>Category:</strong> {task.category}</p>
      <p><strong>Priority:</strong> {task.priority}</p>

      <select 
        value={task.status} 
        onClick={(e) => e.stopPropagation()} 
        onChange={(e) => {
          e.stopPropagation(); 

          // dispatch the move action 
          dispatch({ 
            type: 'MOVE_TASK', 
            payload: { id: task.id, status: e.target.value } 
          });
        }} 
        style={{ marginRight: '0.5rem' }}
      >
        {statusOptions.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>

      <button 
        onClick={(e) => {
          e.stopPropagation(); 
          if (window.confirm('Delete this task?')) 
          {
            dispatch({ type: 'DELETE_TASK', payload: task.id });
          }
        }} 
        style={{ color: 'red' }}
      > 
        Delete 
      </button>
    </div>
  );
});

export default TaskCard;