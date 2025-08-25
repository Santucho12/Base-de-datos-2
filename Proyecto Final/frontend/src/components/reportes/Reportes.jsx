import React from 'react';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { Chart, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement } from 'chart.js';
Chart.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement);
import './Reportes.css';

const reportesFicticios = [
  {
    titulo: 'Ocupación mensual',
    valor: '85%',
    descripcion: 'Porcentaje de habitaciones ocupadas en el último mes.'
  },
  {
    titulo: 'Reservas totales',
    valor: '120',
    descripcion: 'Cantidad de reservas realizadas este mes.'
  },
  {
    titulo: 'Huéspedes recurrentes',
    valor: '35',
    descripcion: 'Clientes que han reservado más de una vez.'
  },
  {
    titulo: 'Habitación más reservada',
    valor: 'Suite Deluxe',
    descripcion: 'La habitación con mayor cantidad de reservas.'
  },
  {
    titulo: 'Ingreso mensual',
    valor: '$45,000',
    descripcion: 'Total de ingresos generados en el último mes.'
  }
];


const datosBarra = {
  labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'],
  datasets: [
    {
      label: 'Reservas por mes',
      data: [20, 35, 40, 55, 60, 75],
      backgroundColor: '#1976d2',
    },
  ],
};

const datosDona = {
  labels: ['Suite', 'Doble', 'Individual'],
  datasets: [
    {
      label: 'Ocupación por tipo de habitación',
      data: [12, 19, 7],
      backgroundColor: ['#1976d2', '#90caf9', '#e3f2fd'],
    },
  ],
};

const datosLinea = {
  labels: ['Semana 1', 'Semana 2', 'Semana 3', 'Semana 4'],
  datasets: [
    {
      label: 'Ingresos semanales',
      data: [8000, 12000, 10000, 15000],
      borderColor: '#1976d2',
      backgroundColor: '#e3f2fd',
      fill: true,
    },
  ],
};

const Reportes = () => (
  <div className="reportes-container">
    <h2>Reportes y Estadísticas</h2>
    <div className="graficos-reportes" style={{display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '2rem'}}>
      <div style={{width: '350px', background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px #1976d233', padding: '1rem'}}>
        <h4 style={{textAlign: 'center', color: '#1976d2'}}>Reservas por mes</h4>
        <Bar data={datosBarra} />
      </div>
      <div style={{width: '350px', background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px #1976d233', padding: '1rem'}}>
        <h4 style={{textAlign: 'center', color: '#1976d2'}}>Ocupación por tipo de habitación</h4>
        <Doughnut data={datosDona} />
      </div>
      <div style={{width: '350px', background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px #1976d233', padding: '1rem'}}>
        <h4 style={{textAlign: 'center', color: '#1976d2'}}>Ingresos semanales</h4>
        <Line data={datosLinea} />
      </div>
    </div>
    <div className="reportes-list">
      {reportesFicticios.map((reporte, idx) => (
        <div className="reporte-card" key={idx}>
          <h3 style={{color: '#1976d2'}}>{reporte.titulo}</h3>
          <p className="valor" style={{color: '#1976d2', fontWeight: '900', WebkitTextStroke: '1px #1976d2'}}>{reporte.valor}</p>
          <p className="descripcion">{reporte.descripcion}</p>
        </div>
      ))}
    </div>
  </div>
);

export default Reportes;
