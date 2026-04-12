import Patient from "../models/Patient.js";
import Doctor from "../models/Doctor.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { isDatabaseConnected } from "../config/db.js";
import { createInMemoryPatient, findPatientByPhone } from "../config/patientStore.js";
import { ashaWorkers } from "../config/ashaWorkers.js";
import { createInMemoryDoctor, findDoctorByPhone } from "../config/doctorStore.js";

// SIGNUP
export const signup = async (req, res) => {
  try {
    const { role } = req.params;

    if (role === "asha") {
      return res.status(403).json({ message: "ASHA accounts are managed by admin. Please use your assigned ID to login." });
    }

    if (role === "doctor") {
      const { name, phone, email, workingAt, specialistIn, workingLocation, password } = req.body;

      if (!password || password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
      }

      const existingDoctor = isDatabaseConnected()
        ? await Doctor.findOne({ $or: [{ phone }, { email }] })
        : findDoctorByPhone(phone);

      if (existingDoctor) {
        return res.status(400).json({ message: "Doctor already exists" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const doctor = isDatabaseConnected()
        ? await Doctor.create({
            name,
            phone,
            email,
            workingAt,
            specialistIn,
            workingLocation,
            specialization: specialistIn,
            password: hashedPassword
          })
        : createInMemoryDoctor({
            name,
            phone,
            email,
            workingAt,
            specialistIn,
            workingLocation,
            password: hashedPassword
          });

      const { password: _, ...safeDoctor } = doctor.toObject ? doctor.toObject() : doctor;

      return res.status(201).json({ message: "Signup successful", doctor: safeDoctor });
    }

    const { name, phone, address, age } = req.body;

    const existing = isDatabaseConnected()
      ? await Patient.findOne({ phone })
      : findPatientByPhone(phone);

    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const patient = isDatabaseConnected()
      ? await Patient.create({
          name,
          phone,
          address,
          age
        })
      : createInMemoryPatient({ name, phone, address, age });

    res.status(201).json({ message: "Signup successful", patient });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { role } = req.params;

    if (role === "asha") {
      const { ashaId } = req.body;

      if (!/^\d{6}$/.test(String(ashaId || ""))) {
        return res.status(400).json({ message: "ASHA ID must be a 6-digit number" });
      }

      const ashaWorker = ashaWorkers.find((worker) => worker.id === String(ashaId));
      if (!ashaWorker) {
        return res.status(404).json({ message: "ASHA worker not found for this ID" });
      }

      const token = jwt.sign(
        { role: "asha", id: ashaWorker.id },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE }
      );

      return res.json({
        message: "Login successful",
        token,
        ashaWorker
      });
    }

    if (role === "doctor") {
      const { phone, password } = req.body;

      if (!phone || !password) {
        return res.status(400).json({ message: "Phone and password are required" });
      }

      const doctor = isDatabaseConnected()
        ? await Doctor.findOne({ phone })
        : findDoctorByPhone(phone);

      if (!doctor) {
        return res.status(404).json({ message: "Doctor not found" });
      }

      const passwordMatch = await bcrypt.compare(password, doctor.password);
      if (!passwordMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const token = jwt.sign(
        { role: "doctor", id: doctor._id },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE }
      );

      const { password: _, ...safeDoctor } = doctor.toObject ? doctor.toObject() : doctor;

      return res.json({
        message: "Login successful",
        token,
        doctor: safeDoctor
      });
    }

    const { phone } = req.body;

    const patient = isDatabaseConnected()
      ? await Patient.findOne({ phone })
      : findPatientByPhone(phone);

    if (!patient) {
      return res.status(404).json({ message: "User not found" });
    }

    const token = jwt.sign(
      { role: "patient", id: patient._id },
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