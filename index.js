/* index.js — Portal principal: arma las 9 tarjetas de carreras con sus cursos y costos */

const contenedor = document.getElementById('listaCarreras');

CARRERAS.forEach(carrera => {
  const tarjeta = elemento('article', undefined, 'carrera-card');

  const img = document.createElement('img');
  img.src = 'imagenes/cursos/' + carrera.imagen + '.svg';
  img.alt = 'Ilustración de la carrera de ' + carrera.nombre;
  img.loading = 'lazy';
  tarjeta.appendChild(img);

  const cuerpo = elemento('div', undefined, 'cuerpo');
  cuerpo.appendChild(elemento('h3', carrera.nombre));
  cuerpo.appendChild(elemento('p', carrera.resumen));
  cuerpo.appendChild(elemento('span', 'Costo por crédito: ' + fmt(carrera.credito), 'etiqueta-costo'));

  // Cursos y costos de la carrera (desplegable)
  const detalle = document.createElement('details');
  detalle.appendChild(elemento('summary', 'Ver cursos y costos'));
  [1, 2].forEach(ciclo => {
    const cursos = cursosDeCarrera(carrera.nombre, ciclo);
    detalle.appendChild(elemento('h4', 'Ciclo ' + ciclo));
    const lista = document.createElement('ul');
    let creditos = 0;
    cursos.forEach(c => {
      creditos += c.creditos;
      lista.appendChild(elemento('li', c.nombre + ' — ' + c.creditos + ' créditos — ' + fmt(c.creditos * carrera.credito)));
    });
    detalle.appendChild(lista);
    detalle.appendChild(elemento('p', 'Ciclo ' + ciclo + ' completo: ' + creditos + ' créditos = ' + fmt(creditos * carrera.credito)));
  });
  cuerpo.appendChild(detalle);

  // Botón "Matricularse": abre el formulario con la carrera ya elegida
  const boton = elemento('button', 'Matricularse', 'btn-primario btn-matricularse');
  boton.type = 'button';
  boton.addEventListener('click', () => {
    window.location.href = 'matricula.html?carrera=' + encodeURIComponent(carrera.nombre);
  });
  cuerpo.appendChild(boton);

  tarjeta.appendChild(cuerpo);
  contenedor.appendChild(tarjeta);
});

// Botones de la portada
document.getElementById('btnIrMatricula').addEventListener('click', () => { window.location.href = 'matricula.html'; });
document.getElementById('btnIrLogin').addEventListener('click', () => { window.location.href = 'login.html'; });
document.getElementById('btnIrCarreras').addEventListener('click', () => {
  document.getElementById('carreras').scrollIntoView({ behavior: 'smooth' });
});
