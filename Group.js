const mongoose = require("mongoose");

const GroupSchema = new mongoose.Schema({
  name: String,
  description: String,
  slugOrInviteCode: String,
  visibility: { type: String, default: "private" },
  members: [{ userId: String, role: { type: String, default: "member" } }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Group", GroupSchema);
