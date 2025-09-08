const mongoose = require("mongoose");

const TrustedContactSchema = new mongoose.Schema({
  name: String,
  phoneEncrypted: String
});

const UserSchema = new mongoose.Schema({
  email: { type: String, index: true, sparse: true },
  phone: { type: String, index: true, sparse: true },
  passwordHash: String,
  pseudonym: { type: String, required: true },
  avatarUrl: String,
  settings: {
    shareLocationOnSOS: { type: Boolean, default: true },
    anonymousProfile: { type: Boolean, default: true }
  },
  trustedContacts: [TrustedContactSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("User", UserSchema);
