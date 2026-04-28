import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="home-container">
      <h1>TEAM BLUE</h1>
      <p className="subtitle">Welcome to the BLUE Team Management</p>

      <div className="manage-box">
        <h3>Manage Team</h3>
        <div className="btn-group">
          <Link to="/add" className="btn btn-primary">Add Member</Link>
          <Link to="/view" className="btn btn-secondary">View Members</Link>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
