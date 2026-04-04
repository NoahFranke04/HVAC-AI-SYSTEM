import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import LandingPage from './LandingPage';
import Dashboard from './Dashboard';

function App() {
  return (
    <Router>
      <nav className="bg-slate-900 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="text-xl font-bold tracking-wide flex items-center gap-2">
            ❄️ SmartHVAC AI
          </Link>
          <div className="space-x-4">
            <Link to="/dashboard" className="bg-blue-600 px-4 py-2 rounded-md hover:bg-blue-500 transition">
              Dashboard
            </Link>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;