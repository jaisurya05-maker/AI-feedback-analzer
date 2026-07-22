const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema({

  fullName: String,

  email: String,

  organization: String,

  role: String,

  bio: String,

  language: {
    type: String,
    default: "English"
  },

  theme: {
    type: String,
    default: "light"
  },

  compactMode: {
    type: Boolean,
    default: false
  },

  emailNotifications: {
    type: Boolean,
    default: true
  },

  twoFactorAuth: {
    type: Boolean,
    default: false
  }

});

module.exports =
mongoose.model(
  "Settings",
  settingsSchema
);