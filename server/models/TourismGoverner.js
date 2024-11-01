const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TourismGovernerSchema = new Schema({
  Username: {
    type: String,
    required: true,
  },
  Password: {
    type: String,
    required: true
  }
}, { timestamps: true });

const TourismGoverner = mongoose.model('TourismGoverner', TourismGovernerSchema);
module.exports = TourismGoverner;