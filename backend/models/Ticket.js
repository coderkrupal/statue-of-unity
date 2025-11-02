const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
  name: String,
  email: String,
  date: String,
  qty: Number,
  places: [String],   
  price: Number       
}, { timestamps: true });

module.exports = mongoose.model("Ticket", ticketSchema);

