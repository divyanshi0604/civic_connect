const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({
  address: String,
  description: String,
  category: String,
  image: String,
  status: {
    type: String,
    default: "Pending"
  }
}, { timestamps: true });

module.exports = mongoose.model("Complaint", complaintSchema);