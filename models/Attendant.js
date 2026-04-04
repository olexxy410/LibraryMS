const mongoose = require("mongoose");

const attendantSchema = new mongoose.Schema({
    firstName:  { type: String, required: true },
    lastName:   { type: String, required: true },
    staffId: { type: String, unique: true, required: true },
}, { timestamps: true });

module.exports = mongoose.model("Attendant", attendantSchema);