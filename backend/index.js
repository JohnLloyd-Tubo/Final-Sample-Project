require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./db');
const Resident = require('./models/Resident');
const MeterReading = require('./models/MeterReading');
const Bill = require('./models/Bill');
const Payment = require('./models/Payment');
const Admin = require('./models/Admin');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Sync Database
sequelize.sync().then(() => {
  console.log('Database synced');
});

// Residents API
app.get('/api/residents', async (req, res) => {
  const residents = await Resident.findAll();
  res.json(residents);
});

app.post('/api/residents', async (req, res) => {
  const resident = await Resident.create(req.body);
  res.json(resident);
});

app.put('/api/residents/:id', async (req, res) => {
  await Resident.update(req.body, { where: { resident_id: req.params.id } });
  res.json({ message: 'Resident updated' });
});

app.delete('/api/residents/:id', async (req, res) => {
  await Resident.destroy({ where: { resident_id: req.params.id } });
  res.json({ message: 'Resident deleted' });
});

// Meter Readings & Bill Generation
app.post('/api/readings', async (req, res) => {
  const { resident_id, current_reading, reading_date } = req.body;
  
  // Find previous reading
  const lastReading = await MeterReading.findOne({
    where: { resident_id },
    order: [['reading_date', 'DESC']],
  });
  
  const previous_reading = lastReading ? lastReading.current_reading : 0;
  const consumption = current_reading - previous_reading;
  
  const reading = await MeterReading.create({
    resident_id,
    reading_date,
    previous_reading,
    current_reading,
    consumption
  });
  
  // Auto-generate Bill
  const RATE_PER_CUBIC = 20; // Example rate
  const amount_due = consumption * RATE_PER_CUBIC;
  const bill_month = new Date(reading_date).toLocaleString('default', { month: 'long', year: 'numeric' });
  const due_date = new Date(reading_date);
  due_date.setDate(due_date.getDate() + 15); // 15 days after reading
  
  const bill = await Bill.create({
    reading_id: reading.reading_id,
    bill_month,
    amount_due,
    due_date,
    bill_status: 'UNPAID'
  });
  
  res.json({ reading, bill });
});

app.get('/api/readings', async (req, res) => {
  const readings = await MeterReading.findAll({ include: Resident });
  res.json(readings);
});

// Bills API
app.get('/api/bills', async (req, res) => {
  const bills = await Bill.findAll({
    include: [{
      model: MeterReading,
      include: [Resident]
    }]
  });
  res.json(bills);
});

// Payments API
app.post('/api/payments', async (req, res) => {
  const { bill_id, amount_paid, payment_method, received_by } = req.body;
  
  const payment = await Payment.create({
    bill_id,
    amount_paid,
    payment_method,
    received_by
  });
  
  // Update bill status
  await Bill.update({ bill_status: 'PAID' }, { where: { bill_id } });
  
  res.json(payment);
});

// Admin API
app.get('/api/admins', async (req, res) => {
  try {
    const admins = await Admin.findAll();
    res.json(admins);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/admins', async (req, res) => {
  try {
    const admin = await Admin.create(req.body);
    res.json(admin);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/admins/:id', async (req, res) => {
  try {
    await Admin.update(req.body, { where: { admin_id: req.params.id } });
    const updatedAdmin = await Admin.findByPk(req.params.id);
    res.json(updatedAdmin);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/admins/:id', async (req, res) => {
  try {
    await Admin.destroy({ where: { admin_id: req.params.id } });
    res.json({ message: 'Admin deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Reports API
app.get('/api/reports/summary', async (req, res) => {
  const totalResidents = await Resident.count();
  const totalBills = await Bill.count();
  const paidBills = await Bill.count({ where: { bill_status: 'PAID' } });
  const unpaidBills = await Bill.count({ where: { bill_status: 'UNPAID' } });
  
  const totalRevenue = await Payment.sum('amount_paid') || 0;
  
  res.json({
    totalResidents,
    totalBills,
    paidBills,
    unpaidBills,
    totalRevenue
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
