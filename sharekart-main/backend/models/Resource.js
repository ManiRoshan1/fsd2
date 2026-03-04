const mongoose = require("mongoose");

const ResourceSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number, // price if rented, can be 0 if shared
  actionType: { type: String, default: "share" }, // share or rent
  userName: String
});

module.exports = mongoose.model("Resource", ResourceSchema);