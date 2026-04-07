import React, { useState, useEffect } from 'react';
import axios from 'axios';

const BillList = () => {
  const [bills, setBills] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredBills, setFilteredBills] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const [showSortMenu, setShowSortMenu] = useState(false);

  const fetchBills = async () => {
    const res = await axios.get('http://localhost:5000/api/bills');
    setBills(res.data);
    setFilteredBills(res.data);
  };

  useEffect(() => {
    fetchBills();
  }, []);

  const handleSearch = () => {
    const lowercasedFilter = searchTerm.toLowerCase();
    const filteredData = bills.filter(item => {
      const resident = item.MeterReading?.Resident;
      return (
        (resident?.first_name || '').toLowerCase().includes(lowercasedFilter) ||
        (resident?.last_name || '').toLowerCase().includes(lowercasedFilter) ||
        (resident?.address || '').toLowerCase().includes(lowercasedFilter) ||
        (resident?.meter_number || '').toLowerCase().includes(lowercasedFilter) ||
        item.bill_id.toString().includes(lowercasedFilter) ||
        (resident?.resident_id || '').toString().includes(lowercasedFilter)
      );
    });
    setFilteredBills(filteredData);
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
    setShowSortMenu(false);

    const sortedBills = [...filteredBills].sort((a, b) => {
      let valA, valB;

      if (key === 'name') {
        valA = a.MeterReading?.Resident ? `${a.MeterReading.Resident.last_name}, ${a.MeterReading.Resident.first_name}`.toLowerCase() : '';
        valB = b.MeterReading?.Resident ? `${b.MeterReading.Resident.last_name}, ${b.MeterReading.Resident.first_name}`.toLowerCase() : '';
      } else if (key === 'date') {
        valA = new Date(a.due_date);
        valB = new Date(b.due_date);
      } else if (key === 'size') {
        valA = a.amount_due;
        valB = b.amount_due;
      } else if (key === 'type') {
        valA = a.bill_status.toLowerCase();
        valB = b.bill_status.toLowerCase();
      }

      if (valA < valB) return direction === 'asc' ? -1 : 1;
      if (valA > valB) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    setFilteredBills(sortedBills);
  };

  const getSortLabel = (key) => {
    switch (key) {
      case 'name': return 'Name';
      case 'date': return 'Due Date';
      case 'size': return 'Amount Due';
      case 'type': return 'Status';
      default: return '';
    }
  };

  const handlePayment = async (billId, amount) => {
    if (window.confirm(`Confirm payment of ₱${amount}?`)) {
      try {
        await axios.post('http://localhost:5000/api/payments', {
          bill_id: billId,
          amount_paid: amount,
          payment_method: 'CASH',
          received_by: 'ADMIN'
        });
        alert('Payment recorded successfully!');
        fetchBills();
      } catch (error) {
        console.error(error);
        alert('Error recording payment');
      }
    }
  };

  return (
    <div>
      <h1>Bills & Payments</h1>
      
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
              <button onClick={() => handleSort('date')} style={{ padding: '8px 16px', border: 'none', background: 'none', textAlign: 'left', cursor: 'pointer', color: '#333' }}>Due Date</button>
              <button onClick={() => handleSort('size')} style={{ padding: '8px 16px', border: 'none', background: 'none', textAlign: 'left', cursor: 'pointer', color: '#333' }}>Amount Due</button>
              <button onClick={() => handleSort('type')} style={{ padding: '8px 16px', border: 'none', background: 'none', textAlign: 'left', cursor: 'pointer', color: '#333' }}>Status</button>
            </div>
          )}
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Resident (ID)</th>
            <th>Month</th>
            <th>Amount Due</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredBills.map(b => (
            <tr key={b.bill_id}>
              <td>
                <strong>{b.MeterReading?.Resident ? `${b.MeterReading.Resident.last_name}, ${b.MeterReading.Resident.first_name}` : 'Unknown'}</strong>
                <span style={{ color: '#666', marginLeft: '5px', fontSize: '0.85em' }}>
                  {b.MeterReading?.Resident ? `(RID:#${b.MeterReading.Resident.resident_id})` : ''} 
                  BID:#{b.bill_id}
                </span>
              </td>
              <td>{b.bill_month}</td>
              <td>₱{b.amount_due}</td>
              <td>{new Date(b.due_date).toLocaleDateString()}</td>
              <td style={{ color: b.bill_status === 'PAID' ? 'green' : 'red', fontWeight: 'bold' }}>
                {b.bill_status}
              </td>
              <td>
                {b.bill_status === 'UNPAID' && (
                  <button onClick={() => handlePayment(b.bill_id, b.amount_due)}>Pay Now</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BillList;
