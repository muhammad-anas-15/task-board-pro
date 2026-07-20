import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Board from './pages/Board';
import TaskDetail from './pages/TaskDetail';
import CategoryView from './pages/CategoryView';
import About from './pages/About';
import NotFound from './pages/NotFound';
import { TaskProvider } from './context/TaskContext';

function App() 
{
  return (
    <TaskProvider>
      <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/board" element={<Board />} />
        <Route path="/tasks/:taskId" element={<TaskDetail />} />
        <Route path="/category/:categoryName" element={<CategoryView />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
    </TaskProvider>
  );
}

export default App;