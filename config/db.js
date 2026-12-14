const mongoose = require("mongoose");

mongoose.set("strictQuery", true);

async function connectMongoDb(_MONGO_URI) {
  try {
    await mongoose.connect(process.env.MONGO_URI,{
            dbName: "studentDB"
        });
        console.log("MongoDB Connected Successfully!");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1); // Connection fail hone par server stop kar dega
  }
}

module.exports = connectMongoDb;
