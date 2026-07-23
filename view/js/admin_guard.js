(function () {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const path = window.location.pathname.split('/').pop() || '';

    if (window.location.protocol === 'file:') {
        const redirectPage = path || 'index.html';
        window.location.replace(`http://localhost:3000/${redirectPage}`);
        return;
    }

    const isAdminModule = /^(admin_.*\.html|consulta\.html|reservas\.html)$/.test(path);

    if (!isAdminModule) return;

    const isLoggedIn = localStorage.getItem('gfa_admin_logged_in') === '1';

    if (!isLoggedIn && path !== 'empleados.html') {
        window.location.replace('empleados.html');
    }
})();
