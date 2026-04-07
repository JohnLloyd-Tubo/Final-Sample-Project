import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ReadingInput = () => {
  const [residents, setResidents] = useState([]);
  const [readings, setReadings] = useState([]);
  const [formData, setFormData] = useState({
    resident_id: '',
    current_reading: '',
    reading_date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    const fetchData = async () => {
      const resRes = await axios.get('http://localhost:5000/api/residents');
      const resRead = await axios.get('http://localhost:5000/api/readings');
      setResidents(resRes.data);
      setReadings(resRead.data);
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/readings', formData);
      alert('Reading recorded and bill generated!');
      setFormData({ resident_id: '', current_reading: '', reading_date: new Date().toISOString().split('T')[0] });
      const resRead = await axios.get('http://localhost:5000/api/readings');
      setReadings(resRead.data);
    } catch (error) {
      console.error(error);
      alert('Error recording reading');
    }
  };

  return (
    <div>
      <h1>Meter Readings</h1>
      <div className="form-container">
        <h3>Input Reading</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <select name="resident_id" value={formData.resident_id} onChange={handleChange} required>
              <option value="">Select Resident</option>
              {residents.map(r => (
                <option key={r.resident_id} value={r.resident_id}>
                  {r.last_name}, {r.first_name} ({r.meter_number})
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <input type="number" name="current_reading" placeholder="Current Reading" value={formData.current_reading} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <input type="date" name="reading_date" value={formData.reading_date} onChange={handleChange} required />
          </div>
          <button type="submit">Submit Reading</button>
        </form>
      </div>

      <table>
        <thead>
          <tr>
            <th>Resident</th>
            <th>Date</th>
            <th>Prev</th>
            <th>Curr</th>
            <th>Cons.</th>
          </tr>
        </thead>
        <tbody>
          {readings.map(r => (
            <tr key={r.reading_id}>
              <td>{r.Resident ? `${r.Resident.last_name}, ${r.Resident.first_name}` : 'Unknown'}</td>
              <td>{new Date(r.reading_date).toLocaleDateString()}</td>
              <td>{r.previous_reading}</td>
              <td>{r.current_reading}</td>
              <td>{r.consumption} m³</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReadingInput;
