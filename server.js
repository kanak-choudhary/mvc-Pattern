// About our poject




const express = require("express");
const connectMongoDb = require("./config/db");
const { logReqRes } = require("./middlewares");
const userRouter = require("./routes/users");
const staticRouter = require("./routes/staticRoute");
const userRoute = require("./routes/user");
require("dotenv").config();
const path = require("path");

const app = express();
const PORT = process.env.PORT ||8000;

// Database Connection
const MONGO_URI = process.env.MONGO_URI ;
connectMongoDb(MONGO_URI);

// Middlewares
app.use(express.json()); // JSON payload parse karne ke liye
app.use(express.urlencoded({ extended: false })); // Form data parse karne ke liye
app.use(logReqRes("log.txt")); // Request logging middleware

app.set("view engine", "ejs"); // Set EJS as the view engine
app.set("views",path.resolve("./views")); // Set the views directory

// Routes
app.use("/users", userRouter);
app.use("/user",userRoute); // User routes
app.use("/home",staticRouter);






// Start Server
app.listen(PORT, () => console.log(`Server Started at PORT: ${PORT}`));

