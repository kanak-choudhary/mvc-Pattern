const express = require("express");

const router=express.Router();

// 3. CREATE STUDENT - POST
router.post("/students", async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            message: "Student created successfully",
            data: student
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// 4. GET ALL STUDENTS - GET
router.get("/students", async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            total: students.length,
            data: students
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// 5. GET SINGLE STUDENT - GET
router.get("/students/:id", async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            data: student
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// 6. UPDATE STUDENT - PATCH
router.patch("/students/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            data: student
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// 7. DELETE STUDENT - DELETE
router.delete("/students/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

module.exports=router;
