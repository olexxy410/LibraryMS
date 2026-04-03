const Book = require("../models/Book");

exports.createBook = async (req, res) => {
    try {
        const { title, isbn, authors } = req.body;
        if (!title) return res.status(400).send("Title is required");
        if (!authors || authors.length === 0) 
            return res.status(400).send("At least one author is required");

        const book = await Book.create({ title, isbn, authors });
        res.status(201).json(book);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getAllBooks = async (req, res) => {
    try {
        const books = await Book.find().populate("authors");
        res.status(200).json(books);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.getBook = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id)
            .populate("authors")
            .populate("borrowedBy")
            .populate("issuedBy");

        if (!book) return res.status(404).send("Book not found");
        res.status(200).json(book);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id, req.body, { new: true }
        );
        if (!book) return res.status(404).send("Book not found");
        res.status(200).json(book);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);
        if (!book) return res.status(404).send("Book not found");
        res.status(200).send("Book deleted successfully");
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.borrowBook = async (req, res) => {
    try {
        const { studentId, attendantId, expectedReturnDate } = req.body;

        if (!studentId || !attendantId || !expectedReturnDate)
            return res.status(400).send("studentId, attendantId and expectedReturnDate are required");

        const book = await Book.findById(req.params.id);
        if (!book) return res.status(404).send("Book not found");

        if (book.status === "OUT")
            return res.status(400).send("Book is already borrowed");

        book.status             = "OUT";
        book.borrowedBy         = studentId;
        book.issuedBy           = attendantId;
        book.borrowedDate       = new Date();       
        book.expectedReturnDate = expectedReturnDate;

        await book.save();
        res.status(200).send("Book borrowed successfully");
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.returnBook = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) return res.status(404).send("Book not found");

        if (book.status === "IN")
            return res.status(400).send("Book is already returned");

        const today = new Date();
        const isOverdue = today > new Date(book.expectedReturnDate);

        book.status             = "IN";
        book.borrowedBy         = null;
        book.issuedBy           = null;
        book.borrowedDate       = null;
        book.expectedReturnDate = null;
        book.returnDate         = today;

        await book.save();

        if (isOverdue) {
            return res.status(200).json({
                message: "Book returned successfully but it was OVERDUE",
                returnedOn: today,
                wasOverdue: true
            });
        }

        res.status(200).json({
            message: "Book returned successfully",
            returnedOn: today,
            wasOverdue: false
        });

    } catch (error) {
        res.status(500).send(error.message);
    }
};