const express = require("express");
const router = express.Router();
const Log = require("../models/log");

// Get all logs
router.get("/logs", async (req, res) => {
  const logs = await Log.find();
  res.json(logs);
});

// Delete log by ID
router.delete("/logs/:id", async (req, res) => {
  await Log.findByIdAndDelete(req.params.id);
  res.sendStatus(204);
});

module.exports = router;
