const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config({
    path:".env"
});

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());




