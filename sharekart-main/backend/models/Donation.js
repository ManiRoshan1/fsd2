const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
  itemName: String,
  description: String,
  donatedBy: String
});

module.exports = mongoose.model("Donation", donationSchema);