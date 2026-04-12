import Patient from "../models/Patient.js";
import { isDatabaseConnected } from "../config/db.js";
import { createInMemoryPatient, getAllInMemoryPatients } from "../config/patientStore.js";

export const createPatient = async (req, res) => {
  try {
    const patient = isDatabaseConnected()
      ? await Patient.create(req.body)
      : createInMemoryPatient(req.body);

    res.status(201).json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPatients = async (req, res) => {
  try {
    const patients = isDatabaseConnected()
      ? await Patient.find()
      : getAllInMemoryPatients();

    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};