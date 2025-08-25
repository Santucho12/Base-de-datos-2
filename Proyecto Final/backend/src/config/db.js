const mongoose = require('mongoose');

const connectDB = async () => {
  console.log('Intentando conectar a MongoDB con URI:', process.env.MONGODB_URI);
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Conectado a MongoDB');
  } catch (error) {
    console.error('❌ Error al conectar a MongoDB:', error);
    console.error('Stack:', error.stack);
    console.error('Variables de entorno:', process.env);
    setTimeout(() => process.exit(1), 5000); // Espera 5 segundos para ver el error en logs
  }
};

module.exports = { connectDB };