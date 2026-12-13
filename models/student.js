const mongoose = require("mongoose");

// 1. Student Schema
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        
    },

    age: {
        type: Number,
        required: true
    },

    course: {
        type: String,
        required: true
    }

}, {
    timestamps: true
});

// 2. Student Model
const Student = mongoose.model("Student", studentSchema);

module.exports=Student;