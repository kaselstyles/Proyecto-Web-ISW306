// NOVA GYM - FASE 2
// Responsable: Gilberto Paulino
// Validación del formulario de contacto y pedidos

// Función 1: Comprobar si un campo está vacío
function validarCampo(valor) {
    return valor.trim() !== "";
}

// Función 2: Validar el formato del correo
function validarCorreo(correo) {
    const formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return formato.test(correo.trim());
}

// Función 3: Validar el número de teléfono
function validarTelefono(telefono) {
    const formato = /^\d{3}-?\d{3}-?\d{4}$/;
    return formato.test(telefono.trim());
}

// Función 4: Validar la cantidad solicitada
function validarCantidad(cantidad) {
    const numero = Number(cantidad);
    return Number.isInteger(numero) && numero >= 1;
}

// Función 5: Mostrar un mensaje de error
function mostrarError(campo, mensaje) {
    const elemento = document.getElementById(campo);
    const error = document.getElementById("error-" + campo);

    elemento.classList.add("campo-error");
    elemento.setAttribute("aria-invalid", "true");
    elemento.setAttribute("aria-describedby", error.id);
    error.textContent = mensaje;
}

// Función 6: Limpiar los mensajes de error
function limpiarError(campo) {
    const elemento = document.getElementById(campo);
    const error = document.getElementById("error-" + campo);

    elemento.classList.remove("campo-error");
    elemento.removeAttribute("aria-invalid");
    elemento.removeAttribute("aria-describedby");
    error.textContent = "";
}

// Activar la validación cuando cargue la página
document.addEventListener("DOMContentLoaded", function() {

    const formulario = document.getElementById("formulario-pedido");

    // Evitar errores en páginas sin formulario
    if (!formulario) {
        return;
    }

    // Elementos de la ventana emergente
    const modal = document.getElementById("mensaje-exito");
    const botonCerrar = document.getElementById("cerrar-modal");

    // Cerrar la ventana al presionar Aceptar
    botonCerrar.addEventListener("click", function() {
        modal.close();
    });

    // Validar los datos al enviar el formulario
    formulario.addEventListener("submit", function(evento) {

        // Evitar el envío automático del formulario
        evento.preventDefault();

        const nombre = document.getElementById("nombre").value;
        const correo = document.getElementById("correo").value;
        const telefono = document.getElementById("telefono").value;
        const producto = document.getElementById("producto").value;
        const cantidad = document.getElementById("cantidad").value;

        let valido = true;

        // Limpiar los errores anteriores
        limpiarError("nombre");
        limpiarError("correo");
        limpiarError("telefono");
        limpiarError("producto");
        limpiarError("cantidad");

        // Validar nombre
        if (!validarCampo(nombre)) {
            mostrarError("nombre", "Ingrese su nombre completo.");
            valido = false;
        }

        // Validar correo
        if (!validarCampo(correo)) {
            mostrarError("correo", "Ingrese su correo electrónico.");
            valido = false;
        } else if (!validarCorreo(correo)) {
            mostrarError("correo", "Ingrese un correo electrónico válido.");
            valido = false;
        }

        // Validar teléfono
        if (!validarCampo(telefono)) {
            mostrarError("telefono", "Ingrese su número de teléfono.");
            valido = false;
        } else if (!validarTelefono(telefono)) {
            mostrarError("telefono", "Utilice el formato 809-000-0000.");
            valido = false;
        }

        // Validar producto
        if (!validarCampo(producto)) {
            mostrarError("producto", "Seleccione un producto de interés.");
            valido = false;
        }

        // Validar cantidad
        if (!validarCantidad(cantidad)) {
            mostrarError("cantidad", "Ingrese una cantidad entera mayor o igual a 1.");
            valido = false;
        }

        // Mostrar la ventana emergente si los datos son correctos
        if (valido) {
            formulario.reset();
            modal.showModal();
        } else {
            formulario.querySelector(".campo-error").focus();
        }

    });

});