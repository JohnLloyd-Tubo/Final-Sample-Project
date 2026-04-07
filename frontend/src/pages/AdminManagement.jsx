import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminManagement = () => {
  const [admins, setAdmins] = useState([]);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    full_name: '',
    role: 'STAFF'
  });
  const [editingId, setEditingId] = useState(null);

  const fetchAdmins = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admins');
      setAdmins(res.data);
    } catch (error) {
      console.error('Error fetching admins:', error);
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/admins/${editingId}`, formData);
      } else {
        await axios.post('http://localhost:5000/api/admins', formData);
      }
      setFormData({ username: '', password: '', full_name: '', role: 'STAFF' });
      setEditingId(null);
      fetchAdmins();
    } catch (error) {
      alert('Error saving admin: ' + (error.response?.data?.error || error.message));
    }
  };

  const handleEdit = (admin) => {
    setFormData({
      username: admin.username,
      password: '', // Don't show password for security, let them update it if needed
      full_name: admin.full_name,
      role: admin.role
    });
    setEditingId(admin.admin_id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this admin?')) {
      try {
        await axios.delete(`http://localhost:5000/api/admins/${id}`);
        fetchAdmins();
      } catch (error) {
        console.error('Error deleting admin:', error);
      }
    }
  };

  return (
    <div>
      <h1>Admin Management</h1>
      <div className="form-container">
        <h3>{editingId ? 'Edit Admin' : 'Add New Admin'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input 
              name="full_name" 
              placeholder="Full Name" 
              value={formData.full_name} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-group">
            <input 
              name="username" 
              placeholder="Username" 
              value={formData.username} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-group">
            <input 
              name="password" 
              type="password"
              placeholder={editingId ? "New Password (leave blank to keep current)" : "Password"} 
              value={formData.password} 
              onChange={handleChange} 
              required={!editingId} 
            />
          </div>
          <div className="form-group">
            <select name="role" value={formData.role} onChange={handleChange}>
              <option value="STAFF">Staff</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
          <button type="submit">{editingId ? 'Update Admin' : 'Register Admin'}</button>
          {editingId && (
            <button type="button" onClick={() => { 
              setEditingId(null); 
              setFormData({ username: '', password: '', full_name: '', role: 'STAFF' }); 
            }}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Username</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {admins.map(admin => (
            <tr key={admin.admin_id}>
              <td>{admin.admin_id}</td>
              <td>{admin.full_name}</td>
              <td>{admin.username}</td>
              <td>{admin.role}</td>
              <td>
                <button onClick={() => handleEdit(admin)}>Edit</button>
                <button className="delete" onClick={() => handleDelete(admin.admin_id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminManagement;
