class UsuariosController {
    constructor() {
        this.url = '/usuarios';
    }

    inicializar() {
        const iniciar = () => {
            const formulario = document.getElementById('form_usuario');

            if (formulario) {
                formulario.addEventListener('submit', (evento) => this.guardar(evento));
            }

            this.listar();
        };

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', iniciar);
        } else {
            iniciar();
        }
    }

    async listar(filtro = '') {
        const tbody = document.getElementById('tabla_usuarios_body');
        if (!tbody) return;

        try {
            const respuesta = await fetch(this.url);
            if (!respuesta.ok) throw new Error('No se pudieron consultar los usuarios');

            let usuarios = await respuesta.json();
            const texto = filtro.trim().toLowerCase();

            if (texto) {
                usuarios = usuarios.filter((usuario) => [usuario.id, usuario.nombre, usuario.correo, usuario.rol, usuario.estado]
                    .some((valor) => String(valor || '').toLowerCase().includes(texto)));
            }

            tbody.innerHTML = '';

            if (usuarios.length === 0) {
                this.mostrarMensaje(tbody, 'No hay usuarios registrados.', '#888');
                return;
            }

            usuarios.forEach((usuario) => {
                const fila = document.createElement('tr');
                [usuario.id, usuario.nombre, usuario.correo, usuario.rol, usuario.estado].forEach((valor, indice) => {
                    const celda = document.createElement('td');
                    celda.textContent = valor ?? '';

                    if (indice === 0) {
                        const id = document.createElement('strong');
                        id.textContent = celda.textContent;
                        celda.textContent = '';
                        celda.appendChild(id);
                    }

                    fila.appendChild(celda);
                });

                const acciones = document.createElement('td');
                const editar = document.createElement('button');
                editar.type = 'button';
                editar.className = 'btn_action_edit';
                editar.innerHTML = '<i class="far fa-edit"></i> Editar';
                editar.addEventListener('click', () => this.editar(usuario.id));

                const eliminar = document.createElement('button');
                eliminar.type = 'button';
                eliminar.className = 'btn_action_delete';
                eliminar.innerHTML = '<i class="far fa-trash-alt"></i> Eliminar';
                eliminar.addEventListener('click', () => this.eliminar(usuario.id));

                acciones.appendChild(editar);
                acciones.appendChild(eliminar);
                fila.appendChild(acciones);
                tbody.appendChild(fila);
            });
        } catch (error) {
            console.error('Error al cargar usuarios:', error);
            tbody.innerHTML = '';
            this.mostrarMensaje(tbody, 'Error al cargar los usuarios.', 'red');
        }
    }

    mostrarMensaje(tbody, mensaje, color) {
        const fila = document.createElement('tr');
        const celda = document.createElement('td');
        celda.colSpan = 6;
        celda.textContent = mensaje;
        celda.style.textAlign = 'center';
        celda.style.color = color;
        celda.style.padding = '20px';
        fila.appendChild(celda);
        tbody.appendChild(fila);
    }

    abrirModalNuevo(preservarFormulario = false) {
        if (!preservarFormulario) this.limpiarFormulario();
        document.getElementById('modal_usuario').style.display = 'flex';
    }

    cerrarModal() {
        document.getElementById('modal_usuario').style.display = 'none';
        this.limpiarFormulario();
    }

    async guardar(evento) {
        evento.preventDefault();
        const id = document.getElementById('usuario_id').value;
        const usuario = {
            nombre: document.getElementById('usuario_nombre').value.trim(),
            correo: document.getElementById('usuario_correo').value.trim(),
            rol: document.getElementById('usuario_rol').value,
            estado: document.getElementById('usuario_estado').value
        };

        try {
            const respuesta = await fetch(id ? `${this.url}/${id}` : this.url, {
                method: id ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(usuario)
            });

            if (!respuesta.ok) {
                const error = await respuesta.json();
                throw new Error(error.mensaje || 'No se pudo guardar el usuario');
            }

            this.cerrarModal();
            await this.listar();
        } catch (error) {
            console.error('Error al guardar usuario:', error);
            alert(`Error al guardar el usuario: ${error.message}`);
        }
    }

    async editar(id) {
        try {
            const respuesta = await fetch(`${this.url}/${id}`);
            if (!respuesta.ok) throw new Error('No se pudo consultar el usuario');

            const usuario = await respuesta.json();
            document.getElementById('usuario_id').value = usuario.id;
            document.getElementById('usuario_nombre').value = usuario.nombre;
            document.getElementById('usuario_correo').value = usuario.correo;
            document.getElementById('usuario_rol').value = usuario.rol;
            document.getElementById('usuario_estado').value = usuario.estado;
            document.getElementById('modal_titulo').textContent = 'Editar Usuario';
            this.abrirModalNuevo(true);
        } catch (error) {
            console.error('Error al consultar usuario:', error);
            alert('Error al consultar el usuario.');
        }
    }

    async eliminar(id) {
        if (!confirm('¿Estás seguro de eliminar este usuario?')) return;

        try {
            const respuesta = await fetch(`${this.url}/${id}`, { method: 'DELETE' });
            if (!respuesta.ok) {
                const error = await respuesta.json();
                throw new Error(error.mensaje || 'No se pudo eliminar el usuario');
            }
            await this.listar();
        } catch (error) {
            console.error('Error al eliminar usuario:', error);
            alert(`Error al eliminar el usuario: ${error.message}`);
        }
    }

    filtrar() {
        const buscador = document.getElementById('buscador_usuarios');
        this.listar(buscador ? buscador.value : '');
    }

    limpiarFormulario() {
        const formulario = document.getElementById('form_usuario');
        const id = document.getElementById('usuario_id');
        const titulo = document.getElementById('modal_titulo');
        if (formulario) formulario.reset();
        if (id) id.value = '';
        if (titulo) titulo.textContent = 'Nuevo Usuario';
    }
}

const controladorUsuarios = new UsuariosController();

if (typeof window !== 'undefined') {
    window.controladorUsuarios = controladorUsuarios;
    controladorUsuarios.inicializar();
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { UsuariosController };
}
