const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    firstName:  { type: String, required: true },
    lastName:   { type: String, required: true },
    email:     { type: String, unique: true, required: true },
    studentId: { type: String, unique: true, required: true },
    dob:  { type: Date },
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);