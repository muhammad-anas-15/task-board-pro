import { createContext, useContext, useReducer, useEffect } from 'react';
import { mockTasks } from '../data/mockTasks';

// 1. Create the empty context
const TaskContext = createContext();

const taskReducer = (state, action) => 
{
  switch (action.type) 
  {
    case 'LOAD_TASKS': return action.payload;
    case 'ADD_TASK': return [...state, action.payload];
    case 'UPDATE_TASK': return state.map(task => task.id === action.payload.id ? action.payload : task);
    case 'DELETE_TASK': return state.filter(task => task.id !== action.payload);
    case 'MOVE_TASK': return state.map(task => task.id === action.payload.id ? { ...task, status: action.payload.status } : task);
    default: return state;
  }
};

// We wrap our components inside this so they get the data.
export function TaskProvider({ children }) 
{
  
  // useReducer and localStorage logic here!
  const [tasks, dispatch] = useReducer(taskReducer, [], () => 
  {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : mockTasks;
  });

  useEffect(() => 
  {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // The "value" is what we are broadcasting to the rest of the app.
  return (
    <TaskContext.Provider value={{ tasks, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}

// Any component that wants data just calls useTasks()
export function useTasks() 
{
  return useContext(TaskContext);
}