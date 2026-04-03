const Attendant = require("../models/Attendant");

exports.createAttendant = async (req, res) => {
    try {
        const { name, staffId } = req.body;
        if (!name || !staffId)
            return res.status(400).send("All fields are required");

        const attendant = await Attendant.create({ name, staffId });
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