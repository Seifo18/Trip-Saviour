import React, { useState } from 'react';
import axios from 'axios';

function CreateHistoricalPlace() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    location: '',
    entryFeeForeign: 250,
    entryFeeNative: 200,
    entryFeeStudent: 150,
    openingHours: '',
    category: '',
    pictures: [],
    governorUsername: '',
  });

  const [pictureUrl, setPictureUrl] = useState('');
  const [message, setMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddPictureUrl = () => {
    if (pictureUrl.trim()) {
      const urls = pictureUrl.split(',').map((url) => url.trim());
      setFormData({ ...formData, pictures: [...formData.pictures, ...urls] });
      setPictureUrl('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post('http://localhost:3002/tourismGovernor/createHistoricalPlace', formData)
      .then((response) => {
        if (response.status === 200) {
          setMessage('Historical place created successfully!');
          setFormData({
            name: '',
            description: '',
            location: '',
            entryFeeForeign: 250,
            entryFeeNative: 200,
            entryFeeStudent: 150,
            openingHours: '',
            category: '',
            pictures: [],
            governorUsername: '',
          });
        } else {
          setMessage('Failed to create historical place.');
        }
      })
      .catch((error) => {
        setMessage('Error occurred while creating historical place.');
        console.error(error);
      });
  };

  const inputStyle = {
    borderColor: '#5ddec2',
    borderWidth: '2px',
    borderRadius: '8px',
    padding: '10px',
    width: '100%',
    marginBottom: '20px',
  };

  const buttonStyle = {
    backgroundColor: '#5ddec2',
    borderColor: '#5ddec2',
    padding: '12px 30px',
    fontSize: '16px',
    color: '#fff',
    borderRadius: '8px',
    cursor: 'pointer',
    width: '50%',
    textAlign: 'center',
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-lg-8 offset-lg-2 col-md-10 offset-md-1">
          <div className="card shadow-sm mt-5 p-4">
            <h2 className="text-center mb-4">Create Historical Place</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Place Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter place name"
                  required
                  style={inputStyle}
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter place description"
                  rows="4"
                  style={inputStyle}
                />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="Enter location"
                  required
                  style={inputStyle}
                />
              </div>
              <div className="form-group">
                <label>Entry Fee (Foreigners)</label>
                <input
                  type="number"
                  name="entryFeeForeign"
                  value={formData.entryFeeForeign}
                  onChange={handleInputChange}
                  style={inputStyle}
                />
              </div>
              <div className="form-group">
                <label>Entry Fee (Natives)</label>
                <input
                  type="number"
                  name="entryFeeNative"
                  value={formData.entryFeeNative}
                  onChange={handleInputChange}
                  style={inputStyle}
                />
              </div>
              <div className="form-group">
                <label>Entry Fee (Students)</label>
                <input
                  type="number"
                  name="entryFeeStudent"
                  value={formData.entryFeeStudent}
                  onChange={handleInputChange}
                  style={inputStyle}
                />
              </div>
              <div className="form-group">
                <label>Opening Hours</label>
                <input
                  type="text"
                  name="openingHours"
                  value={formData.openingHours}
                  onChange={handleInputChange}
                  style={inputStyle}
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                  style={inputStyle}
                >
                  <option value="">Select Category</option>
                  <option value="Museum">Museum</option>
                  <option value="Monument">Monument</option>
                  <option value="Religious Site">Religious Site</option>
                  <option value="Palace">Palace</option>
                  <option value="Castle">Castle</option>
                </select>
              </div>
              <div className="form-group">
                <label>Governor Username</label>
                <input
                  type="text"
                  name="governorUsername"
                  value={formData.governorUsername}
                  onChange={handleInputChange}
                  placeholder="Enter your username"
                  required
                  style={inputStyle}
                />
              </div>
              <div className="form-group">
                <label>Picture URLs (comma-separated)</label>
                <input
                  type="text"
                  value={pictureUrl}
                  onChange={(e) => setPictureUrl(e.target.value)}
                  placeholder="Enter picture URLs"
                  style={inputStyle}
                />
                
              </div>
              <div className="form-group text-center">
                <button type="submit" style={buttonStyle}>
                  Create Historical Place
                </button>
              </div>
            </form>
            {message && <p className="text-center mt-3">{message}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateHistoricalPlace;
