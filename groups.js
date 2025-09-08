const express = require("express");
const router = express.Router();
const Group = require("../models/Group");
const auth = require("../middleware/auth");

// Create group
router.post("/", auth, async (req, res) => {
  const { name, description } = req.body;
  const group = new Group({
    name,
    description,
    slugOrInviteCode: Math.random().toString(36).substring(2, 8),
    members: [{ userId: req.user.id, role: "admin" }]
  });
  await group.save();
  res.json(group);
});

// Join group
router.post("/:id/join", auth, async (req, res) => {
  const group = await Group.findById(req.params.id);
  if (!group) return res.status(404).json({ msg: "Group not found" });

  group.members.push({ userId: req.user.id, role: "member" });
  await group.save();
  res.json({ msg: "Joined group" });
});

module.exports = router;
