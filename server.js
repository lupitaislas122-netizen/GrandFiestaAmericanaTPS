const express = require('express');
const path = require('path');
const cors = require('cors');

const { DestinoDAO } = require('./model/DestinoDAO');
const { ServicioDAO } = require('./model/ServicioDAO');
const { HotelDAO } = require('./model/hotel.dao');
const { HabitacionDAO } = require('./model/HabitacionDAO');
const { UsuarioDAO } = require('./model/UsuarioDAO');
const { EmpleadoDAO } = require('./model/EmpleadoDAO');
const { AuditoriaDAO } = require('./model/AuditoriaDAO');
const { TransaccionDAO } = require('./model/TransaccionDAO');
const { ConsultaDAO } = require('./model/ConsultaDAO');
const { normalizarIdLugar } = require('./model/transaccionUtils');
const Hotel = require('./model/hotel.model');
const HabitacionModel = require('./model/HabitacionModel');
const UsuarioModel = require('./model/UsuarioModel');
const EmpleadoModel = require('./model/EmpleadoModel');
const TransaccionModel = require('./model/TransaccionModel');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'view')));
app.use(express.static(__dirname));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'view', 'index.html'));
});

const destinoDAO = new DestinoDAO();
const servicioDAO = new ServicioDAO();
const hotelDAO = new HotelDAO();
const habitacionDAO = new HabitacionDAO();
const usuarioDAO = new UsuarioDAO();
const empleadoDAO = new EmpleadoDAO();
const auditoriaDAO = new AuditoriaDAO();
const transaccionDAO = new TransaccionDAO();
const consultaDAO = new ConsultaDAO();


// ========================================
// CRUD DE DESTINOS
// ========================================

app.get('/destinos', async (req, res) => {
    try {
        console.log('GET /destinos iniciado');

        const destinos = await destinoDAO.listarTodos();

        console.log('GET /destinos ok', destinos);

        res.json(destinos || []);

    } catch (error) {
        console.error(
            'Error GET /destinos:',
            error.stack || error.message
        );

        res.status(500).json({
            mensaje: error.message || 'Error al consultar destinos'
        });
    }
});

app.get('/destinos/:id', async (req, res) => {
    try {
        const destino = await destinoDAO.obtenerPorId(req.params.id);

        if (!destino) {
            return res.status(404).json({ mensaje: 'Destino no encontrado' });
        }

        res.json(destino);
    } catch (error) {
        console.error('Error GET /destinos/:id:', error);
        res.status(500).json({ mensaje: error.message || 'Error al consultar el destino' });
    }
});

app.post('/destinos', async (req, res) => {
    try {
        const destino = await destinoDAO.insertar(req.body);

        res.status(201).json(destino);

    } catch (error) {
        console.error('Error POST /destinos:', error);

        res.status(500).json({
            mensaje: error.message || 'Error al crear destino'
        });
    }
});


app.put('/destinos/:id', async (req, res) => {
    try {
        const destino = {
            id: req.params.id,
            ...req.body
        };

        await destinoDAO.actualizar(destino);

        res.json({
            ok: true
        });

    } catch (error) {
        console.error(
            'Error PUT /destinos/:id:',
            error
        );

        res.status(500).json({
            mensaje: error.message || 'Error al actualizar destino'
        });
    }
});


app.delete('/destinos/:id', async (req, res) => {
    try {
        await destinoDAO.eliminar(req.params.id);

        res.json({
            ok: true
        });

    } catch (error) {
        console.error(
            'Error DELETE /destinos/:id:',
            error
        );

        res.status(500).json({
            mensaje: error.message || 'Error al eliminar destino'
        });
    }
});


// ========================================
// CRUD DE SERVICIOS
// ========================================

app.get('/servicios', async (req, res) => {
    try {
        console.log('GET /servicios iniciado');

        const servicios = await servicioDAO.listarTodos();

        console.log('GET /servicios ok', servicios);

        res.json(servicios || []);

    } catch (error) {
        console.error(
            'Error GET /servicios:',
            error.stack || error.message
        );

        res.status(500).json({
            mensaje: error.message || 'Error al consultar servicios'
        });
    }
});

app.get('/servicios/:id', async (req, res) => {
    try {
        const servicio = await servicioDAO.obtenerPorId(req.params.id);

        if (!servicio) {
            return res.status(404).json({ mensaje: 'Servicio no encontrado' });
        }

        res.json(servicio);
    } catch (error) {
        console.error('Error GET /servicios/:id:', error);
        res.status(500).json({ mensaje: error.message || 'Error al consultar el servicio' });
    }
});

app.post('/servicios', async (req, res) => {
    try {
        const servicio = await servicioDAO.insertar(req.body);

        res.status(201).json(servicio);

    } catch (error) {
        console.error('Error POST /servicios:', error);

        res.status(500).json({
            mensaje: error.message || 'Error al crear servicio'
        });
    }
});


app.put('/servicios/:id', async (req, res) => {
    try {
        const servicio = {
            id: req.params.id,
            ...req.body
        };

        await servicioDAO.actualizar(servicio);

        res.json({
            ok: true
        });

    } catch (error) {
        console.error(
            'Error PUT /servicios/:id:',
            error
        );

        res.status(500).json({
            mensaje: error.message || 'Error al actualizar servicio'
        });
    }
});


app.delete('/servicios/:id', async (req, res) => {
    try {
        await servicioDAO.eliminar(req.params.id);

        res.json({
            ok: true
        });

    } catch (error) {
        console.error(
            'Error DELETE /servicios/:id:',
            error
        );

        res.status(500).json({
            mensaje: error.message || 'Error al eliminar servicio'
        });
    }
});


// ========================================
// CRUD DE HOTELES
// ========================================

// LISTAR TODOS LOS HOTELES
app.get('/hoteles', async (req, res) => {
    try {
        console.log('GET /hoteles iniciado');

        const hoteles = await hotelDAO.listarTodos();

        console.log('GET /hoteles ok', hoteles);

        res.json(hoteles || []);

    } catch (error) {
        console.error(
            'Error GET /hoteles:',
            error.stack || error.message
        );

        res.status(500).json({
            mensaje: error.message || 'Error al consultar hoteles'
        });
    }
});


// OBTENER UN HOTEL POR ID
app.get('/hoteles/:id', async (req, res) => {
    try {
        const hotel = await hotelDAO.obtenerPorId(
            req.params.id
        );

        if (!hotel) {
            return res.status(404).json({
                mensaje: 'Hotel no encontrado'
            });
        }

        res.json(hotel);

    } catch (error) {
        console.error(
            'Error GET /hoteles/:id:',
            error
        );

        res.status(500).json({
            mensaje: error.message || 'Error al consultar el hotel'
        });
    }
});


// CREAR UN NUEVO HOTEL
app.post('/hoteles', async (req, res) => {
    try {
        const hotel = new Hotel(
            req.body.nombre,
            req.body.ubicacion || req.body.direccion || req.body.destino || '',
            req.body.categoria,
            req.body.habitaciones
        );

        const nuevoHotel = await hotelDAO.insertar(hotel);

        res.status(201).json(nuevoHotel);

    } catch (error) {
        console.error(
            'Error POST /hoteles:',
            error
        );

        res.status(500).json({
            mensaje: error.message || 'Error al crear hotel'
        });
    }
});


// ACTUALIZAR UN HOTEL
app.put('/hoteles/:id', async (req, res) => {
    try {
        const hotel = new Hotel(
            req.body.nombre,
            req.body.ubicacion || req.body.direccion || req.body.destino || '',
            req.body.categoria,
            req.body.habitaciones
        );

        hotel.setIdHotel(req.params.id);

        await hotelDAO.actualizar(hotel);

        res.json({
            ok: true
        });

    } catch (error) {
        console.error(
            'Error PUT /hoteles/:id:',
            error
        );

        res.status(500).json({
            mensaje: error.message || 'Error al actualizar hotel'
        });
    }
});


// ELIMINAR UN HOTEL
app.delete('/hoteles/:id', async (req, res) => {
    try {
        await hotelDAO.eliminar(req.params.id);

        res.json({
            ok: true
        });

    } catch (error) {
        console.error(
            'Error DELETE /hoteles/:id:',
            error
        );

        res.status(500).json({
            mensaje: error.message || 'Error al eliminar hotel'
        });
    }
});


// ========================================
// CRUD DE HABITACIONES
// ========================================

app.get('/habitaciones', async (req, res) => {
    try {
        res.json(await habitacionDAO.listarTodos());
    } catch (error) {
        console.error('Error GET /habitaciones:', error);
        res.status(500).json({ mensaje: error.message || 'Error al consultar habitaciones' });
    }
});

app.get('/habitaciones/:id', async (req, res) => {
    try {
        const habitacion = await habitacionDAO.obtenerPorId(req.params.id);

        if (!habitacion) {
            return res.status(404).json({ mensaje: 'Habitación no encontrada' });
        }

        res.json(habitacion);
    } catch (error) {
        console.error('Error GET /habitaciones/:id:', error);
        res.status(500).json({ mensaje: error.message || 'Error al consultar la habitación' });
    }
});

app.post('/habitaciones', async (req, res) => {
    try {
        const habitacion = new HabitacionModel(
            req.body.numero,
            req.body.tipo,
            req.body.precio,
            req.body.estado,
            req.body.hotel
        );

        res.status(201).json(await habitacionDAO.insertar(habitacion));
    } catch (error) {
        console.error('Error POST /habitaciones:', error);
        res.status(500).json({ mensaje: error.message || 'Error al crear habitación' });
    }
});

app.put('/habitaciones/:id', async (req, res) => {
    try {
        const habitacion = new HabitacionModel(
            req.body.numero,
            req.body.tipo,
            req.body.precio,
            req.body.estado,
            req.body.hotel
        );
        habitacion.setId(req.params.id);
        await habitacionDAO.actualizar(habitacion);
        res.json({ ok: true });
    } catch (error) {
        console.error('Error PUT /habitaciones/:id:', error);
        res.status(500).json({ mensaje: error.message || 'Error al actualizar habitación' });
    }
});

app.delete('/habitaciones/:id', async (req, res) => {
    try {
        await habitacionDAO.eliminar(req.params.id);
        res.json({ ok: true });
    } catch (error) {
        console.error('Error DELETE /habitaciones/:id:', error);
        res.status(500).json({ mensaje: error.message || 'Error al eliminar habitación' });
    }
});


// ========================================
// CRUD DE USUARIOS
// ========================================

app.get('/usuarios', async (req, res) => {
    try {
        res.json(await usuarioDAO.listarTodos());
    } catch (error) {
        console.error('Error GET /usuarios:', error);
        res.status(500).json({ mensaje: error.message || 'Error al consultar usuarios' });
    }
});

app.get('/usuarios/:id', async (req, res) => {
    try {
        const usuario = await usuarioDAO.obtenerPorId(req.params.id);

        if (!usuario) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }

        res.json(usuario);
    } catch (error) {
        console.error('Error GET /usuarios/:id:', error);
        res.status(500).json({ mensaje: error.message || 'Error al consultar el usuario' });
    }
});

app.post('/usuarios', async (req, res) => {
    try {
        const usuario = new UsuarioModel(
            req.body.nombre,
            req.body.correo,
            req.body.rol,
            req.body.estado
        );

        res.status(201).json(await usuarioDAO.insertar(usuario));
    } catch (error) {
        console.error('Error POST /usuarios:', error);
        res.status(500).json({ mensaje: error.message || 'Error al crear usuario' });
    }
});

app.put('/usuarios/:id', async (req, res) => {
    try {
        const usuario = new UsuarioModel(
            req.body.nombre,
            req.body.correo,
            req.body.rol,
            req.body.estado
        );
        usuario.setId(req.params.id);
        await usuarioDAO.actualizar(usuario);
        res.json({ ok: true });
    } catch (error) {
        console.error('Error PUT /usuarios/:id:', error);
        res.status(500).json({ mensaje: error.message || 'Error al actualizar usuario' });
    }
});

app.delete('/usuarios/:id', async (req, res) => {
    try {
        await usuarioDAO.eliminar(req.params.id);
        res.json({ ok: true });
    } catch (error) {
        console.error('Error DELETE /usuarios/:id:', error);
        res.status(500).json({ mensaje: error.message || 'Error al eliminar usuario' });
    }
});


// ========================================
// CRUD DE EMPLEADOS
// ========================================

app.get('/empleados', async (req, res) => {
    try {
        res.json(await empleadoDAO.listarTodos());
    } catch (error) {
        console.error('Error GET /empleados:', error);
        res.status(500).json({ mensaje: error.message || 'Error al consultar empleados' });
    }
});

app.get('/empleados/:id', async (req, res) => {
    try {
        const empleado = await empleadoDAO.obtenerPorId(req.params.id);

        if (!empleado) {
            return res.status(404).json({ mensaje: 'Empleado no encontrado' });
        }

        res.json(empleado);
    } catch (error) {
        console.error('Error GET /empleados/:id:', error);
        res.status(500).json({ mensaje: error.message || 'Error al consultar el empleado' });
    }
});

app.post('/empleados', async (req, res) => {
    try {
        const empleado = new EmpleadoModel(
            req.body.nombre,
            req.body.puesto,
            req.body.correo,
            req.body.estado
        );

        res.status(201).json(await empleadoDAO.insertar(empleado));
    } catch (error) {
        console.error('Error POST /empleados:', error);
        res.status(500).json({ mensaje: error.message || 'Error al crear empleado' });
    }
});

app.put('/empleados/:id', async (req, res) => {
    try {
        const empleado = new EmpleadoModel(
            req.body.nombre,
            req.body.puesto,
            req.body.correo,
            req.body.estado
        );
        empleado.setId(req.params.id);
        await empleadoDAO.actualizar(empleado);
        res.json({ ok: true });
    } catch (error) {
        console.error('Error PUT /empleados/:id:', error);
        res.status(500).json({ mensaje: error.message || 'Error al actualizar empleado' });
    }
});

app.delete('/empleados/:id', async (req, res) => {
    try {
        await empleadoDAO.eliminar(req.params.id);
        res.json({ ok: true });
    } catch (error) {
        console.error('Error DELETE /empleados/:id:', error);
        res.status(500).json({ mensaje: error.message || 'Error al eliminar empleado' });
    }
});


// ========================================
// CONSULTA DE AUDITORÍA
// ========================================

app.get('/auditoria', async (req, res) => {
    try {
        res.json(await auditoriaDAO.listarTodos());
    } catch (error) {
        console.error('Error GET /auditoria:', error);
        res.status(500).json({ mensaje: error.message || 'Error al consultar la auditoría' });
    }
});


// ========================================
// CRUD DE TRANSACCIONES / RESERVACIONES
// ========================================

app.get('/reservaciones', async (req, res) => {
    try {
        res.json(await transaccionDAO.listarTodos());
    } catch (error) {
        console.error('Error GET /reservaciones:', error);
        res.status(500).json({ mensaje: error.message || 'Error al consultar reservaciones' });
    }
});

app.get('/reservaciones/:id', async (req, res) => {
    try {
        const reserva = await transaccionDAO.obtenerPorId(req.params.id);

        if (!reserva) {
            return res.status(404).json({ mensaje: 'Reservación no encontrada' });
        }

        res.json(reserva);
    } catch (error) {
        console.error('Error GET /reservaciones/:id:', error);
        res.status(500).json({ mensaje: error.message || 'Error al consultar la reservación' });
    }
});

app.post('/reservaciones', async (req, res) => {
    try {
        const hotelId = Number(req.body.idHotel);
        const destinoId = req.body.idLugar;

        if (!hotelId || !destinoId) {
            return res.status(400).json({ mensaje: 'Selecciona un hotel y un destino válidos.' });
        }

        const hotelExiste = await hotelDAO.obtenerPorId(hotelId);
        const destinoExiste = await destinoDAO.obtenerPorId(String(destinoId));

        if (!hotelExiste) {
            return res.status(400).json({ mensaje: 'El hotel seleccionado no existe en la base de datos.' });
        }

        if (!destinoExiste) {
            return res.status(400).json({ mensaje: 'El destino seleccionado no existe en la base de datos.' });
        }

        const reserva = new TransaccionModel(
            req.body.nombreCliente,
            req.body.fechaEntrada,
            req.body.fechaSalida,
            req.body.numeroPersonas,
            hotelId,
            normalizarIdLugar(destinoId),
            req.body.destinoReferencia
        );

        res.status(201).json(await transaccionDAO.insertar(reserva));
    } catch (error) {
        console.error('Error POST /reservaciones:', error);
        res.status(500).json({ mensaje: error.message || 'Error al crear la reservación' });
    }
});

app.put('/reservaciones/:id', async (req, res) => {
    try {
        const hotelId = Number(req.body.idHotel);
        const destinoId = req.body.idLugar;

        if (!hotelId || !destinoId) {
            return res.status(400).json({ mensaje: 'Selecciona un hotel y un destino válidos.' });
        }

        const hotelExiste = await hotelDAO.obtenerPorId(hotelId);
        const destinoExiste = await destinoDAO.obtenerPorId(String(destinoId));

        if (!hotelExiste) {
            return res.status(400).json({ mensaje: 'El hotel seleccionado no existe en la base de datos.' });
        }

        if (!destinoExiste) {
            return res.status(400).json({ mensaje: 'El destino seleccionado no existe en la base de datos.' });
        }

        const reserva = new TransaccionModel(
            req.body.nombreCliente,
            req.body.fechaEntrada,
            req.body.fechaSalida,
            req.body.numeroPersonas,
            hotelId,
            normalizarIdLugar(destinoId),
            req.body.destinoReferencia
        );
        reserva.setId(req.params.id);
        await transaccionDAO.actualizar(reserva);
        res.json({ ok: true });
    } catch (error) {
        console.error('Error PUT /reservaciones/:id:', error);
        res.status(500).json({ mensaje: error.message || 'Error al actualizar la reservación' });
    }
});

app.delete('/reservaciones/:id', async (req, res) => {
    try {
        await transaccionDAO.eliminar(req.params.id);
        res.json({ ok: true });
    } catch (error) {
        console.error('Error DELETE /reservaciones/:id:', error);
        res.status(500).json({ mensaje: error.message || 'Error al eliminar la reservación' });
    }
});


// ========================================
// CONSULTA GENERAL
// ========================================

app.get('/consulta', async (req, res) => {
    try {
        res.json(await consultaDAO.listarTodos());
    } catch (error) {
        console.error('Error GET /consulta:', error);
        res.status(500).json({ mensaje: error.message || 'Error al realizar la consulta' });
    }
});


const server = app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});

server.on('error', (error) => {
    console.error('Error al iniciar el servidor:', error);
    process.exit(1);
});