const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ComplaintSchema = new Schema({
  TouristEmail: {
    type: String,
  },
  Title: {
    type: String 
  },
  Body: {
    type: String 
  },
  Date: {
    type: Date 
  },
  Status: {
    type: String,
    default: "Pending"
  },
}, { timestamps: true });

const Complaint = mongoose.model('Complaint', ComplaintSchema);
module.exports = Complaint;