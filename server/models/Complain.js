const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ComplainSchema = new Schema({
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
    default:"Pending"
 },
 
}, { timestamps: true });

const Complain = mongoose.model('Complain', ComplainSchema);
module.exports = Complain;