const axios = require('axios');

const URL = 'http://backend_hotel:4000/api/v1/huespedes';

const nombres = [
  'Juan', 'María', 'Carlos', 'Ana', 'Luis', 'Lucía', 'Pedro', 'Sofía', 'Miguel', 'Valentina',
  'Javier', 'Camila', 'Diego', 'Paula', 'Andrés', 'Martina', 'Fernando', 'Isabella', 'Ricardo', 'Gabriela',
  'Manuel', 'Antonella', 'Sebastián', 'Julieta', 'Ramiro', 'Agustina', 'Matías', 'Bianca', 'Emiliano', 'Renata',
  'Facundo', 'Mía'
];
const apellidos = [
  'García', 'Rodríguez', 'López', 'Martínez', 'González', 'Pérez', 'Sánchez', 'Ramírez', 'Torres', 'Flores',
  'Rivera', 'Gómez', 'Díaz', 'Vargas', 'Castro', 'Romero', 'Suárez', 'Molina', 'Silva', 'Ortega',
  'Ramos', 'Cruz', 'Herrera', 'Jiménez', 'Morales', 'Navarro', 'Rojas', 'Sosa', 'Vega', 'Méndez',
  'Ferrari', 'Luna'
];

function randomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
    .toISOString().split('T')[0];
}

async function registrarHuespedes() {
  for (let i = 0; i < 32; i++) {
    const nombre = nombres[i % nombres.length];
    const apellido = apellidos[i % apellidos.length];
    const email = `${nombre.toLowerCase()}.${apellido.toLowerCase()}${i+1}@mail.com`;
    const telefono = `11${Math.floor(10000000 + Math.random() * 89999999)}`;
    const documento = `${Math.floor(20000000 + Math.random() * 39999999)}`;
    const fechaNacimiento = randomDate(new Date(1980, 0, 1), new Date(2010, 11, 31));
    const huesped = {
      nombre,
      apellido,
      email,
      telefono,
      documento,
      fechaNacimiento
    };
    try {
      const res = await axios.post(URL, huesped);
      console.log(`Registrado: ${res.data.nombre} ${res.data.apellido}`);
    } catch (err) {
      console.error(`Error en ${nombre} ${apellido}:`, err.response?.data || err.message);
    }
  }
}

registrarHuespedes();
