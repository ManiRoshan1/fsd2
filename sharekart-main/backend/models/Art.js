const mongoose = require("mongoose");

const artSchema = new mongoose.Schema({
  title: String,
  imageUrl: String,
  price: Number,
  artist: String
});

module.exports = mongoose.model("Art", artSchema);