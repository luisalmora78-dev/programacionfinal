/* ==========================================================================
   datos.js — Datos y funciones compartidos por las 4 páginas del sistema
   (index, matricula, login e intranet). JavaScript puro.
   ========================================================================== */

const INSTITUCION = 'Universidad Científica del Sur';

/* Enlace de Google Drive donde el alumno sube su comprobante de pago.
   Cambia esta dirección por la carpeta de Drive que quieras usar. */
const ENLACE_DRIVE_PAGO = 'https://drive.google.com/drive/my-drive';

/* ---------- Horario: lunes a viernes, de 7:00 a.m. a 1:00 p.m. ---------- */
const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
const BLOQUES = [[7, 9], [9, 11], [11, 13]];          // 07:00-09:00, 09:00-11:00, 11:00-13:00

/* Posición (0-14) de cada curso en la grilla: dia = pos / 3, bloque = pos % 3.
   Hay posiciones repetidas a propósito para que existan cruces dentro de un
   mismo ciclo (curso 1 y 9 del ciclo 1, curso 5 y 9 del ciclo 2) y entre
   ambos ciclos (ciclo 1 curso 6 con ciclo 2 curso 1, etc.). */
const POSICIONES = {
  1: [0, 3, 6, 9, 12, 1, 4, 7, 0],
  2: [1, 5, 8, 11, 14, 2, 7, 13, 14]
};

const hora = (h) => String(h).padStart(2, '0') + ':00';
const fmt = (n) => 'S/ ' + Number(n).toFixed(2);

/* ---------- Cursos de cada carrera: [ciclo 1, ciclo 2], curso = [nombre, créditos] ---------- */
const CURSOS_POR_CARRERA = {
      'Administración': [
        [['Matemática Básica',4],['Introducción a la Administración',3],['Contabilidad General',4],['Economía General',3],['Lenguaje y Comunicación',3],['Informática para los Negocios',3],['Metodología del Estudio',2],['Ética Profesional',2],['Inglés I',3]],
        [['Matemática Financiera',4],['Teoría Administrativa',3],['Contabilidad de Costos',4],['Microeconomía',3],['Estadística Descriptiva',3],['Derecho Empresarial',3],['Comportamiento Organizacional',3],['Realidad Nacional',2],['Inglés II',3]]
      ],
      'Arquitectura': [
        [['Dibujo Técnico',4],['Geometría Descriptiva',4],['Taller de Diseño I',4],['Historia de la Arquitectura',3],['Matemática Básica',3],['Expresión Gráfica',3],['Introducción a la Arquitectura',2],['Lenguaje y Comunicación',3],['Metodología del Estudio',2]],
        [['Taller de Diseño II',4],['Dibujo Arquitectónico',3],['Física Aplicada',3],['Materiales de Construcción',3],['Historia del Arte',2],['Maquetería',3],['Informática Aplicada',3],['Teoría de la Arquitectura',3],['Realidad Nacional',2]]
      ],
      'Biología Marina': [
        [['Biología General',4],['Química General',4],['Matemática Básica',3],['Introducción a la Biología Marina',3],['Oceanografía Física',3],['Lenguaje y Comunicación',3],['Metodología del Estudio',2],['Ecología General',3],['Ética Ambiental',2]],
        [['Zoología Marina',4],['Botánica Marina',3],['Química Orgánica',4],['Física General',3],['Estadística Aplicada',3],['Microbiología',3],['Geología Marina',2],['Inglés Científico',3],['Realidad Nacional',2]]
      ],
      'Contabilidad': [
        [['Contabilidad Básica',4],['Matemática Básica',4],['Introducción a la Contabilidad',3],['Economía General',3],['Lenguaje y Comunicación',3],['Informática Contable',3],['Derecho Comercial',3],['Metodología del Estudio',2],['Ética Profesional',2]],
        [['Contabilidad Intermedia',4],['Matemática Financiera',4],['Costos I',3],['Legislación Tributaria',3],['Estadística',3],['Microeconomía',3],['Derecho Laboral',3],['Realidad Nacional',2],['Inglés I',3]]
      ],
      'Derecho': [
        [['Introducción al Derecho',4],['Teoría del Estado',3],['Derecho Romano',3],['Historia del Derecho',3],['Lenguaje y Comunicación',3],['Metodología del Estudio',2],['Filosofía del Derecho',3],['Ética y Deontología',2],['Lógica Jurídica',3]],
        [['Derecho Civil I',4],['Derecho Constitucional',4],['Derecho Penal I',4],['Argumentación Jurídica',3],['Sociología Jurídica',3],['Redacción Jurídica',3],['Derechos Humanos',3],['Realidad Nacional',2],['Inglés I',3]]
      ],
      'Ingeniería de Sistemas': [
        [['Matemática Básica',4],['Introducción a la Programación',4],['Fundamentos de Ingeniería',3],['Física General',3],['Lenguaje y Comunicación',3],['Lógica de Programación',3],['Álgebra Lineal',3],['Metodología del Estudio',2],['Ética Profesional',2]],
        [['Programación Orientada a Objetos',4],['Cálculo I',4],['Estructura de Datos',4],['Base de Datos',3],['Estadística',3],['Arquitectura de Computadoras',3],['Programación Web',3],['Realidad Nacional',2],['Inglés I',3]]
      ],
      'Marketing': [
        [['Introducción al Marketing',4],['Matemática Básica',3],['Psicología del Consumidor',3],['Economía General',3],['Lenguaje y Comunicación',3],['Comunicación Publicitaria',3],['Metodología del Estudio',2],['Informática para los Negocios',3],['Ética Profesional',2]],
        [['Marketing Estratégico',4],['Investigación de Mercados',4],['Comportamiento del Consumidor',3],['Estadística Descriptiva',3],['Branding',3],['Redacción Publicitaria',3],['Fundamentos de Ventas',3],['Realidad Nacional',2],['Inglés I',3]]
      ],
      'Medicina Humana': [
        [['Biología Celular',4],['Química General',4],['Anatomía Humana I',4],['Física Médica',3],['Lenguaje y Comunicación',3],['Metodología del Estudio',2],['Introducción a la Medicina',3],['Bioestadística',3],['Ética Médica',2]],
        [['Anatomía Humana II',4],['Fisiología Humana I',4],['Bioquímica',4],['Histología',3],['Embriología',3],['Microbiología',3],['Salud Pública',3],['Realidad Nacional',2],['Inglés Médico',3]]
      ],
      'Psicología': [
        [['Introducción a la Psicología',4],['Biología Humana',3],['Historia de la Psicología',3],['Lenguaje y Comunicación',3],['Matemática Básica',3],['Filosofía',3],['Metodología del Estudio',2],['Sociología',3],['Ética Profesional',2]],
        [['Psicología del Desarrollo',4],['Procesos Psicológicos Básicos',4],['Estadística Aplicada',3],['Neuropsicología',3],['Psicología Social',3],['Antropología',3],['Métodos de Investigación',3],['Realidad Nacional',2],['Inglés I',3]]
      ]
    };

/* Cursos generales: se muestran mientras no se elige carrera */
const CURSOS_GENERALES = [[["Matemática Básica", 4], ["Lenguaje y Comunicación", 3], ["Introducción a la Programación", 4], ["Historia del Perú", 2], ["Metodología del Estudio", 2], ["Inglés I", 3], ["Física", 3], ["Ética", 2], ["Informática", 3]], [["Matemática Superior", 4], ["Redacción Académica", 3], ["Programación Web", 4], ["Estadística", 3], ["Geografía", 2], ["Inglés II", 3], ["Lógica", 3], ["Realidad Nacional", 2], ["Base de Datos", 4]]];

/* ---------- Las 9 carreras ---------- */
const CARRERAS = [
  { nombre: 'Administración', credito: 25, imagen: 'economia',
    resumen: 'Gestiona empresas y equipos con visión estratégica, finanzas y liderazgo.' },
  { nombre: 'Arquitectura', credito: 35, imagen: 'arquitectura',
    resumen: 'Diseña espacios y ciudades combinando creatividad, técnica y sostenibilidad.' },
  { nombre: 'Biología Marina', credito: 28, imagen: 'biologia',
    resumen: 'Estudia la vida del mar y protege los ecosistemas costeros y oceánicos.' },
  { nombre: 'Contabilidad', credito: 22, imagen: 'contabilidad',
    resumen: 'Controla las finanzas, los costos y los impuestos de organizaciones públicas y privadas.' },
  { nombre: 'Derecho', credito: 30, imagen: 'derecho',
    resumen: 'Defiende derechos y resuelve conflictos con argumentación, ética y justicia.' },
  { nombre: 'Ingeniería de Sistemas', credito: 32, imagen: 'programacion',
    resumen: 'Crea software, bases de datos y soluciones tecnológicas para cualquier industria.' },
  { nombre: 'Marketing', credito: 24, imagen: 'marketing',
    resumen: 'Conecta marcas con personas a través de estrategia, investigación y comunicación.' },
  { nombre: 'Medicina Humana', credito: 40, imagen: 'medicina',
    resumen: 'Se forma para diagnosticar, tratar y prevenir enfermedades cuidando la salud de la comunidad.' },
  { nombre: 'Psicología', credito: 26, imagen: 'psicologia',
    resumen: 'Comprende la conducta y las emociones para acompañar el bienestar de las personas.' }
];
const carreraPorNombre = (nombre) => CARRERAS.find(c => c.nombre === nombre) || null;

/* ---------- Armado de cursos con créditos y horario ---------- */
function armarCursos(lista, ciclo) {
  return lista.map(([nombre, creditos], i) => {
    const pos = POSICIONES[ciclo][i];
    const diaIdx = Math.floor(pos / 3);
    const [ini, fin] = BLOQUES[pos % 3];
    return {
      id: ciclo + '-' + i, ciclo, idx: i, nombre, creditos,
      diaIdx, dia: DIAS[diaIdx], ini, fin,
      horario: DIAS[diaIdx] + ' ' + hora(ini) + ' - ' + hora(fin)
    };
  });
}
/* Cursos de un ciclo (1 o 2) para la carrera indicada (o los generales si no hay carrera) */
function cursosDeCarrera(nombreCarrera, ciclo) {
  const c = CURSOS_POR_CARRERA[nombreCarrera];
  return armarCursos(c ? c[ciclo - 1] : CURSOS_GENERALES[ciclo - 1], ciclo);
}
/* Dos cursos se cruzan si coinciden en el día y sus horas se solapan */
const cruzan = (a, b) => a.diaIdx === b.diaIdx && a.ini < b.fin && b.ini < a.fin;

/* ---------- Imagen referencial por curso ---------- */
const MATERIAS = [
      ['ingles', /Inglés/],
      ['programacion', /Programación|Datos|Computadoras|Informática|Ingeniería/],
      ['estadistica', /Estadística|Bioestadística/],
      ['derecho', /Derecho|Jurídic|Estado/],
      ['marketing', /Marketing|Branding|Publicitari|Consumidor|Ventas|Mercados/],
      ['contabilidad', /Contabilidad|Costos|Tributaria/],
      ['economia', /econom|Administra|Organizacional/i],
      ['arquitectura', /Arquitectura|Dibujo|Geometría|Taller|Gráfica|Maqueter|Materiales|Arte/],
      ['etica', /Ética|Deontología/],
      ['biologia', /Biología|Ecología|Zoología|Botánica|Oceanografía|Marina|Microbiología|Embriología|Histología/],
      ['quimica', /Química|Bioquímica/],
      ['fisica', /Física/],
      ['medicina', /Anatomía|Fisiología|Medicina|Médic|Salud|Neuro/],
      ['psicologia', /Psicolog|Psicológicos|Antropología|Sociología|Filosofía|Social/],
      ['historia', /Historia|Realidad Nacional|Geografía/],
      ['lenguaje', /Lenguaje|Redacción|Comunicación/],
      ['estudio', /Metodología|Métodos|Investigación/],
      ['matematica', /Matemática|Cálculo|Álgebra|Lógica/]
    ];
const materiaDe = (nombre) => {
  const m = MATERIAS.find(([, re]) => re.test(nombre));
  return m ? m[0] : 'general';
};

/* ---------- Almacenamiento de matrículas (localStorage) ---------- */
function leerMatriculas() {
  try { return JSON.parse(localStorage.getItem('matriculas') || '[]'); }
  catch (e) { return []; }
}
function guardarMatricula(registro) {
  const lista = leerMatriculas().filter(r => r.dni !== registro.dni);   // misma persona = se reemplaza
  lista.push(registro);
  try { localStorage.setItem('matriculas', JSON.stringify(lista)); return true; }
  catch (e) { return false; }
}

/* Texto sin tildes, sin espacios y en minúsculas (para comparar el usuario) */
const normalizar = (s) => String(s).toLowerCase()
  .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

/* Usuario = Nombre + Apellido Paterno (acepta el nombre completo o solo el primer nombre) */
function usuarioCorrecto(registro, escrito) {
  const u = normalizar(escrito);
  const primerNombre = registro.nombre.trim().split(/\s+/)[0];
  return u !== '' && (u === normalizar(registro.nombre + registro.paterno) ||
                      u === normalizar(primerNombre + registro.paterno));
}
const nombreDeUsuario = (r) => r.nombre.trim() + ' ' + r.paterno.trim();

/* ---------- Tabla semanal (lunes a viernes, 7:00 a.m. a 1:00 p.m.) ---------- */
function crearTablaHorario(cursos) {
  const tabla = document.createElement('table');
  tabla.className = 'tabla-horario';
  const cab = tabla.createTHead().insertRow();
  ['Hora'].concat(DIAS).forEach(t => {
    const th = document.createElement('th');
    th.textContent = t;
    cab.appendChild(th);
  });
  const cuerpo = tabla.createTBody();
  BLOQUES.forEach(([ini, fin]) => {
    const fila = cuerpo.insertRow();
    const th = document.createElement('th');
    th.textContent = hora(ini) + ' - ' + hora(fin);
    fila.appendChild(th);
    DIAS.forEach((dia, d) => {
      const td = fila.insertCell();
      const curso = cursos.find(c => c.diaIdx === d && c.ini === ini);
      if (curso) {
        td.className = 'c' + curso.ciclo;
        const n = document.createElement('strong');
        n.textContent = curso.nombre;
        const s = document.createElement('small');
        s.textContent = 'Ciclo ' + curso.ciclo + ' · ' + curso.creditos + ' créditos';
        td.append(n, s);
      }
    });
  });
  const envoltura = document.createElement('div');
  envoltura.className = 'envoltura';
  envoltura.appendChild(tabla);
  return envoltura;
}

/* ---------- Texto en pantalla sin innerHTML (evita inyectar código) ---------- */
function elemento(etiqueta, texto, clase) {
  const e = document.createElement(etiqueta);
  if (texto !== undefined) e.textContent = texto;
  if (clase) e.className = clase;
  return e;
}
