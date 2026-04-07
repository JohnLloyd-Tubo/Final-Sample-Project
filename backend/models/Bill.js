const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const MeterReading = require('./MeterReading');

const Bill = sequelize.define('Bill', {
  bill_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  bill_month: DataTypes.STRING,
  amount_due: DataTypes.DECIMAL(10, 2),
  due_date: DataTypes.DATE,
  bill_status: {
    type: DataTypes.STRING,
    defaultValue: 'UNPAID', // UNPAID, PAID
  },
});

Bill.belongsTo(MeterReading, { foreignKey: 'reading_id' });
MeterReading.hasOne(Bill, { foreignKey: 'reading_id' });

module.exports = Bill;
