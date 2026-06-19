import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import UnitView from './pages/UnitView';
import Syllabus from './pages/Syllabus';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/syllabus" element={<Syllabus />} />
          <Route path="/unit/:id" element={<UnitView />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
