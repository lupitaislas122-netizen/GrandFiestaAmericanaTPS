class ConsultaController {
    constructor() {
        this.url = '/consulta';
    }

    inicializar() {
        const iniciar = () => this.listar();
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
        else iniciar();
    }

    async listar(filtro = '') {
        const tbody = document.getElementById('tabla_consulta_body');
        if (!tbody) return;

        try {
            const respuesta = await fetch(this.url);
            if (!respuesta.ok) throw new Error('No se pudo realizar la consulta');
            let registros = await respuesta.json();
            const texto = filtro.trim().toLowerCase();
            if (texto) registros = registros.filter((registro) => [registro.id, registro.tipo, registro.nombre, registro.ubicacion, registro.detalle]
                .some((valor) => String(valor || '').toLowerCase().includes(texto)));

            tbody.innerHTML = '';
            if (registros.length === 0) {
                tbody.innerHTML = '<tr><td colspan="5">No hay resultados para la consulta.</td></tr>';
                return;
            }

            registros.forEach((registro) => {
                const fila = document.createElement('tr');
                [registro.id, registro.tipo, registro.nombre, registro.ubicacion, registro.detalle].forEach((valor, indice) => {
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
            console.error('Error en consulta:', error);
            tbody.innerHTML = `<tr><td colspan="5">${error.message}</td></tr>`;
        }
    }

    filtrar() {
        const buscador = document.getElementById('buscador_consulta');
        this.listar(buscador ? buscador.value : '');
    }
}

const controladorConsulta = new ConsultaController();

if (typeof window !== 'undefined') {
    window.controladorConsulta = controladorConsulta;
    controladorConsulta.inicializar();
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ConsultaController };
}
