# Sistema de Reserva de Hoteles

Este proyecto es un sistema completo de reservas de hoteles desarrollado con Node.js, Express, React y MongoDB, y orquestado con Docker Compose para facilitar el despliegue y la ejecución de todos los servicios.

## Estructura del Proyecto

```
hotel-reservas/
├── backend/        # API REST con Express y MongoDB
├── frontend/       # Aplicación web en React + Vite
├── database/       # Scripts de inicialización de la base de datos
├── docker-compose.yml
└── README.md
```

## Tecnologías Utilizadas
- **Backend:** Node.js, Express, Mongoose
- **Frontend:** React, Vite, Axios
- **Base de datos:** MongoDB
- **Orquestación:** Docker, Docker Compose

## Requisitos Previos
- [Docker](https://www.docker.com/products/docker-desktop)
- [Docker Compose](https://docs.docker.com/compose/)

## Instalación y Ejecución

1. **Clona el repositorio:**
   ```sh
git clone <url-del-repositorio>
cd hotel-reservas
   ```

2. **Inicia todos los servicios:**
   ```sh
docker-compose up --build
   ```
   Esto levantará los siguientes servicios:
   - **MongoDB** en el puerto `27017`
   - **Backend** en el puerto `4000`
   - **Frontend** en el puerto `5173`

3. **Accede a la aplicación:**
   - Frontend: [http://localhost:5173](http://localhost:5173)
   - API Backend: [http://localhost:4000/api/v1](http://localhost:4000/api/v1)

## Variables de Entorno

- El backend utiliza la variable `MONGODB_URI` para conectarse a la base de datos MongoDB. Esta variable está definida en el archivo `.env` y en el `docker-compose.yml`:
  ```env
  MONGODB_URI=mongodb://mongo:27017/hotel
  ```

## Estructura de Carpetas

### Backend (`/backend`)
- `src/models/`: Modelos de Mongoose (Habitación, Huésped, Reserva)
- `src/controllers/`: Lógica de negocio y controladores de rutas
- `src/routes/`: Definición de rutas API REST
- `src/middlewares/`: Middlewares de autenticación y manejo de errores
- `src/config/db.js`: Conexión a MongoDB

### Frontend (`/frontend`)
- `src/components/`: Componentes React para habitaciones, huéspedes y reservas
- `src/api.js`: Configuración de Axios para llamadas a la API
- `vite.config.js`: Proxy para redirigir llamadas API al backend

## Comandos Útiles

- **Levantar servicios:**
  ```sh
docker-compose up --build
  ```
- **Detener servicios:**
  ```sh
docker-compose down
  ```
- **Ver logs de un servicio:**
  ```sh
docker-compose logs backend
  docker-compose logs frontend
  docker-compose logs mongo
  ```

## Notas
- El sistema está preparado para desarrollo local y pruebas rápidas.
- Si modificas el código fuente, reinicia el servicio correspondiente para aplicar los cambios.
- El frontend utiliza un proxy para evitar problemas de CORS.

## Autores
- [Tu Nombre]

---
¡Listo! Ahora puedes gestionar reservas de hotel de manera sencilla y eficiente.
