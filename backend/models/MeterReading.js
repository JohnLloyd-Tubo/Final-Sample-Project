const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const Resident = require('./Resident');

const MeterReading = sequelize.define('MeterReading', {
  reading_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  reading_date: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  previous_reading: DataTypes.INTEGER,
  current_reading: DataTypes.INTEGER,
  consumption: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
});

MeterReading.belongsTo(Resident, { foreignKey: 'resident_id' });
Resident.hasMany(MeterReading, { foreignKey: 'resident_id' });

module.exports = MeterReading;
