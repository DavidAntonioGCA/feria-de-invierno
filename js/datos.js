// datos de la feria

export const CATEGORIAS = {
    comida: 'Comida',
    bebidas: 'Bebidas',
    artesanias: 'Artesanías',
    juegos: 'Juegos',
    ropa: 'Ropa y accesorios'
};

export const DIAS = {
    viernes: 'Viernes 11',
    sabado: 'Sábado 12',
    domingo: 'Domingo 13'
};

export async function cargarDatos() {
    const respStands = await fetch('data/stands.json');
    const stands = await respStands.json();

    const respActividades = await fetch('data/actividades.json');
    const actividades = await respActividades.json();

    return { stands, actividades };
}
