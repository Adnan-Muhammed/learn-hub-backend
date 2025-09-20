

//  backend/controller/adminController.js

import User from "../models/User.js";

// Admin add new student/tutor
export const addUser = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    if (role === "admin") {
      return res.status(403).json({ message: "Cannot create another admin" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = await User.create({ username, email, password: hashedPassword, role });
    res.status(201).json({ message: "User added", user: newUser });
  } catch (error) {
    res.status(500).json({ message: "Add user failed", error: error.message });
  }
};

// Admin update student/tutor
export const updateUser = async (req, res) => {
  try {
    const { username, email, role } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { username, email, role },
      { new: true }
    );

    res.json({ message: "User updated", user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: "Update failed", error: error.message });
  }
};
