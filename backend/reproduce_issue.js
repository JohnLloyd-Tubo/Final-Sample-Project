const sequelize = require('./db');
const Resident = require('./models/Resident');

async function test() {
  try {
    await sequelize.sync();
    console.log('Database synced');
    const resident = await Resident.create({
      first_name: 'John',
      last_name: 'Doe',
      middle_name: 'M',
      address: '123 Street',
      contact_number: '1234567890',
      meter_number: 'M123'
    });
    console.log('Resident created:', resident.toJSON());
    const residents = await Resident.findAll();
    console.log('All residents:', residents.length);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await sequelize.close();
  }
}

test();
