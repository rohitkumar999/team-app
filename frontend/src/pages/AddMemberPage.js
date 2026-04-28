import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function AddMemberPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    roll: '',
    year: '',
    degree: '',
    project: '',
    hobbies: '',
    certificate: '',
    internship: '',
    aboutYourAim: '',
  });
  const [image, setImage] = useState(null);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required.';
    if (!formData.email.trim()) newErrors.email = 'Email is required.';
    if (!formData.roll.trim()) newErrors.roll = 'Roll Number is required.';
    if (!formData.year.trim()) newErrors.year = 'Year is required.';
    if (!formData.degree.trim()) newErrors.degree = 'Degree is required.';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setSuccess('');

    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    if (image) data.append('image', image);

    try {
      await axios.post('http://localhost:5000/members', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setSuccess('Member added successfully!');
      setFormData({
        name: '', email: '', roll: '', year: '', degree: '',
        project: '', hobbies: '', certificate: '',
        internship: '', aboutYourAim: '',
      });
      setImage(null);
      e.target.reset();
      setTimeout(() => {
        navigate('/view');
      }, 700);
    } catch (err) {
      setErrors({ api: err.response?.data?.error || 'Something went wrong.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2 className="page-title">Add Team Member</h2>
      <div className="form-card">
        {success && <div className="success-banner">{success}</div>}
        {errors.api && <div className="error-msg" style={{ marginBottom: 14 }}>{errors.api}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <p className="error-msg">{errors.name}</p>}
          </div>

          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="error-msg">{errors.email}</p>}
          </div>

          <div className="form-group">
            <input
              type="text"
              name="roll"
              placeholder="Roll Number"
              value={formData.roll}
              onChange={handleChange}
            />
            {errors.roll && <p className="error-msg">{errors.roll}</p>}
          </div>

          <div className="form-group">
            <input
              type="text"
              name="year"
              placeholder="Year"
              value={formData.year}
              onChange={handleChange}
            />
            {errors.year && <p className="error-msg">{errors.year}</p>}
          </div>

          <div className="form-group">
            <input
              type="text"
              name="degree"
              placeholder="Degree"
              value={formData.degree}
              onChange={handleChange}
            />
            {errors.degree && <p className="error-msg">{errors.degree}</p>}
          </div>

          <div className="form-group">
            <textarea
              name="project"
              placeholder="About Project"
              rows={3}
              value={formData.project}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <input
              type="text"
              name="hobbies"
              placeholder="Hobbies (comma separated)"
              value={formData.hobbies}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <input
              type="text"
              name="certificate"
              placeholder="Certificate"
              value={formData.certificate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <input
              type="text"
              name="internship"
              placeholder="Internship"
              value={formData.internship}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <textarea
              name="aboutYourAim"
              placeholder="About Your Aim"
              rows={3}
              value={formData.aboutYourAim}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Submitting...' : 'SUBMIT'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddMemberPage;
