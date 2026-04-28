import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AddMemberPage from './pages/AddMemberPage';
import ViewMembersPage from './pages/ViewMembersPage';
import MemberDetailPage from './pages/MemberDetailPage';

function App() {
  return (
    <Router>
      <nav className="navbar">
        <Link to="/" className="brand">TEAM BLUE</Link>
        <nav>
          <Link to="/">Members</Link>
          <Link to="/home">Home</Link>
          <Link to="/add">Add Member</Link>
          <Link to="/view">View Members</Link>
        </nav>
      </nav>

      <Routes>
        <Route path="/" element={<ViewMembersPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/add" element={<AddMemberPage />} />
        <Route path="/view" element={<ViewMembersPage />} />
        <Route path="/members/:id" element={<MemberDetailPage />} />
      </Routes>
    </Router>
  );
}

export default App;
