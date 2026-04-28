import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function ViewMembersPage() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/members')
      .then((res) => {
        setMembers(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to fetch members. Make sure the backend is running.');
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="center-msg">Loading members...</div>;
  if (error) return <div className="center-msg" style={{ color: '#ff6b6b' }}>{error}</div>;

  return (
    <div className="page">
      <h2 className="view-members-title">Meet Our Amazing Team</h2>
      <p className="members-count">
        Total Members: {members.length}
      </p>

      {members.length === 0 ? (
        <div className="center-msg">No members yet. <Link to="/add" style={{ color: '#4a90d9' }}>Add one!</Link></div>
      ) : (
        <div className="members-grid">
          {members.map((member) => (
            <div className="member-card" key={member._id}>
              {member.image ? (
                <img
                  src={`http://localhost:5000/${member.image}`}
                  alt={member.name}
                />
              ) : (
                <div className="card-no-img">👤</div>
              )}
              <div className="card-body">
                <h3>{member.name}</h3>
                <p>{member.email || 'No email provided'}</p>
                <p>Roll Number: {member.roll}</p>
                <p>{member.degree} | {member.year}</p>
                <Link to={`/members/${member._id}`} className="btn btn-primary btn-sm">
                  VIEW DETAILS
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewMembersPage;
