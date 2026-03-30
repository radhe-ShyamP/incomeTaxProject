const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: String,
  designation: String,
  email: String,
  phone: String,
  dob: String,
  anniversary: String,
  avatar: String
});

module.exports = mongoose.model("Employee", employeeSchema);