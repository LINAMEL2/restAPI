// Import required packages
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Load environment variables from config/.env
dotenv.config({ path: "./config/.env" });

// Import User model
const User = require("./models/User");

// Initialize express app
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

/*
  ============================
  Database Connection
  ============================
*/
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

/*
  ============================
  ROUTES
  ============================
*/

/*
  GET : Return all users
*/
app.get("/users", async (req, res) => {
  try {
    const users = await User.find(); // mongoose method
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/*
  POST : Add a new user
*/
app.post("/users", async (req, res) => {
  try {
    const newUser = new User(req.body); // create new model object
    const savedUser = await newUser.save(); // save to DB
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/*
  PUT : Edit a user by ID
*/
app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,     // user ID
      req.body,          // new data
      { new: true }      // return updated document
    );

    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/*
  DELETE : Remove a user by ID
*/
app.delete("/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/*
  ============================
  Start Server
  ============================
*/
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
