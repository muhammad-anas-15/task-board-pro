import { useReducer, useEffect, useState, useMemo, useCallback } from 'react';
import { mockTasks } from '../data/mockTasks';
import TaskCard from '../components/TaskCard';
import { withLoading } from '../components/withLoading';
import { useTasks } from '../context/TaskContext';


function Board() 
{
  const { tasks, dispatch } = useTasks();

  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterPriority, setFilterPriority] = useState('');

  const addTask = useCallback((e) => 
  {
    e.preventDefault();
    const form = e.target;
    const newTask = 
    {
      id: Date.now(),
      title: form.title.value.trim(),
      description: form.description.value.trim(),
      category: form.category.value,
      status: 'todo',
      priority: form.priority.value,
      createdAt: new Date().toISOString()
    };

    if (!newTask.title || !newTask.description || !newTask.category) {
      alert("Please fill all fields");
      return;
    }

    dispatch({ type: 'ADD_TASK', payload: newTask });
    form.reset();
  }, []);

  // We keep moveTask ONLY for the drag-and-drop feature on the columns
  const moveTask = useCallback((id, status) => 
  {
    dispatch({ type: 'MOVE_TASK', payload: { id, status } });
  }, []);



  const filteredTasks = useMemo(() => 
  {
    return tasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = !filterCategory || task.category === filterCategory;
      const matchesPriority = !filterPriority || task.priority === filterPriority;
      return matchesSearch && matchesCategory && matchesPriority;
    });
  }, [tasks, search, filterCategory, filterPriority]);

  const columns = [
    { status: 'todo', title: 'To Do' },
    { status: 'in-progress', title: 'In Progress' },
    { status: 'done', title: 'Done' }
  ];

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Task Board</h1>

      <form onSubmit={addTask} style={{ marginBottom: '2rem', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <input name="title" placeholder="Task Title" required style={{ flex: 1 }} />
        <input name="description" placeholder="Description" required style={{ flex: 1 }} />
        <select name="category" required defaultValue="" style={{ flex: 1 }}>
          <option value="" disabled>Select Category</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Learning">Learning</option>
        </select>
        <select name="priority" required defaultValue="">
          <option value="" disabled>Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit">Add Task</button>
      </form>

      <div style={{ marginBottom: '1rem', display: 'flex', gap: '10px' }}>
        <input type="text" placeholder="Search tasks..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Learning">Learning</option>
        </select>
        <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        {columns.map(col => (
          <div key={col.status}
            
            onDragOver={(e) => e.preventDefault()}

            onDrop={(e) => {
              e.preventDefault();

              const draggedTaskId = Number(e.dataTransfer.getData('text/plain'));

              // Only move if we successfully got an ID
              if (draggedTaskId) 
              {
                moveTask(draggedTaskId, col.status);
              }
            }}
            style={{ flex: 1, border: '1px solid #ddd', padding: '1rem', minHeight: '400px' }}>
            <h2>{col.title}</h2>
            {filteredTasks
              .filter(task => task.status === col.status)
              .map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                />
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default withLoading(Board);