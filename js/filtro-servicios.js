
// NOVA GYM - FASE 2
// Responsable: Deivyn Jiménez
// Filtro dinámico de servicios y suplementos

// Función 1: Normalizar texto para las búsquedas
function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

// Función 2: Comprobar si un servicio coincide
function coincideServicio(tarjeta, categoria, busqueda) {
    const tipo = tarjeta.dataset.categoria;
    const contenido = normalizarTexto(tarjeta.textContent);
    const termino = normalizarTexto(busqueda);

    const coincideCategoria =
        categoria === "todos" || tipo === categoria;

    const coincideBusqueda = contenido.includes(termino);

    return coincideCategoria && coincideBusqueda;
}

// Función 3: Mostrar los servicios filtrados
function filtrarServicios(categoria, busqueda) {
    const tarjetas = document.querySelectorAll(
        "#listado-servicios .tarjeta-servicio"
    );

    let resultados = 0;

    tarjetas.forEach(function(tarjeta) {
        const mostrar = coincideServicio(
            tarjeta,
            categoria,
            busqueda
        );

        tarjeta.style.display = mostrar ? "" : "none";

        if (mostrar) {
            resultados++;
        }
    });

    const contador = document.getElementById(
        "contador-servicios"
    );

    const aviso = document.getElementById("sin-servicios");

    contador.textContent =
        `${resultados} resultados encontrados`;

    aviso.hidden = resultados !== 0;
}

// Activar el filtro cuando cargue la página
document.addEventListener("DOMContentLoaded", function() {
    const categoria = document.getElementById(
        "categoria-servicio"
    );

    const buscador = document.getElementById(
        "buscar-servicio"
    );

    // Evitar errores en páginas que no tengan servicios
    if (!categoria || !buscador) {
        return;
    }

    function actualizarFiltro() {
        filtrarServicios(categoria.value, buscador.value);
    }

    categoria.addEventListener("change", actualizarFiltro);
    buscador.addEventListener("input", actualizarFiltro);

    actualizarFiltro();
});
