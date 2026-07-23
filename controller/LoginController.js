/**
 * Control de acceso y navegación
 */
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        const formLogin = document.getElementById('form_login') || document.querySelector('form');
        const mensaje = document.getElementById('mensaje_login');

        const mostrarMensaje = (texto, tipo = 'info') => {
            if (!mensaje) {
                alert(texto);
                return;
            }

            mensaje.textContent = texto;
            mensaje.className = `login_message ${tipo}`;
        };

        const guardarSesion = (usuario) => {
            localStorage.removeItem('gfa_admin_logged_in');
            localStorage.setItem('gfa_user_logged_in', '1');
            localStorage.setItem('gfa_usuario_logueado', JSON.stringify(usuario));
        };

        if (formLogin) {
            formLogin.addEventListener('submit', async (e) => {
                e.preventDefault();

                const usuarioInput = document.getElementById('txt_usuario') || document.getElementById('txt_correo') || document.querySelector('input[type="text"]');
                const empleadoInput = document.getElementById('txt_usuario_empleado');
                const claveInput = document.getElementById('txt_clave') || document.getElementById('txt_password') || document.querySelector('input[type="password"]');

                const usuario = usuarioInput ? usuarioInput.value.trim() : '';
                const empleado = empleadoInput ? empleadoInput.value.trim() : '';
                const clave = claveInput ? claveInput.value.trim() : '';

                const isEmployeePage = window.location.pathname.toLowerCase().includes('empleados.html');

                if (isEmployeePage) {
                    const terminalValido = usuario.length >= 2;
                    const empleadoValido = empleado.length >= 2;
                    const claveValida = clave.length >= 1;

                    if (terminalValido && empleadoValido && claveValida) {
                        localStorage.setItem('gfa_admin_logged_in', '1');
                        mostrarMensaje('Acceso concedido. Ingresando al Sistema de Gestión.', 'success');
                        window.setTimeout(() => {
                            window.location.href = 'admin_destinos.html';
                        }, 500);
                        return;
                    }

                    mostrarMensaje('Verifica el terminal, el empleado y la contraseña.', 'error');
                    return;
                }

                if (!usuario || !clave) {
                    mostrarMensaje('Verifica tu usuario y contraseña.', 'error');
                    return;
                }

                try {
                    mostrarMensaje('Validando credenciales...', 'info');
                    const respuesta = await fetch('http://localhost:3000/login', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ correo: usuario, clave })
                    });

                    const texto = await respuesta.text();
                    let datos = {};
                    try {
                        datos = texto ? JSON.parse(texto) : {};
                    } catch (error) {
                        console.error('Respuesta no JSON:', texto);
                        mostrarMensaje('El servidor devolvió una respuesta inesperada.', 'error');
                        return;
                    }

                    if (!respuesta.ok || !datos.ok) {
                        mostrarMensaje(datos.mensaje || 'Credenciales inválidas.', 'error');
                        return;
                    }

                    guardarSesion(datos.usuario);
                    mostrarMensaje('Acceso concedido. Redirigiendo a tu panel.', 'success');
                    window.setTimeout(() => {
                        window.location.href = 'perfil.html';
                    }, 500);
                } catch (error) {
                    console.error('Error en login:', error);
                    mostrarMensaje('No se pudo contactar al servidor.', 'error');
                }
            });
        }
    });
}