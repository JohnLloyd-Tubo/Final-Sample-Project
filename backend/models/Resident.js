const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Resident = sequelize.define('Resident', {
  resident_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  first_name: DataTypes.STRING,
  last_name: DataTypes.STRING,
  middle_name: DataTypes.STRING,
  address: DataTypes.STRING,
  contact_number: DataTypes.STRING,
  meter_number: DataTypes.STRING,
  date_registered: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
});

module.exports = Resident;
