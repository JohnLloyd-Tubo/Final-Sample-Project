const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const Bill = require('./Bill');

const Payment = sequelize.define('Payment', {
  payment_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  payment_date: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  amount_paid: DataTypes.DECIMAL(10, 2),
  payment_method: DataTypes.STRING,
  received_by: DataTypes.STRING,
});

Payment.belongsTo(Bill, { foreignKey: 'bill_id' });
Bill.hasMany(Payment, { foreignKey: 'bill_id' });

module.exports = Payment;
