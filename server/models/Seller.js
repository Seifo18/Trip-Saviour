const mongoose = require("mongoose");

const SellerSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    default:"placeholder",
  },
  description: {
    type: String,
    default:"placeholder"
  },
});

const SellerModel = mongoose.model("Seller", SellerSchema);
module.exports = SellerModel;
