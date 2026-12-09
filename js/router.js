// rutas: #/  #/stands  #/stands/id  #/agenda/dia  #/mapa

import { vistaInicio, vistaListado, vistaDetalle, vistaAgenda, vistaMapa, vistaNoEncontrada } from './vistas.js';

let datos;

export function iniciarRouter(datosFeria) {
    datos = datosFeria;

    // cambia el hash al dar clic en un enlace o al regresar con atras
    window.addEventListener('hashchange', mostrarPantalla);
    mostrarPantalla();
}

function mostrarPantalla() {
    // #/stands/tacos-dona-mary queda como ["#", "stands", "tacos-dona-mary"]
    const partes = location.hash.split('/');
    const seccion = partes[1] || '';
    const id = partes[2];

    if (seccion == '') {
        vistaInicio(datos);
    } else if (seccion == 'stands' && !id) {
        vistaListado(datos);
    } else if (seccion == 'stands') {
        vistaDetalle(datos, id);
    } else if (seccion == 'agenda') {
        vistaAgenda(datos, id || 'viernes');
    } else if (seccion == 'mapa') {
        vistaMapa();
    } else {
        vistaNoEncontrada();
    }

    marcarMenu(seccion || 'inicio');
    window.scrollTo(0, 0);
}

// marca en el menu donde estamos
function marcarMenu(seccion) {
    const enlaces = document.querySelectorAll('header nav a');
    enlaces.forEach((enlace) => {
        if (enlace.id == 'menu-' + seccion) {
            enlace.classList.add('activo');
        } else {
            enlace.classList.remove('activo');
        }
    });
}
