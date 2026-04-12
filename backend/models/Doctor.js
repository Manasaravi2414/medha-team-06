import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    unique: true,
    required: true
  },

  email: {
    type: String,
    unique: true,
    required: true
  },

  password: {
    type: String,
    required: true
  },

  workingAt: {
    type: String,
    required: true
  },

  specialistIn: {
    type: String,
    required: true
  },

  workingLocation: {
    type: String,
    required: true
  },

  specialization: {
    type: String,
    default: "General"
  },

  experience: {
    type: Number, // in years
    default: 0
  },

  patients: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient"
    }
  ],

  availability: {
    isAvailable: {
      type: Boolean,
      default: true
    },
    timings: {
      type: String, // e.g. "10AM - 5PM"
      default: "Not Set"
    }
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Doctor = mongoose.model("Doctor", doctorSchema);

export default Doctor;