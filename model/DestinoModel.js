class DestinoModel {
    constructor() {
        this.baseUrl = 'http://localhost:3000/destinos';
    }

    async listarTodos() {
        const response = await fetch(this.baseUrl);
        if (!response.ok) {
            throw new Error('No se pudieron cargar los destinos');
        }
        return await response.json();
    }

    async obtenerPorId(id) {
        const destinos = await this.listarTodos();
        return destinos.find(d => d.id === id) || null;
    }

    async insertar(imagen, nombre, ubicacion, atractivos) {
        const response = await fetch(this.baseUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ imagen, nombre, ubicacion, atractivos })
        });

        if (!response.ok) {
            throw new Error('No se pudo crear el destino');
        }
        return await response.json();
    }

    async actualizar(id, imagen, nombre, ubicacion, atractivos) {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ imagen, nombre, ubicacion, atractivos })
        });

        if (!response.ok) {
            throw new Error('No se pudo actualizar el destino');
        }
        return true;
    }

    async eliminar(id) {
        const response = await fetch(`${this.baseUrl}/${id}`, { method: 'DELETE' });
        if (!response.ok) {
            throw new Error('No se pudo eliminar el destino');
        }
        return true;
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DestinoModel };
}