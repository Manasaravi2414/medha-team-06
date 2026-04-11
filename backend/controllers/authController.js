import Patient from "../models/Patient.js";
import jwt from "jsonwebtoken";

// SIGNUP
export const signup = async (req, res) => {
  try {
    const { name, phone, address, age } = req.body;

    const existing = await Patient.findOne({ phone });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const patient = await Patient.create({
      name,
      phone,
      address,
      age,
    });

    res.status(201).json({ message: "Signup successful", patient });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { phone } = req.body;

    const patient = await Patient.findOne({ phone });
    if (!patient) {
      return res.status(404).json({ message: "User not found" });
    }

    const token = jwt.sign(
      { id: patient._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    res.json({
      message: "Login successful",
      token,
      patient
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};