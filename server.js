// Load environment variables from config/.env.
require("dotenv").config({ path: "./config/.env" });

const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/User");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON request bodies.
app.use(express.json());

// Connect the application to the local MongoDB database or MongoDB Atlas.
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully.");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
  });

// GET: Return all users.
app.get("/users", async (req, res) => {
  try {
    // Use Mongoose find() to retrieve every user from the database.
    const users = await User.find();

    // Return the users as a JSON response.
    res.status(200).json(users);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error retrieving users", error: error.message });
  }
});

// POST: Add a new user to the database.
app.post("/users", async (req, res) => {
  try {
    // Create a new user using the data sent in the request body.
    const user = await User.create(req.body);

    // Return the newly created user.
    res.status(201).json(user);
  } catch (error) {
    res
      .status(400)
      .json({ message: "Error creating user", error: error.message });
  }
});

// PUT: Edit a user by ID.
app.put("/users/:id", async (req, res) => {
  try {
    // Find the user by ID and update it with the request body.
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    // Return 404 when the requested user does not exist.
    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Return the updated user.
    res.status(200).json(updatedUser);
  } catch (error) {
    res
      .status(400)
      .json({ message: "Error updating user", error: error.message });
  }
});

// DELETE: Remove a user by ID.
app.delete("/users/:id", async (req, res) => {
  try {
    // Delete the user whose MongoDB ID is provided in the URL.
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    // Return 404 when the requested user does not exist.
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Return the deleted user as confirmation.
    res.status(200).json({
      message: "User deleted successfully",
      user: deletedUser,
    });
  } catch (error) {
    res
      .status(400)
      .json({ message: "Error deleting user", error: error.message });
  }
});

// Start the Express server.
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
