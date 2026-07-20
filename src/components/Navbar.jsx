import { NavLink } from 'react-router-dom';

export default function Navbar() 
{
  return (
    <nav style={{ padding: '1rem', background: '#333', color: 'white' }}>
      <NavLink to="/" style={{ marginRight: '1rem', color: 'white' }}>Dashboard</NavLink>
      <NavLink to="/board" style={{ marginRight: '1rem', color: 'white' }}>Board</NavLink>
      <NavLink to="/about" style={{ color: 'white' }}>About</NavLink>
    </nav>
  );
}