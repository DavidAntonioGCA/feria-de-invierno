// pantallas del sitio

import { CATEGORIAS, DIAS } from './datos.js';
import { obtenerFavoritos, esFavorito, alternarFavorito } from './favoritos.js';

const contenido = document.getElementById('contenido');

function textoFavorito(id) {
    return esFavorito(id) ? '★ Guardado' : '☆ Guardar';
}

function filaStand(stand) {
    return `
        <li class="stand">
            <div>
                <h3><a href="#/stands/${stand.id}">${stand.nombre}</a></h3>
                <p class="categoria">${CATEGORIAS[stand.categoria]}</p>
                <p class="dato">${stand.ubicacion}, ${stand.horario}</p>
            </div>
            <button type="button" class="btn-fav" data-id="${stand.id}" aria-label="Guardar ${stand.nombre} en favoritos">${textoFavorito(stand.id)}</button>
        </li>`;
}

// tabla para la agenda
function tablaActividades(actividades, stands, titulo) {
    let filas = '';
    actividades.forEach((actividad) => {
        const stand = stands.find((s) => s.id == actividad.standId);
        const lugar = stand ? `<a href="#/stands/${stand.id}">${actividad.lugar}</a>` : actividad.lugar;
        filas += `
            <tr>
                <td>${DIAS[actividad.dia]}</td>
                <td>${actividad.hora}</td>
                <td>${actividad.titulo}</td>
                <td>${lugar}</td>
            </tr>`;
    });

    return `
        <table class="tabla">
            <caption>${titulo}</caption>
            <thead>
                <tr>
                    <th scope="col">Día</th>
                    <th scope="col">Hora</th>
                    <th scope="col">Actividad</th>
                    <th scope="col">Lugar</th>
                </tr>
            </thead>
            <tbody>${filas}</tbody>
        </table>`;
}

function activarFavoritos(datos) {
    const botones = document.querySelectorAll('.btn-fav');
    botones.forEach((boton) => {
        boton.addEventListener('click', () => {
            const id = boton.getAttribute('data-id');
            alternarFavorito(id);
            boton.innerHTML = textoFavorito(id);

            const chkFavoritos = document.getElementById('soloFavoritos');
            if (chkFavoritos && chkFavoritos.checked) {
                pintarStands(datos);
            }
        });
    });
}

// inicio

export function vistaInicio(datos) {
    const favoritos = obtenerFavoritos();
    const standsFavoritos = datos.stands.filter((stand) => favoritos.includes(stand.id));
    const actividadesViernes = datos.actividades.filter((a) => a.dia == 'viernes');

    let listaFavoritos = '<p class="vacio">Todavía no guardas stands. Usa el botón ☆ Guardar de cada stand para verlos aquí.</p>';
    if (standsFavoritos.length > 0) {
        listaFavoritos = `<ul class="lista-stands">${standsFavoritos.map(filaStand).join('')}</ul>`;
    }

    contenido.innerHTML = `
        <section class="seccion">
            <h1>Bienvenido a la Feria de Invierno</h1>
            <p>Del 11 al 13 de diciembre, de 10:00 a 22:00 h, en la explanada del Parque Central. Entrada libre.</p>
            <p>Este año participan ${datos.stands.length} stands de comida, bebidas, artesanías, juegos y ropa,
               y hay ${datos.actividades.length} actividades durante los tres días.</p>
            <p>
                <a class="boton" href="#/stands">Ver stands</a>
                <a class="boton" href="#/agenda/viernes">Ver agenda</a>
            </p>
        </section>

        <section class="seccion">
            <h2>Actividades del viernes</h2>
            ${tablaActividades(actividadesViernes, datos.stands, 'Actividades del viernes 11')}
            <p><a href="#/agenda/viernes">Ver agenda completa</a></p>
        </section>

        <section class="seccion">
            <h2>Tus favoritos</h2>
            ${listaFavoritos}
        </section>`;

    document.title = 'Inicio | Feria de Invierno 2026';
    activarFavoritos(datos);
}

// lista de stands

export function vistaListado(datos) {
    contenido.innerHTML = `
        <section class="seccion">
            <h1>Stands</h1>
            <div class="filtros">
                <div class="campo">
                    <label for="busqueda">Buscar</label>
                    <input type="search" id="busqueda" placeholder="Ej. tacos, café, barro">
                </div>
                <div class="campo">
                    <label for="categoria">Categoría</label>
                    <select id="categoria">
                        <option value="">Todas</option>
                        <option value="comida">Comida</option>
                        <option value="bebidas">Bebidas</option>
                        <option value="artesanias">Artesanías</option>
                        <option value="juegos">Juegos</option>
                        <option value="ropa">Ropa y accesorios</option>
                    </select>
                </div>
                <label class="check">
                    <input type="checkbox" id="soloFavoritos"> Solo mis favoritos
                </label>
            </div>
            <p id="resultado" class="dato"></p>
            <ul id="listaStands" class="lista-stands"></ul>
        </section>`;

    document.getElementById('busqueda').addEventListener('input', () => pintarStands(datos));
    document.getElementById('categoria').addEventListener('change', () => pintarStands(datos));
    document.getElementById('soloFavoritos').addEventListener('change', () => pintarStands(datos));

    document.title = 'Stands | Feria de Invierno 2026';
    pintarStands(datos);
}

function pintarStands(datos) {
    const texto = document.getElementById('busqueda').value.toLowerCase();
    const categoria = document.getElementById('categoria').value;
    const soloFavoritos = document.getElementById('soloFavoritos').checked;
    const favoritos = obtenerFavoritos();

    const filtrados = datos.stands.filter((stand) => {
        const nombreYDescripcion = (stand.nombre + ' ' + stand.descripcion).toLowerCase();
        const pasaTexto = texto == '' || nombreYDescripcion.includes(texto);
        const pasaCategoria = categoria == '' || stand.categoria == categoria;
        const pasaFavorito = !soloFavoritos || favoritos.includes(stand.id);
        return pasaTexto && pasaCategoria && pasaFavorito;
    });

    const lista = document.getElementById('listaStands');
    if (filtrados.length > 0) {
        lista.innerHTML = filtrados.map(filaStand).join('');
    } else {
        lista.innerHTML = '<li class="vacio">No hay stands con esos filtros.</li>';
    }

    document.getElementById('resultado').innerHTML = `Mostrando ${filtrados.length} de ${datos.stands.length} stands`;
    activarFavoritos(datos);
}

// detalle de stand

export function vistaDetalle(datos, id) {
    const stand = datos.stands.find((s) => s.id == id);
    if (!stand) {
        vistaNoEncontrada();
        return;
    }

    const actividades = datos.actividades.filter((a) => a.standId == stand.id);
    let seccionActividades = '<p class="vacio">Este stand no tiene actividades programadas.</p>';
    if (actividades.length > 0) {
        seccionActividades = tablaActividades(actividades, datos.stands, 'Actividades de ' + stand.nombre);
    }

    contenido.innerHTML = `
        <p><a href="#/stands">&larr; Volver a stands</a></p>

        <article class="seccion">
            <h1>${stand.nombre}</h1>
            <p class="categoria">${CATEGORIAS[stand.categoria]}</p>
            <p>${stand.descripcion}</p>
            <p><strong>Ubicación:</strong> ${stand.ubicacion}</p>
            <p><strong>Horario:</strong> ${stand.horario}</p>
            <button type="button" class="btn-fav" data-id="${stand.id}" aria-label="Guardar ${stand.nombre} en favoritos">${textoFavorito(stand.id)}</button>
        </article>

        <section class="seccion">
            <h2>Actividades en este stand</h2>
            ${seccionActividades}
        </section>`;

    document.title = stand.nombre + ' | Feria de Invierno 2026';
    activarFavoritos(datos);
}

// agenda

export function vistaAgenda(datos, dia) {
    if (!DIAS[dia]) {
        vistaNoEncontrada();
        return;
    }

    const actividadesDia = datos.actividades.filter((a) => a.dia == dia);

    contenido.innerHTML = `
        <section class="seccion">
            <h1>Agenda de actividades</h1>
            <nav aria-label="Días de la feria">
                <ul class="dias">
                    <li><a href="#/agenda/viernes" class="${dia == 'viernes' ? 'activo' : ''}">Viernes 11</a></li>
                    <li><a href="#/agenda/sabado" class="${dia == 'sabado' ? 'activo' : ''}">Sábado 12</a></li>
                    <li><a href="#/agenda/domingo" class="${dia == 'domingo' ? 'activo' : ''}">Domingo 13</a></li>
                </ul>
            </nav>
            ${tablaActividades(actividadesDia, datos.stands, 'Actividades del ' + DIAS[dia] + ' de diciembre')}
            <p class="dato">Si la actividad es en un stand, da clic en el lugar para ver su información.</p>
        </section>`;

    document.title = 'Agenda | Feria de Invierno 2026';
}

// mapa

export function vistaMapa() {
    contenido.innerHTML = `
        <section class="seccion">
            <h1>Mapa y contacto</h1>
            <figure class="mapa">
                <svg viewBox="0 0 400 300">
                    <title>Plano de la feria con cinco zonas de stands y el escenario</title>
                    <rect x="0" y="0" width="400" height="300" fill="#eeeeee"/>

                    <rect fill="white" stroke="black" stroke-width="2" x="20" y="20" width="110" height="100"/>
                    <text font-size="30" font-weight="bold" text-anchor="middle" x="75" y="65">A</text>
                    <text font-size="14" text-anchor="middle" x="75" y="92">Comida</text>

                    <rect fill="white" stroke="black" stroke-width="2" x="145" y="20" width="110" height="100"/>
                    <text font-size="30" font-weight="bold" text-anchor="middle" x="200" y="65">B</text>
                    <text font-size="14" text-anchor="middle" x="200" y="92">Bebidas</text>

                    <rect fill="white" stroke="black" stroke-width="2" x="270" y="20" width="110" height="100"/>
                    <text font-size="30" font-weight="bold" text-anchor="middle" x="325" y="65">C</text>
                    <text font-size="14" text-anchor="middle" x="325" y="92">Artesanías</text>

                    <rect fill="white" stroke="black" stroke-width="2" x="20" y="140" width="110" height="100"/>
                    <text font-size="30" font-weight="bold" text-anchor="middle" x="75" y="185">D</text>
                    <text font-size="14" text-anchor="middle" x="75" y="212">Juegos</text>

                    <rect fill="white" stroke="black" stroke-width="2" x="145" y="140" width="110" height="100"/>
                    <text font-size="30" font-weight="bold" text-anchor="middle" x="200" y="185">E</text>
                    <text font-size="14" text-anchor="middle" x="200" y="212">Ropa</text>

                    <rect fill="#555555" x="270" y="140" width="110" height="100"/>
                    <text font-size="14" text-anchor="middle" fill="white" x="325" y="195">Escenario</text>

                    <rect fill="#9c1f1a" x="150" y="262" width="100" height="26"/>
                    <text font-size="14" text-anchor="middle" fill="white" x="200" y="280">Entrada</text>
                </svg>
                <figcaption>La entrada principal está sobre la avenida Central.</figcaption>
            </figure>

            <h2>Zonas</h2>
            <ul class="lista-zonas">
                <li>Zona A: Comida</li>
                <li>Zona B: Bebidas</li>
                <li>Zona C: Artesanías</li>
                <li>Zona D: Juegos</li>
                <li>Zona E: Ropa y accesorios</li>
                <li>Escenario principal: conciertos, inauguración y clausura</li>
            </ul>
            <p><a href="#/stands">Ver la lista de stands</a></p>
        </section>

        <section class="seccion">
            <h2>Información y contacto</h2>
            <address>
                <p><strong>Dirección:</strong> Explanada del Parque Central, avenida Central s/n.</p>
                <p><strong>Horario:</strong> del 11 al 13 de diciembre, de 10:00 a 22:00 h.</p>
                <p><strong>Teléfono:</strong> <a href="tel:2281234567">228 123 4567</a></p>
                <p><strong>Correo:</strong> <a href="mailto:contacto@feriadeinvierno.mx">contacto@feriadeinvierno.mx</a></p>
            </address>
        </section>`;

    document.title = 'Mapa y contacto | Feria de Invierno 2026';
}

// error 404

export function vistaNoEncontrada() {
    contenido.innerHTML = `
        <section class="seccion">
            <h1>No encontramos esa página</h1>
            <p>Puede que el enlace esté mal escrito o que el stand ya no participe en la feria.</p>
            <a class="boton" href="#/">Volver al inicio</a>
        </section>`;

    document.title = 'Página no encontrada | Feria de Invierno 2026';
}
