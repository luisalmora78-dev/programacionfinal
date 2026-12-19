/* intranet.js — Panel privado del alumno matriculado */
const $ = (id) => document.getElementById(id);

// Solo entra quien inició sesión en login.html
const dniSesion = sessionStorage.getItem('sesionDni');
const alumno = dniSesion ? leerMatriculas().find(r => r.dni === dniSesion) : null;

if (!alumno) {
  window.location.replace('login.html');
} else {
  $('contenido').style.display = 'block';

  $('saludo').textContent = 'Bienvenido(a), ' + alumno.nombre + ' ' + alumno.paterno + ' ' + alumno.materno;
  $('subsaludo').textContent = 'Carrera de ' + alumno.carrera + ' · Matrícula registrada el ' + alumno.fecha;

  // Datos personales completos
  const datos = [
    ['Nombre', alumno.nombre], ['Apellido Paterno', alumno.paterno], ['Apellido Materno', alumno.materno],
    ['Edad', alumno.edad + ' años'], ['DNI', alumno.dni], ['Teléfono Celular', alumno.celular],
    ['Teléfono Fijo', alumno.fijo], ['Correo Electrónico', alumno.correo]
  ];
  datos.forEach(([etiqueta, valor]) => {
    const bloque = document.createElement('div');
    bloque.append(elemento('dt', etiqueta), elemento('dd', valor));
    $('listaDatos').appendChild(bloque);
  });

  // Carrera y cursos con horarios y costos
  $('textoCarrera').textContent = 'Carrera: ' + alumno.carrera + ' · Costo por crédito: ' + fmt(alumno.creditoCarrera);
  const tabla = document.createElement('table');
  tabla.className = 'detalle';
  const cab = tabla.createTHead().insertRow();
  ['Ciclo', 'Curso', 'Créditos', 'Horario', 'Costo'].forEach(t => cab.appendChild(elemento('th', t)));
  const cuerpo = tabla.createTBody();
  alumno.cursos.forEach(c => {
    const f = cuerpo.insertRow();
    [c.ciclo, c.nombre, c.creditos, c.horario, fmt(c.creditos * alumno.creditoCarrera)]
      .forEach(v => { f.insertCell().textContent = v; });
  });
  const pie = tabla.createTFoot().insertRow();
  ['', 'TOTAL (' + alumno.totalCursos + ' cursos)', alumno.totalCreditos, '', fmt(alumno.totalPagar)]
    .forEach(v => { pie.insertCell().textContent = v; });
  $('tablaCursos').appendChild(tabla);

  // Horario semanal
  $('tablaHorario').appendChild(crearTablaHorario(alumno.cursos));

  // Pago
  $('textoPago').textContent = alumno.pago
    ? '✔ Pago registrado. Comprobante adjuntado: ' + alumno.pago
    : 'Pago pendiente.';

  $('btnSalir').addEventListener('click', () => {
    sessionStorage.removeItem('sesionDni');
    window.location.href = 'login.html';
  });
}
