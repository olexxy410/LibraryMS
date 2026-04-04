const Student = require("../models/Student");

exports.createStudent = async (req, res) => {
    try {
        const { firstName, lastName, email, studentId, dob } = req.body;
        if (!firstName || !lastName || !email || !studentId || !dob)
            return res.status(400).send("All fields are required");

        const student = await Student.create({ firstName, lastName, email, studentId, dob });
        res.status(201).json(student);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getAllStudents = async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).send("Student not found");
        res.status(200).json(student);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id, req.body, { new: true }
        );
        if (!student) return res.status(404).send("Student not found");
        res.status(200).json(student);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) return res.status(404).send("Student not found");
        res.status(200).send("Student deleted successfully");
    } catch (error) {
        res.status(500).send(error.message);
    }
};