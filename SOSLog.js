const mongoose = require("mongoose");

const SOSLogSchema = new mongoose.Schema({
  userId: String,
  groupId: String,
  location: { lat: Number, lng: Number, address: String },
  timestamp: { type: Date, default: Date.now },
  status: { type: String, default: "sent" }
});

module.exports = mongoose.model("SOSLog", SOSLogSchema);
