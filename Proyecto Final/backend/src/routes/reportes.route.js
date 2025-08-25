const express = require('express');
const router = express.Router();
const Huesped = require('../models/huesped.model');
const Habitacion = require('../models/habitacion.model');
const Reserva = require('../models/reserva.model');

router.get('/', async (req, res) => {
  try {
    const habitaciones = await Habitacion.countDocuments();
    const huespedes = await Huesped.countDocuments();
    const reservas = await Reserva.countDocuments();

    // Habitacion más reservada
    const popularHabitacion = await Reserva.aggregate([
      { $group: { _id: '$habitacion', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]);
    let habitacionPopular = null;
    if (popularHabitacion.length > 0) {
      const hab = await Habitacion.findById(popularHabitacion[0]._id);
      habitacionPopular = hab ? hab.nombre || hab.numero : null;
    }

    // Huesped con más reservas
    const popularHuesped = await Reserva.aggregate([
      { $group: { _id: '$huesped', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]);
    let huespedPopular = null;
    if (popularHuesped.length > 0) {
      const h = await Huesped.findById(popularHuesped[0]._id);
      huespedPopular = h ? h.nombre + ' ' + h.apellido : null;
    }

    res.json({
      habitaciones,
      huespedes,
      reservas,
      habitacionPopular,
      huespedPopular
    });
  } catch (err) {
    console.error('Error en /api/v1/reportes:', err);
    res.status(500).json({ error: 'No se pudieron obtener los reportes.' });
  }
});

module.exports = router;
