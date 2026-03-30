const mongoose = require("mongoose");

const festivalSchema = new mongoose.Schema({
  title: String,
  subtitle: String,
  date: String
});

module.exports = mongoose.model("Festival", festivalSchema);