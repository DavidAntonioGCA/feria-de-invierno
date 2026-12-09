// inicio del sitio

import { cargarDatos } from './datos.js';
import { iniciarRouter } from './router.js';

iniciar();

async function iniciar() {
    try {
        const datos = await cargarDatos();
        iniciarRouter(datos);
    } catch (error) {
        console.error(error);
        document.getElementById('contenido').innerHTML = `
            <p class="aviso">No se pudo cargar la información de la feria. Si abriste el archivo con doble clic,
            ábrelo con un servidor local, por ejemplo Live Server de Visual Studio Code.</p>`;
    }
}
