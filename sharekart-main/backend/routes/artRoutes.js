const express = require("express");
const Art = require("../models/Art");
const router = express.Router();

router.post("/", async (req, res) => {
  res.json(await Art.create(req.body));
});

router.get("/", async (req, res) => {
  res.json(await Art.find());
});

module.exports = router;