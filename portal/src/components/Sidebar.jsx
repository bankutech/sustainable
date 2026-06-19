import { NavLink } from 'react-router-dom';
import { units } from '../unitsData';
import './Sidebar.css';

export default function Sidebar() {
  return (
    <aside className="sidebar glass">
      <div className="sidebar-header">
        <div className="logo-icon">🌿</div>
        <div className="logo-text">
          <h2>SustainEdu</h2>
          <span className="course-code">21CEO404T</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <span className="nav-label">OVERVIEW</span>
        <NavLink 
          to="/" 
          end
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <span className="nav-icon">📊</span>
          Dashboard
        </NavLink>

        <NavLink 
          to="/syllabus" 
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <span className="nav-icon">📖</span>
          <div className="nav-text">
            <span className="unit-title">Course Syllabus</span>
          </div>
        </NavLink>

        <span className="nav-label" style={{ marginTop: '2rem' }}>STUDY MATERIALS</span>
        {units.map((unit) => (
          <NavLink 
            key={unit.id}
            to={`/unit/${unit.id}`}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <span className="nav-icon">📄</span>
            <div className="nav-text">
              <span className="unit-title">{unit.title}</span>
              <span className="unit-duration">{unit.duration}</span>
            </div>
          </NavLink>
        ))}
      </nav>


    </aside>
  );
}
