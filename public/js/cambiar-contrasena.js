// Cambio de contraseña obligatorio tras recibir una temporal del administrador (Fase 12).
// El servidor bloquea la API y las páginas del rol hasta que se cambia; aquí solo se pide y se continúa al panel.
const formCambio = $('form-cambio');
let panel = '/';

api('GET', '/api/auth/yo').then((yo) => {
  formCambio.usuario.value = yo.usuario;
  panel = yo.panel;
  if (!yo.debe_cambiar_contrasena) $('cambio-motivo').textContent = 'Tu contraseña ya es propia; puedes cambiarla de nuevo si quieres.';
}).catch((err) => mostrar($('error-cambio'), err.message));

formCambio.addEventListener('submit', (e) => {
  e.preventDefault();
  mostrar($('error-cambio'), '');
  const datos = Object.fromEntries(new FormData(formCambio));
  if (datos.nueva !== datos.confirmar) return mostrar($('error-cambio'), 'Las contraseñas no coinciden.');
  if (datos.nueva === datos.actual) return mostrar($('error-cambio'), 'La contraseña nueva debe ser distinta de la actual.');
  enviando(formCambio, async () => {
    try {
      ({ panel } = await api('POST', '/api/auth/contrasena', datos));
      location.href = panel;
    } catch (err) {
      mostrar($('error-cambio'), err.message);
    }
  });
});

$('cambio-salir').addEventListener('click', () => {
  fetch('/api/auth/salir', { method: 'POST' }).finally(() => { location.href = '/'; });
});
