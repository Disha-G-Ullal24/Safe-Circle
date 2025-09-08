const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema({
  groupId: String,
  senderId: String,
  senderPseudonym: String,
  text: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Message", MessageSchema);
