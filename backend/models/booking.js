const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    name: String,
    email: String,
    temple: String,
    date: Date,
    tickets: Number
});

module.exports = mongoose.model("Booking", bookingSchema);