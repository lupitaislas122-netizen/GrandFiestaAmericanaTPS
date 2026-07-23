class ServicioModel {
    constructor() {
        this.baseUrl = 'http://localhost:3000/servicios';
    }

    async listarTodos() {
        const response = await fetch(this.baseUrl);
        if (!response.ok) {
            throw new Error('No se pudieron cargar los servicios');
        }
        return await response.json();
    }

    async obtenerPorId(id) {
        const servicios = await this.listarTodos();
        return servicios.find(srv => srv.id === id) || null;
    }

    async insertar(nombre, descripcion, precio, horario, estado) {
        const response = await fetch(this.baseUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, descripcion, precio, horario, estado })
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(data.mensaje || 'No se pudo crear el servicio');
        }
        return data;
    }

    async actualizar(id, nombre, descripcion, precio, horario, estado) {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, descripcion, precio, horario, estado })
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(data.mensaje || 'No se pudo actualizar el servicio');
        }
        return true;
    }

    async eliminar(id) {
        const response = await fetch(`${this.baseUrl}/${id}`, { method: 'DELETE' });
        if (!response.ok) {
            throw new Error('No se pudo eliminar el servicio');
        }
        return true;
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ServicioModel };
}

if (typeof window !== 'undefined') {
    window.ServicioModel = ServicioModel;
}