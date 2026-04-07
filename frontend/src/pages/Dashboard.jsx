import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [summary, setSummary] = useState({
    totalResidents: 0,
    totalBills: 0,
    paidBills: 0,
    unpaidBills: 0,
    totalRevenue: 0
  });

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/reports/summary');
        setSummary(response.data);
      } catch (error) {
        console.error('Error fetching summary:', error);
      }
    };
    fetchSummary();
  }, []);

  return (
    <div>
      <h1>Dashboard Summary</h1>
      <div className="card-container">
        <div className="card">
          <h3>Total Residents</h3>
          <p>{summary.totalResidents}</p>
        </div>
        <div className="card">
          <h3>Total Bills</h3>
          <p>{summary.totalBills}</p>
        </div>
        <div className="card">
          <h3>Paid Bills</h3>
          <p>{summary.paidBills}</p>
        </div>
        <div className="card">
          <h3>Unpaid Bills</h3>
          <p>{summary.unpaidBills}</p>
        </div>
        <div className="card">
          <h3>Total Revenue</h3>
          <p>₱{summary.totalRevenue.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
