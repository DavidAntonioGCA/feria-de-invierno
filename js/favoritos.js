// favoritos en localStorage

export function obtenerFavoritos() {
    const cadena = localStorage.getItem('favoritos');
    let arrFavoritos = JSON.parse(cadena);
    if (arrFavoritos == null || arrFavoritos == undefined)
        arrFavoritos = [];
    return arrFavoritos;
}

export function esFavorito(id) {
    return obtenerFavoritos().includes(id);
}

export function alternarFavorito(id) {
    let arrFavoritos = obtenerFavoritos();

    if (arrFavoritos.includes(id)) {
        arrFavoritos = arrFavoritos.filter((favorito) => favorito != id);
    } else {
        arrFavoritos.push(id);
    }

    localStorage.setItem('favoritos', JSON.stringify(arrFavoritos));
}
