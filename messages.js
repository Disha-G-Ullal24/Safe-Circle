const express = require("express");
const router = express.Router();
const Message = require("../models/Message");
const auth = require("../middleware/auth");

// Send message
router.post("/", auth, async (req, res) => {
  const { groupId, text, senderPseudonym } = req.body;
  const msg = new Message({
    groupId,
    senderId: req.user.id,
    senderPseudonym,
    text
  });
  await msg.save();
  res.json(msg);
});

// Get messages
router.get("/:groupId", auth, async (req, res) => {
  const msgs = await Message.find({ groupId: req.params.groupId }).sort({ createdAt: 1 });
  res.json(msgs);
});

module.exports = router;
