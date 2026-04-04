const mongoose = require("mongoose");

const authorSchema = new mongoose.Schema({
    firstName:  { type: String, required: true },
    lastName:   { type: String, required: true },
    bio:  { type: String },
    dob:  { type: Date },
}, { timestamps: true });

module.exports = mongoose.model("Author", authorSchema);