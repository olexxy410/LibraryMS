const Author = require("../models/Author");

exports.createAuthor = async (req, res) => {
    try {
        const { firstName, lastName, bio, dob } = req.body;
        if (!firstName || !lastName) 
            return res.status(400).send("First name and last name are required");

        const author = await Author.create({ firstName, lastName, bio, dob });
        res.status(201).json(author);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getAllAuthors = async (req, res) => {
    try {
        const authors = await Author.find();
        res.status(200).json(authors);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getAuthor = async (req, res) => {
    try {
        const author = await Author.findById(req.params.id);
        if (!author) return res.status(404).send("Author not found");
        res.status(200).json(author);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateAuthor = async (req, res) => {
    try {
        const author = await Author.findByIdAndUpdate(
            req.params.id, req.body, { new: true }
        );
        if (!author) return res.status(404).send("Author not found");
        res.status(200).json(author);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteAuthor = async (req, res) => {
    try {
        const author = await Author.findByIdAndDelete(req.params.id);
        if (!author) return res.status(404).send("Author not found");
        res.status(200).send("Author deleted successfully");
    } catch (error) {
        res.status(500).send(error.message);
    }
};