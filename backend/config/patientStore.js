const inMemoryPatients = [];

export const findPatientByPhone = (phone) => inMemoryPatients.find((patient) => patient.phone === phone) || null;

export const createInMemoryPatient = ({ name, phone, address, age }) => {
  const now = new Date().toISOString();
  const patient = {
    _id: `mem_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    name,
    phone,
    address,
    age,
    createdAt: now,
    updatedAt: now,
    __v: 0
  };

  inMemoryPatients.push(patient);
  return patient;
};

export const getAllInMemoryPatients = () => [...inMemoryPatients];