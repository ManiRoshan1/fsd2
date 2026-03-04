const express = require("express");
const router = express.Router();
const multer = require("multer");
const Auction = require("../models/Auction");

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// Get all auctions
router.get("/", async (req, res) => {
  const auctions = await Auction.find();
  res.json(auctions);
});

// Add auction with image
router.post("/", upload.single("image"), async (req, res) => {
  const { auctionItem, auctionPrice, auctionUser } = req.body;
  const newAuction = new Auction({
    auctionItem,
    auctionPrice,
    auctionUser,
    imagePath: req.file ? req.file.path : null
  });
  await newAuction.save();
  res.json(newAuction);
});

// Finalize auction
router.patch("/finalize/:id", async (req, res) => {
  const auction = await Auction.findByIdAndUpdate(
    req.params.id,
    { finalized: true },
    { new: true }
  );
  res.json(auction);
});

module.exports = router;