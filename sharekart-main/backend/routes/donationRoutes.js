const express = require("express");
const Donation = require("../models/Donation");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// PROTECTED route
router.post("/", auth, async (req, res) => {
  const donation = await Donation.create({
    ...req.body,
    donatedBy: req.user.id
  });

  res.json(donation);
});

// PUBLIC route
router.get("/", async (req, res) => {
  res.json(await Donation.find());
});

module.exports = router;