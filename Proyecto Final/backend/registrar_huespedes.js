const axios = require('axios');

const URL = 'http://backend_hotel:4000/api/v1/huespedes';

async function registrarHuespedes() {
  for (let i = 1; i <= 32; i++) {
    const huesped = {
      nombre: `Huesped${i}`,
      apellido: 'Test',
      documento: `DOC${i}`,
      telefono: `12345678${i}`,
      email: `huesped${i}@test.com`
    };
    try {
      const res = await axios.post(URL, huesped);
      console.log(`Registrado: ${res.data.nombre}`);
    } catch (err) {
      console.error(`Error en Huesped${i}:`, err.response?.data || err.message);
    }
  }
}

registrarHuespedes();
