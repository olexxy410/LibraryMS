const Attendant = require("../models/Attendant");

exports.createAttendant = async (req, res) => {
    try {
        const { firstName, lastName, staffId } = req.body;
        if (!firstName || !lastName || !staffId)
            return res.status(400).send("All fields are required");

        const attendant = await Attendant.create({ firstName, lastName, staffId });
        res.status(201).json(attendant);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getAllAttendants = async (req, res) => {
    try {
        const attendants = await Attendant.find();
        res.status(200).json(attendants);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getAttendant = async (req, res) => {
    try {
        const attendant = await Attendant.findById(req.params.id);
        if (!attendant) return res.status(404).send("Attendant not found");
        res.status(200).json(author);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateAttendant = async (req, res) => {
    try {
        const attendant = await Attendant.findByIdAndUpdate(
            req.params.id, req.body, { new: true }
        );
        if (!attendant) return res.status(404).send("Attendant not found");
        res.status(200).json(author);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteAttendant = async (req, res) => {
    try {
        const attendant = await Attendant.findByIdAndDelete(req.params.id);
        if (!attendant) return res.status(404).send("Attendant not found");
        res.status(200).send("Attendant deleted successfully");
    } catch (error) {
        res.status(500).send(error.message);
    }
};