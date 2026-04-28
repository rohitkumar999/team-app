import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function MemberDetailPage() {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:5000/members/${id}`)
      .then((res) => {
        setMember(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Member not found or backend is not running.');
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="center-msg">Loading member details...</div>;
  if (error) return <div className="center-msg" style={{ color: '#ff6b6b' }}>{error}</div>;

  const hobbies = member.hobbies
    ? member.hobbies.split(',').map((h) => h.trim()).filter(Boolean)
    : [];

  const detailFields = [
    { label: 'Email', value: member.email },
    { label: 'Roll Number', value: member.roll },
    { label: 'Year', value: member.year },
    { label: 'Degree', value: member.degree },
    { label: 'Project', value: member.project },
    { label: 'Certificate', value: member.certificate },
    { label: 'Internship', value: member.internship },
    { label: 'About Your Aim', value: member.aboutYourAim },
  ];

  return (
    <div className="page">
      <div className="page-links">
        <Link to="/view" className="back-link">← Back to Members</Link>
        <a href="http://localhost:3000" className="memora-link">Go to Memora</a>
      </div>

      <div className="detail-card">
        {member.image ? (
          <img
            src={`http://localhost:5000/${member.image}`}
            alt={member.name}
          />
        ) : (
          <div className="detail-no-img">👤</div>
        )}

        <div className="detail-body">
          <h2>{member.name}</h2>
          <p className="degree-year">{member.degree} – {member.year}</p>

          {detailFields.map((field) => (
            <div className="detail-row" key={field.label}>
              <span className="label">{field.label}:</span>
              <span className="value">{field.value || 'Not provided'}</span>
            </div>
          ))}

          {hobbies.length > 0 && (
            <div className="detail-row" style={{ flexDirection: 'column' }}>
              <span className="label" style={{ marginBottom: 8 }}>Hobbies:</span>
              <div>
                {hobbies.map((hobby, i) => (
                  <span key={i} className="hobby-tag">{hobby}</span>
                ))}
              </div>
            </div>
          )}

          {hobbies.length === 0 && (
            <div className="detail-row">
              <span className="label">Hobbies:</span>
              <span className="value">Not provided</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MemberDetailPage;
