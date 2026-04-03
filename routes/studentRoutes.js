const express = require("express");
const router  = express.Router();
const studentController = require("../controllers/studentController");

router.post("/",   studentController.createStudent);
router.get("/",    studentController.getAllStudents);
router.get("/:id", studentController.getStudent);

module.exports = router;