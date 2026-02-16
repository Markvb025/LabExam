import { NavLink } from 'react-router-dom'

function HeaderComponent() {
  return (
    <header className="header">
      <div className="header-content">
        <h1>Student Info App</h1>
        <nav className="nav-links">
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            Home
          </NavLink>
          <NavLink 
            to="/students" 
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            Students
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default HeaderComponent
