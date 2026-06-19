import { Link } from 'react-router-dom';
import { units } from '../unitsData';
import './Dashboard.css';

export default function Dashboard() {
  return (
    <div className="dashboard animate-fade-in">
      <header className="dashboard-header">
        <h1>Welcome back to SustainEdu 👋</h1>
        <p>Continue learning <strong>Online 21CEO404T: Principles of Sustainable Development inSRM</strong>.</p>
      </header>

      <section className="stats-section">
        <div className="stat-card glass-panel">
          <div className="stat-icon" style={{ background: 'rgba(0, 240, 255, 0.1)', color: 'var(--accent-cyan)' }}>📚</div>
          <div className="stat-info">
            <h3>{units.length}</h3>
            <p>Total Units</p>
          </div>
        </div>

      </section>

      <section className="units-section">
        <div className="section-header">
          <h2>Study Materials</h2>
        </div>
        <div className="units-grid">
          {units.map((unit) => (
            <Link to={`/unit/${unit.id}`} key={unit.id} className="unit-card glass-panel">
              <div className="unit-card-icon">📄</div>
              <div className="unit-card-content">
                <h3>{unit.title}</h3>
                <p>{unit.description}</p>
                <span className="unit-card-duration">Duration: {unit.duration}</span>
              </div>
              <div className="unit-card-arrow">→</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
