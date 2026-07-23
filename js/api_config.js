const API_URL = 'http://localhost:3000';

async function apiRequest(path, options) {
    var response = await fetch(API_URL + path, options || {});
    var contentType = response.headers.get('content-type') || '';
    var data = null;

    if (contentType.indexOf('application/json') !== -1) {
        data = await response.json();
    } else {
        var text = await response.text();
        data = text ? { mensaje: text } : null;
    }

    if (!response.ok) {
        var mensaje = data && data.mensaje ? data.mensaje : 'Error al conectar con el servidor.';
        throw new Error(mensaje);
    }

    return data;
}
