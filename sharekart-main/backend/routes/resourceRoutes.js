const express = require("express");
const router = express.Router();
const Resource = require("../models/Resource");

// Get all resources
router.get("/", async (req, res) => {
  const resources = await Resource.find();
  res.json(resources);
});

// Add a resource
router.post("/", async (req, res) => {
  const { title, description, price, actionType, userName } = req.body;
  const newResource = new Resource({ title, description, price, actionType, userName });
  await newResource.save();
  res.json(newResource);
});

module.exports = router;