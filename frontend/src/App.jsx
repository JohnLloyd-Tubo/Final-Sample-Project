import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ResidentManagement from './pages/ResidentManagement';
import ReadingInput from './pages/ReadingInput';
import BillList from './pages/BillList';
import AdminManagement from './pages/AdminManagement';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <aside className="sidebar">
          <h2>WaterBill</h2>
          <nav>
            <ul>
              <li><Link to="/">Dashboard</Link></li>
              <li><Link to="/residents">Residents</Link></li>
              <li><Link to="/readings">Meter Readings</Link></li>
              <li><Link to="/bills">Bills & Payments</Link></li>
              <li><Link to="/admins">Admin</Link></li>
            </ul>
          </nav>
        </aside>
        
        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/residents" element={<ResidentManagement />} />
            <Route path="/readings" element={<ReadingInput />} />
            <Route path="/bills" element={<BillList />} />
            <Route path="/admins" element={<AdminManagement />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
