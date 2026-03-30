const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema({
  showBirthdays: Boolean,
  showAnniversaries: Boolean,
  showFestivals: Boolean,
  showQuotes: Boolean
});

module.exports = mongoose.model("Settings", settingsSchema);