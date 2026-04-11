# SwasthyaNet AI - Dashboard Architecture Documentation

## Overview

This document describes the frontend and backend architecture for the
three main dashboards: 1. Patient Dashboard 2. Doctor Dashboard 3. ASHA
Worker Dashboard

------------------------------------------------------------------------

## 1. Patient Dashboard

### Frontend (React.js)

Features: - Login / Signup - Symptom Input Form - Risk Result Display -
Appointment Booking - Chatbot Interface - Reports Viewer - Emergency
Button

Responsibilities: - Collect user input - Display predictions - Interact
with chatbot - Trigger emergency services

------------------------------------------------------------------------

### Backend (Node.js + Express)

APIs: - POST /api/patient/symptoms - GET /api/patient/risk - POST
/api/patient/appointment - GET /api/patient/reports - POST
/api/patient/emergency

Responsibilities: - Handle requests - Call ML services - Store patient
data - Manage appointments

------------------------------------------------------------------------

## 2. Doctor Dashboard

### Frontend (React.js)

Features: - Patient List - Patient Details - Report Viewer -
Prescription Form - Call Interface

Responsibilities: - View patient data - Add prescriptions - Conduct
consultations

------------------------------------------------------------------------

### Backend (Node.js + Express)

APIs: - GET /api/doctor/patients - GET /api/doctor/patient/:id - POST
/api/doctor/prescription - POST /api/doctor/report

Responsibilities: - Manage doctor-patient mapping - Store reports -
Notify users

------------------------------------------------------------------------

## 3. ASHA Worker Dashboard

### Frontend (React.js)

Features: - Assigned Patients List - Patient Details - Update Health
Status - Alerts Panel

Responsibilities: - Monitor patients - Update conditions - View alerts

------------------------------------------------------------------------

### Backend (Node.js + Express)

APIs: - GET /api/asha/patients - GET /api/asha/patient/:id - POST
/api/asha/update - GET /api/asha/alerts

Responsibilities: - Assign patients - Track updates - Trigger ML
analysis

------------------------------------------------------------------------

## ML Integration

APIs: - POST /ml/predict - POST /ml/progress - POST /ml/chatbot

------------------------------------------------------------------------

## System Flow

Patient → Backend → ML → Backend → Doctor/ASHA

------------------------------------------------------------------------

## Conclusion

The system is modular, scalable, and designed for real-time healthcare
decision-making.
