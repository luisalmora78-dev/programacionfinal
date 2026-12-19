/* login.js — Inicio de sesión: usuario = Nombre + Apellido Paterno, contraseña = DNI */
const formLogin = document.getElementById('formLogin');

formLogin.addEventListener('submit', (e) => {
  e.preventDefault();
  const usuario = document.getElementById('usuario').value;
  const clave = document.getElementById('clave').value.trim();

  if (usuario.trim() === '' || clave === '') {
    alert('Ingresa tu usuario y tu contraseña.');
    return;
  }

  const alumno = leerMatriculas().find(r => usuarioCorrecto(r, usuario) && r.dni === clave);
  if (!alumno) {
    alert('Usuario o contraseña incorrectos.\n\nRecuerda: el usuario es tu Nombre + Apellido Paterno y la contraseña es tu número de DNI.');
    document.getElementById('clave').value = '';
    document.getElementById('usuario').focus();
    return;
  }

  // Datos correctos: se abre la intranet
  sessionStorage.setItem('sesionDni', alumno.dni);
  window.location.href = 'intranet.html';
});
