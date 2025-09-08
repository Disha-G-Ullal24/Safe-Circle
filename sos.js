const express = require("express");
const router = express.Router();
const SOSLog = require("../models/SOSLog");
const auth = require("../middleware/auth");

// Trigger SOS
router.post("/", auth, async (req, res) => {
  const { lat, lng, address, groupId } = req.body;
  const sos = new SOSLog({ userId: req.user.id, groupId, location: { lat, lng, address } });
  await sos.save();
  res.json({ msg: "SOS triggered", sosId: sos._id });
});

// Get SOS logs (for user)
router.get("/", auth, async (req, res) => {
  const logs = await SOSLog.find({ userId: req.user.id });
  res.json(logs);
});

module.exports = router;
