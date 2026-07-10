const mongoose = require('mongoose');

const terminalSchema = new mongoose.Schema({
  serialNo: {
    type: String,
    unique: true,
    required: true
  },
  operator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Maintenance'],
    default: 'Active'
  },
  location: String,
  lastTransaction: Date,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Terminal', terminalSchema);