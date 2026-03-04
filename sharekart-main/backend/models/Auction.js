const mongoose = require("mongoose");

const AuctionSchema = new mongoose.Schema({
  auctionItem: { type: String, required: true },
  auctionPrice: { type: Number, required: true },
  auctionUser: { type: String, required: true },
  imagePath: { type: String },
  finalized: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model("Auction", AuctionSchema);