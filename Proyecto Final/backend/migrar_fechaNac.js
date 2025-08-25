const mongoose = require('mongoose');

const MONGO_URL = 'mongodb://mongo_hotel:27017/hotel';

async function migrateFechaNac() {
  await mongoose.connect(MONGO_URL);
  const Huesped = mongoose.connection.collection('huespedes');
  const result = await Huesped.updateMany(
    { fechaNac: { $exists: true } },
    { $rename: { 'fechaNac': 'fechaNacimiento' } }
  );
  console.log(`Migrados: ${result.modifiedCount}`);
  await mongoose.disconnect();
}

migrateFechaNac();
