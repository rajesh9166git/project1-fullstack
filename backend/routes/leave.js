const express = require("express");
const router = express.Router();

let leaves = [];   // In-memory DB
let id = 1;

// Request Leave
router.post("/request", (req, res) => {
  const { user, days, reason } = req.body;
  const request = {
    id: id++,
    user,
    days,
    reason,
    status: "pending"
  };
  leaves.push(request);
  res.json(request);
});

// Get all leave requests
router.get("/all", (req, res) => {
  res.json(leaves);
});

// Approve leave
router.post("/approve", (req, res) => {
  const { id } = req.body;
  const entry = leaves.find((l) => l.id === id);
  if (!entry) return res.status(404).json({ error: "Not found" });
  entry.status = "approved";
  res.json(entry);
});

module.exports = router;
