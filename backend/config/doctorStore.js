const inMemoryDoctors = [];

export const findDoctorByPhone = (phone) => inMemoryDoctors.find((doctor) => doctor.phone === phone) || null;

export const createInMemoryDoctor = ({ name, phone, workingAt, specialistIn, workingLocation, password }) => {
  const now = new Date().toISOString();
  const doctor = {
    _id: `doc_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    name,
    phone,
    workingAt,
    specialistIn,
    workingLocation,
    password,
    createdAt: now,
    updatedAt: now,
    __v: 0
  };

  inMemoryDoctors.push(doctor);
  return doctor;
};
