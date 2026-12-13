
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config({
    path: "./atlas-credentials.env"
});

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());


// 8. MongoDB Connection + Server Start
const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: "studentDB"
        });

        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.log("Database Connection Failed:", error.message);
        process.exit(1);
    }
};

startServer();

