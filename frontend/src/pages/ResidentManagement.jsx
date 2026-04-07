import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ResidentManagement = () => {
  const [residents, setResidents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredResidents, setFilteredResidents] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    middle_name: '',
    address: '',
    contact_number: '',
    meter_number: ''
  });
  const [editingId, setEditingId] = useState(null);

  const [showSortMenu, setShowSortMenu] = useState(false);

  const fetchResidents = async () => {
    const res = await axios.get('http://localhost:5000/api/residents');
    setResidents(res.data);
    setFilteredResidents(res.data);
  };

  useEffect(() => {
    fetchResidents();
  }, []);

  const handleSearch = () => {
    const lowercasedFilter = searchTerm.toLowerCase();
    const filteredData = residents.filter(item => {
      return (
        item.first_name.toLowerCase().includes(lowercasedFilter) ||
        item.last_name.toLowerCase().includes(lowercasedFilter) ||
        item.address.toLowerCase().includes(lowercasedFilter) ||
        item.meter_number.toLowerCase().includes(lowercasedFilter) ||
        item.resident_id.toString().includes(lowercasedFilter)
      );
    });
    setFilteredResidents(filteredData);
  };

  const handleSort = (key) => {
    if (!key) return;
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
    setShowSortMenu(false);

    const sortedResidents = [...filteredResidents].sort((a, b) => {
      let valA, valB;

      if (key === 'name') {
        valA = `${a.last_name}, ${a.first_name}`.toLowerCase();
        valB = `${b.last_name}, ${b.first_name}`.toLowerCase();
      } else if (key === 'date') {
        valA = new Date(a.createdAt || a.date_registered || 0);
        valB = new Date(b.createdAt || b.date_registered || 0);
      } else if (key === 'size') {
        valA = parseInt(a.meter_number) || 0;
        valB = parseInt(b.meter_number) || 0;
      } else if (key === 'type') {
        valA = (a.address || '').toLowerCase();
        valB = (b.address || '').toLowerCase();
      }

      if (valA < valB) return direction === 'asc' ? -1 : 1;
      if (valA > valB) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    setFilteredResidents(sortedResidents);
  };

  const getSortLabel = (key) => {
    switch (key) {
      case 'name': return 'Name';
      case 'date': return 'Date Registered';
      case 'size': return 'Meter Number';
      case 'type': return 'Address';
      default: return '';
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`http://localhost:5000/api/residents/${editingId}`, formData);
    } else {
      await axios.post('http://localhost:5000/api/residents', formData);
    }
    setFormData({ first_name: '', last_name: '', middle_name: '', address: '', contact_number: '', meter_number: '' });
    setEditingId(null);
    fetchResidents();
  };

  const handleEdit = (resident) => {
    setFormData(resident);
    setEditingId(resident.resident_id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this resident?')) {
      await axios.delete(`http://localhost:5000/api/residents/${id}`);
      fetchResidents();
    }
  };

  return (
    <div>
      <h1>Resident Management</h1>
      <div className="form-container">
        <h3>{editingId ? 'Edit Resident' : 'Add New Resident'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input name="first_name" placeholder="First Name" value={formData.first_name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <input name="last_name" placeholder="Last Name" value={formData.last_name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <input name="middle_name" placeholder="Middle Name" value={formData.middle_name} onChange={handleChange} />
          </div>
          <div className="form-group">
            <input name="address" placeholder="Address" value={formData.address} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <input name="contact_number" placeholder="Contact Number" value={formData.contact_number} onChange={handleChange} />
          </div>
          <div className="form-group">
            <input name="meter_number" placeholder="Meter Number" value={formData.meter_number} onChange={handleChange} required />
          </div>
          <button type="submit">{editingId ? 'Update' : 'Register'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setFormData({ first_name: '', last_name: '', middle_name: '', address: '', contact_number: '', meter_number: '' }); }}>Cancel</button>}
        </form>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <div className="search-container" style={{ display: 'flex', gap: '5px' }}>
          <input 
            type="text" 
            placeholder="Search Name, Meter#, Address or ID..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: '8px', width: '300px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          <button onClick={handleSearch} style={{ padding: '8px 16px', cursor: 'pointer' }}>Search</button>
        </div>

        <div className="sort-container" style={{ position: 'relative' }}>
          <button 
            onClick={() => setShowSortMenu(!showSortMenu)}
            style={{ padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Sort {sortConfig.key ? `(${getSortLabel(sortConfig.key)})` : ''}
          </button>
          
          {showSortMenu && (
            <div style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              backgroundColor: '#fff',
              border: '1px solid #ccc',
              borderRadius: '4px',
              boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
              zIndex: 10,
              display: 'flex',
              flexDirection: 'column',
              minWidth: '150px'
            }}>
              <button onClick={() => handleSort('name')} style={{ padding: '8px 16px', border: 'none', background: 'none', textAlign: 'left', cursor: 'pointer', color: '#333' }}>Name</button>
              <button onClick={() => handleSort('date')} style={{ padding: '8px 16px', border: 'none', background: 'none', textAlign: 'left', cursor: 'pointer', color: '#333' }}>Date Registered</button>
              <button onClick={() => handleSort('size')} style={{ padding: '8px 16px', border: 'none', background: 'none', textAlign: 'left', cursor: 'pointer', color: '#333' }}>Meter Number</button>
              <button onClick={() => handleSort('type')} style={{ padding: '8px 16px', border: 'none', background: 'none', textAlign: 'left', cursor: 'pointer', color: '#333' }}>Address</button>
            </div>
          )}
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Name (ID)</th>
            <th>Address</th>
            <th>Meter #</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredResidents.map(r => (
            <tr key={r.resident_id}>
              <td>
                <strong>{`${r.last_name}, ${r.first_name}`}</strong> 
                <span style={{ color: '#666', marginLeft: '5px', fontSize: '0.85em' }}>#{r.resident_id}</span>
              </td>
              <td>{r.address}</td>
              <td>{r.meter_number}</td>
              <td>
                <button onClick={() => handleEdit(r)}>Edit</button>
                <button className="delete" onClick={() => handleDelete(r.resident_id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ResidentManagement;
