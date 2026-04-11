import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
  name: String,
  phone: { type: String, unique: true },
  address: String,
  age: Number,
});

const Patient = mongoose.model("Patient", patientSchema);

export default Patient;