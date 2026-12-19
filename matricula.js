/* ==========================================================================
   matricula.js — Formulario de inscripción y control de horarios
   ========================================================================== */
const $ = (id) => document.getElementById(id);

/* Campos de datos personales: [id, nombre que se muestra al alumno] */
const CAMPOS = [
  ['nombre', 'Nombre'], ['paterno', 'Apellido Paterno'], ['materno', 'Apellido Materno'],
  ['edad', 'Edad'], ['celular', 'Teléfono Celular'], ['fijo', 'Teléfono Fijo'],
  ['dni', 'DNI'], ['correo', 'Correo Electrónico']
];

/* ---------- A. Reglas de validación (devuelven el error exacto o '' si está bien) ---------- */
const SOLO_LETRAS = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]+$/;
const errorNumerico = (v, etiqueta, digitos) => {
  if (!/^\d+$/.test(v)) return 'El ' + etiqueta + ' solo debe contener números.';
  if (v.length !== digitos) return 'El ' + etiqueta + ' debe tener exactamente ' + digitos + ' dígitos (ingresaste ' + v.length + ').';
  return '';
};
const REGLAS = {
  nombre: (v) => SOLO_LETRAS.test(v) ? '' : 'El Nombre solo debe contener letras (sin números ni símbolos).',
  paterno: (v) => SOLO_LETRAS.test(v) ? '' : 'El Apellido Paterno solo debe contener letras (sin números ni símbolos).',
  materno: (v) => SOLO_LETRAS.test(v) ? '' : 'El Apellido Materno solo debe contener letras (sin números ni símbolos).',
  edad: (v) => {
    if (!/^\d+$/.test(v)) return 'La Edad debe ser un número entero.';
    const n = Number(v);
    if (n < 16) return 'La Edad mínima es de 16 años (ingresaste ' + n + ').';
    if (n > 100) return 'La Edad ingresada no es válida (máximo 100 años).';
    return '';
  },
  celular: (v) => {
    if (!/^\d+$/.test(v)) return 'El Teléfono Celular solo debe contener números.';
    if (v[0] !== '9') return 'El Teléfono Celular debe empezar con 9 (formato Perú).';
    return errorNumerico(v, 'Teléfono Celular', 9);
  },
  fijo: (v) => errorNumerico(v, 'Teléfono Fijo', 6),
  dni: (v) => errorNumerico(v, 'DNI', 8),
  correo: (v) => v.includes('@') ? '' : 'El Correo Electrónico debe incluir el símbolo @.'
};

/* Al salir de un campo con un dato incorrecto: alerta con el error exacto,
   se borra el dato y el cursor vuelve al campo. */
Object.keys(REGLAS).forEach(id => {
  const el = $(id);
  el.addEventListener('change', () => {
    const v = el.value.trim();
    if (v === '') { el.value = ''; return; }
    const error = REGLAS[id](v);
    if (error) {
      alert(error);
      el.value = '';
      setTimeout(() => el.focus(), 0);
    } else {
      el.value = v;
      el.classList.remove('falta');
    }
  });
  el.addEventListener('input', () => el.classList.remove('falta'));
});

/* ---------- B. Carreras ---------- */
const carreraElegida = () => {
  const r = document.querySelector('input[name="carrera"]:checked');
  return r ? carreraPorNombre(r.value) : null;
};

CARRERAS.forEach(c => {
  const label = document.createElement('label');
  const radio = document.createElement('input');
  radio.type = 'radio';
  radio.name = 'carrera';
  radio.value = c.nombre;
  const span = document.createElement('span');
  span.append(elemento('b', c.nombre), elemento('small', 'Crédito: ' + fmt(c.credito)));
  label.append(radio, span);
  $('listaCarreras').appendChild(label);
});

/* ---------- C. Cursos de los ciclos 1 y 2 ---------- */
const catalogo = { 1: [], 2: [] };      // cursos que se están mostrando en cada ciclo

function pintarCursos(ciclo, lista, aviso) {
  catalogo[ciclo] = lista;
  const caja = $('cursos' + ciclo);
  caja.innerHTML = '';
  lista.forEach(c => {
    const label = document.createElement('label');
    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.id = 'c-' + c.id;
    chk.dataset.id = c.id;
    const span = document.createElement('span');
    span.append(elemento('b', c.nombre), elemento('small', c.creditos + ' créditos'), elemento('small', c.horario, 'hora'));
    label.append(chk, span);
    caja.appendChild(label);
  });
  $('aviso' + ciclo).textContent = aviso;
}

function actualizarCursos() {
  const c = carreraElegida();
  [1, 2].forEach(n => {
    pintarCursos(n, cursosDeCarrera(c ? c.nombre : null, n),
      c ? 'Cursos de la carrera de ' + c.nombre + ' (clases de lunes a viernes, 7:00 a.m. a 1:00 p.m.).'
        : 'Cursos generales. Elige una carrera para ver los cursos de tu carrera.');
  });
  recalcular();
}

const todosLosCursos = () => catalogo[1].concat(catalogo[2]);
const seleccionados = () => todosLosCursos().filter(c => $('c-' + c.id) && $('c-' + c.id).checked);

/* Cajas automáticas (solo lectura): número de cursos, créditos y total a pagar */
function recalcular() {
  const carrera = carreraElegida();
  const credito = carrera ? carrera.credito : 0;
  const sel = seleccionados();
  [1, 2].forEach(n => {
    const delCiclo = sel.filter(c => c.ciclo === n);
    const creditos = delCiclo.reduce((s, c) => s + c.creditos, 0);
    $('costo' + n).value = fmt(credito);
    $('n' + n).value = delCiclo.length;
    $('cr' + n).value = creditos;
    $('tp' + n).value = fmt(creditos * credito);
  });
  const creditosT = sel.reduce((s, c) => s + c.creditos, 0);
  $('nT').value = sel.length;
  $('crT').value = creditosT;
  $('tpT').value = fmt(creditosT * credito);
}

/* Control de cruces: si el curso marcado se cruza con otro ya elegido (del mismo
   ciclo o del otro), se avisa con los dos nombres y se desmarca el último. */
function alCambiarCurso(e) {
  const chk = e.target;
  if (chk.type !== 'checkbox') return;
  if (chk.checked) {
    const nuevo = todosLosCursos().find(c => c.id === chk.dataset.id);
    const previo = seleccionados().find(c => c.id !== nuevo.id && cruzan(c, nuevo));
    if (previo) {
      alert('¡CRUCE DE HORARIOS!\n\nSe cruzan estos dos cursos:\n\n' +
        '1) ' + previo.nombre + ' (Ciclo ' + previo.ciclo + ') — ' + previo.horario + '\n' +
        '2) ' + nuevo.nombre + ' (Ciclo ' + nuevo.ciclo + ') — ' + nuevo.horario + '\n\n' +
        'Se conserva "' + previo.nombre + '" (el primero que elegiste) y se quita "' + nuevo.nombre + '". Elige otro horario.');
      chk.checked = false;
    }
  }
  recalcular();
}
[1, 2].forEach(n => $('cursos' + n).addEventListener('change', alCambiarCurso));

/* Elegir otra carrera cambia los cursos de ambos ciclos */
document.querySelectorAll('input[name="carrera"]').forEach(r => r.addEventListener('change', actualizarCursos));

$('btnLimpiarCarrera').addEventListener('click', () => {
  document.querySelectorAll('input[name="carrera"]').forEach(r => { r.checked = false; });
  actualizarCursos();
});
[1, 2].forEach(n => $('btnLimpiarCiclo' + n).addEventListener('click', () => {
  $('cursos' + n).querySelectorAll('input').forEach(c => { c.checked = false; });
  recalcular();
}));

/* ---------- Imagen referencial al pasar el mouse sobre un curso ---------- */
const vista = $('vista');
let cursoActual = null;
const ocultarVista = () => { cursoActual = null; vista.style.display = 'none'; };
function moverVista(e) {
  const w = vista.offsetWidth, h = vista.offsetHeight;
  let x = e.clientX + 18, y = e.clientY + 18;
  if (x + w > window.innerWidth - 8) x = e.clientX - w - 18;
  if (y + h > window.innerHeight - 8) y = window.innerHeight - h - 8;
  vista.style.left = Math.max(8, x) + 'px';
  vista.style.top = Math.max(8, y) + 'px';
}
[1, 2].forEach(n => {
  const caja = $('cursos' + n);
  caja.addEventListener('mouseover', (e) => {
    const label = e.target.closest('label');
    if (!label) { ocultarVista(); return; }
    if (label === cursoActual) return;
    cursoActual = label;
    const curso = todosLosCursos().find(c => c.id === label.querySelector('input').dataset.id);
    $('vistaImg').src = 'imagenes/cursos/' + materiaDe(curso.nombre) + '.svg';
    $('vistaNombre').textContent = curso.nombre;
    $('vistaDetalle').textContent = curso.creditos + ' créditos · ' + curso.horario;
    vista.style.display = 'block';
    moverVista(e);
  });
  caja.addEventListener('mousemove', (e) => { if (cursoActual) moverVista(e); });
  caja.addEventListener('mouseleave', ocultarVista);
});

/* ---------- Pago: enlace a Google Drive y selector de archivo ---------- */
let pagoNombre = '';
$('enlaceDrive').href = ENLACE_DRIVE_PAGO;
$('btnPago').addEventListener('click', () => $('archivoPago').click());
$('archivoPago').addEventListener('change', () => {
  const archivo = $('archivoPago').files[0];
  const estado = $('estadoPago'), vistaPago = $('vistaPago');
  if (!archivo) return;
  if (!archivo.type.startsWith('image/')) {
    alert('El comprobante debe ser una imagen (JPG, PNG, etc.). El archivo "' + archivo.name + '" no es una imagen.');
    $('archivoPago').value = '';
    return;
  }
  pagoNombre = archivo.name;
  estado.className = 'estado-pago ok';
  estado.textContent = '✔ Pago registrado: ' + archivo.name;
  vistaPago.src = URL.createObjectURL(archivo);
  vistaPago.style.display = 'block';
});
function reiniciarPago() {
  pagoNombre = '';
  $('archivoPago').value = '';
  $('vistaPago').style.display = 'none';
  const estado = $('estadoPago');
  estado.className = 'estado-pago';
  estado.innerHTML = 'Pago pendiente: adjunta una imagen de tu comprobante (Yape, transferencia, etc.). ' +
    'También puedes guardarla en <a class="enlace-drive" id="enlaceDrive" href="' + ENLACE_DRIVE_PAGO +
    '" target="_blank" rel="noopener">Google Drive</a>.';
}

/* ---------- Resumen (botón Mostrar) ---------- */
function ocultarResultados() {
  $('resumen').classList.remove('visible');
  $('horario').classList.remove('visible');
}
// Si el alumno cambia algo, el resumen y el horario mostrados quedan desactualizados: se ocultan
$('form').addEventListener('input', ocultarResultados);
$('form').addEventListener('change', ocultarResultados);

function fila(padre, etiqueta, valor, falta) {
  const p = document.createElement('p');
  if (falta) p.className = 'falta-txt';
  p.append(elemento('b', etiqueta + ': '), document.createTextNode(valor));
  padre.appendChild(p);
}
function subtitulo(padre, texto) { padre.appendChild(elemento('h3', texto)); }

function mostrarResumen() {
  const r = $('resumen');
  r.innerHTML = '';
  r.appendChild(elemento('h2', 'RESUMEN DE MATRÍCULA'));

  subtitulo(r, 'Datos personales');
  CAMPOS.forEach(([id, etiqueta]) => {
    const v = $(id).value.trim();
    if (v) fila(r, etiqueta, v, false);
    else {                                  // campo vacío: se resalta en rojo
      fila(r, etiqueta, 'FALTA COMPLETAR', true);
      $(id).classList.add('falta');
    }
  });

  const carrera = carreraElegida();
  const credito = carrera ? carrera.credito : 0;
  subtitulo(r, 'Carrera');
  if (carrera) {
    fila(r, 'Carrera elegida', carrera.nombre, false);
    fila(r, 'Costo por crédito', fmt(credito), false);
  } else fila(r, 'Carrera elegida', 'NO HAS ELEGIDO CARRERA', true);

  const sel = seleccionados();
  [1, 2].forEach(n => {
    subtitulo(r, 'Cursos del ciclo ' + n);
    const delCiclo = sel.filter(c => c.ciclo === n);
    if (!delCiclo.length) fila(r, 'Cursos', 'No elegiste ningún curso en este ciclo', false);
    delCiclo.forEach(c => fila(r, c.nombre,
      c.creditos + ' créditos · ' + c.horario + ' · ' + fmt(c.creditos * credito), false));
    fila(r, 'Ciclo ' + n, $('n' + n).value + ' cursos · ' + $('cr' + n).value + ' créditos · ' + $('tp' + n).value, false);
  });

  subtitulo(r, 'Pago');
  if (pagoNombre) fila(r, 'Comprobante', pagoNombre, false);
  else fila(r, 'Comprobante', 'PAGO PENDIENTE', true);

  r.appendChild(elemento('p', 'TOTAL GENERAL A PAGAR: ' + $('tpT').value + ' (' + $('nT').value + ' cursos, ' + $('crT').value + ' créditos)', 'total'));
  r.classList.add('visible');
  return r;
}
$('btnMostrar').addEventListener('click', () => mostrarResumen().scrollIntoView({ behavior: 'smooth' }));

/* ---------- PDF: vista de impresión, sin exigir validación previa ---------- */
$('btnPdf').addEventListener('click', () => {
  mostrarResumen();
  window.print();
});

/* ---------- Ver horario: tabla semanal de lunes a viernes, 7:00 a.m. a 1:00 p.m. ---------- */
$('btnHorario').addEventListener('click', () => {
  const h = $('horario');
  h.innerHTML = '';
  h.appendChild(elemento('h2', 'HORARIO SEMANAL (LUNES A VIERNES, 7:00 A.M. A 1:00 P.M.)'));
  const sel = seleccionados();
  if (!sel.length) {
    h.appendChild(elemento('p', 'Aún no marcaste cursos. Marca al menos uno para ver su horario.'));
  } else {
    h.appendChild(crearTablaHorario(sel));
    const leyenda = elemento('div', undefined, 'leyenda');
    leyenda.innerHTML = '<span><i class="l1"></i>Ciclo 1</span><span><i class="l2"></i>Ciclo 2</span>';
    h.appendChild(leyenda);
  }
  h.classList.add('visible');
  h.scrollIntoView({ behavior: 'smooth' });
});

/* ---------- Limpiar todo: restablece las cuatro secciones ---------- */
$('btnLimpiarTodo').addEventListener('click', () => {
  $('form').reset();
  document.querySelectorAll('input.falta').forEach(i => i.classList.remove('falta'));
  reiniciarPago();
  ocultarVista();
  ocultarResultados();
  actualizarCursos();
});

/* ---------- MATRICULARME: verificación final ---------- */
function listarErrores() {
  const errores = [];
  CAMPOS.forEach(([id, etiqueta]) => {
    const v = $(id).value.trim();
    if (!v) { errores.push('Falta completar: ' + etiqueta + '.'); $(id).classList.add('falta'); }
    else {
      const e = REGLAS[id](v);
      if (e) errores.push(e);
    }
  });
  if (!carreraElegida()) errores.push('No has elegido una Carrera.');
  const sel = seleccionados();
  if (!sel.length) errores.push('No has seleccionado ningún curso.');
  for (let i = 0; i < sel.length; i++) {
    for (let j = i + 1; j < sel.length; j++) {
      if (cruzan(sel[i], sel[j])) errores.push('Hay un cruce de horarios entre "' + sel[i].nombre + '" y "' + sel[j].nombre + '".');
    }
  }
  if (!pagoNombre) errores.push('No has registrado tu pago: usa el botón "Subir pago" y adjunta tu comprobante.');
  return errores;
}

$('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const errores = listarErrores();
  if (errores.length) {
    alert('No se puede completar la matrícula. Corrige lo siguiente:\n\n- ' + errores.join('\n- '));
    return;
  }
  const carrera = carreraElegida();
  const sel = seleccionados();
  const creditos = sel.reduce((s, c) => s + c.creditos, 0);
  const registro = {
    nombre: $('nombre').value.trim(), paterno: $('paterno').value.trim(), materno: $('materno').value.trim(),
    edad: $('edad').value.trim(), celular: $('celular').value.trim(), fijo: $('fijo').value.trim(),
    dni: $('dni').value.trim(), correo: $('correo').value.trim(),
    carrera: carrera.nombre, creditoCarrera: carrera.credito,
    cursos: sel.map(c => ({ id: c.id, ciclo: c.ciclo, nombre: c.nombre, creditos: c.creditos, dia: c.dia, diaIdx: c.diaIdx, ini: c.ini, fin: c.fin, horario: c.horario })),
    totalCursos: sel.length, totalCreditos: creditos, totalPagar: creditos * carrera.credito,
    pago: pagoNombre, fecha: new Date().toLocaleString('es-PE')
  };
  if (!guardarMatricula(registro)) {
    alert('No se pudo guardar la matrícula en este navegador (almacenamiento bloqueado). Activa el almacenamiento del sitio e inténtalo otra vez.');
    return;
  }
  mostrarBienvenida(registro);
});

/* ---------- Bienvenida con confeti y redirección al login ---------- */
function lanzarConfeti() {
  const canvas = $('confeti'), ctx = canvas.getContext('2d');
  const ajustar = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
  ajustar();
  window.addEventListener('resize', ajustar);
  const colores = ['#38bdf8', '#7dd3fc', '#f5b921', '#ffd24d', '#1d6fe0', '#ffffff', '#fff1b8'];
  const piezas = Array.from({ length: 200 }, () => ({
    x: Math.random() * canvas.width, y: -Math.random() * canvas.height,
    w: 6 + Math.random() * 8, h: 8 + Math.random() * 10,
    vy: 2 + Math.random() * 4, vx: -1.5 + Math.random() * 3,
    rot: Math.random() * 6.28, vr: -0.2 + Math.random() * 0.4,
    color: colores[Math.floor(Math.random() * colores.length)],
    brillo: Math.random() < 0.3                      // algunas piezas son "chispitas" redondas
  }));
  (function cuadro() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    piezas.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      if (p.y > canvas.height + 20) { p.y = -20; p.x = Math.random() * canvas.width; }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.brillo) { ctx.shadowColor = p.color; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, 6.28); ctx.fill(); }
      else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    requestAnimationFrame(cuadro);
  })();
}

function mostrarBienvenida(r) {
  $('bienvenidaTitulo').textContent = '¡FELICITACIONES, ' + r.nombre.split(/\s+/)[0].toUpperCase() + '!';
  $('bienvenidaTexto').textContent = 'Tu matrícula en ' + r.carrera + ' fue registrada con éxito: ' +
    r.totalCursos + ' cursos, ' + r.totalCreditos + ' créditos, total ' + fmt(r.totalPagar) + '. ¡Bienvenido a la Universidad Científica del Sur!';
  $('bienvenidaUsuario').textContent = r.nombre.trim() + ' ' + r.paterno.trim();
  $('bienvenida').classList.add('visible');
  lanzarConfeti();
  let segundos = 10;
  const irAlLogin = () => { window.location.href = 'login.html'; };
  $('btnIrLogin').addEventListener('click', irAlLogin);
  const cuenta = () => {
    $('bienvenidaCuenta').textContent = 'Serás redirigido al acceso de intranet en ' + segundos + ' segundos...';
    if (segundos-- <= 0) irAlLogin(); else setTimeout(cuenta, 1000);
  };
  cuenta();
}

/* ---------- Inicio ---------- */
actualizarCursos();
// Si se llegó desde el portal con una carrera elegida (?carrera=...), se marca sola
const carreraDePortal = new URLSearchParams(window.location.search).get('carrera');
if (carreraDePortal) {
  const radio = [...document.querySelectorAll('input[name="carrera"]')].find(r => r.value === carreraDePortal);
  if (radio) {
    radio.checked = true;
    actualizarCursos();
    $('fsCarrera').scrollIntoView();
  }
}
