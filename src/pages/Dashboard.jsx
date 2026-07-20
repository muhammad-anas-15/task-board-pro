import { useMemo, useEffect, useState } from 'react';
import { withLoading } from '../components/withLoading';   // Update path if needed

function Dashboard() 
{
  const [tasks, setTasks] = useState([]);

  // Load tasks from localStorage
  useEffect(() => 
  {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  const stats = useMemo(() => 
  {
    const total = tasks.length;
    const done = tasks.filter(t => t.status === 'done').length;

    return {
      total,
      done,
      percentage: total ? Math.round((done / total) * 100) : 0
    };
  }, [tasks]);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>TaskBoard Pro - Dashboard</h1>
      <h2>Total Tasks: {stats.total}</h2>
      <h2>Completed: {stats.done}</h2>
      <h2>Completion: {stats.percentage}%</h2>
    </div>
  );
}

export default withLoading(Dashboard);