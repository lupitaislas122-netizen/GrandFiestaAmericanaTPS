class AuditoriaController {
    constructor() {
        this.url = '/auditoria';
    }

    inicializar() {
        const iniciar = () => this.listar();

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', iniciar);
        } else {
            iniciar();
        }
    }

    async listar(filtro = '') {
        const tbody = document.getElementById('tabla_auditoria_body');
        if (!tbody) return;

        try {
            const respuesta = await fetch(this.url);
            if (!respuesta.ok) throw new Error('No se pudo consultar la auditoría');

            let registros = await respuesta.json();
            const texto = filtro.trim().toLowerCase();

            if (texto) {
                registros = registros.filter((registro) => [registro.id, registro.usuario, registro.accion, registro.modulo, registro.fecha, registro.detalle]
                    .some((valor) => String(valor || '').toLowerCase().includes(texto)));
            }

            tbody.innerHTML = '';

            if (registros.length === 0) {
                this.mostrarMensaje(tbody, 'No hay registros de auditoría.', '#888');
                return;
            }

            registros.forEach((registro) => {
                const fila = document.createElement('tr');
                [registro.id, registro.usuario, registro.accion, registro.modulo, registro.fecha, registro.detalle]
                    .forEach((valor, indice) => {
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
                tbody.appendChild(fila);
            });
        } catch (error) {
            console.error('Error al cargar auditoría:', error);
            tbody.innerHTML = '';
            this.mostrarMensaje(tbody, 'Error al cargar la auditoría.', 'red');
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

    filtrar() {
        const buscador = document.getElementById('buscador_auditoria');
        this.listar(buscador ? buscador.value : '');
    }
}

const controladorAuditoria = new AuditoriaController();

if (typeof window !== 'undefined') {
    window.controladorAuditoria = controladorAuditoria;
    controladorAuditoria.inicializar();
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AuditoriaController };
}
