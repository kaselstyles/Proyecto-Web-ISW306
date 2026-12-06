
// =================================
// GYM WEBSITE - FASE 2
// JavaScript principal
// =================================

console.log("Gym Website - Fase 2 cargada");

// Funcion 1: validar campos obligatorios
function validarCampo(valor) {
    return valor.trim() !== "";
}

// Funcion 2: validar correo electronico
function validarCorreo(correo) {
    const formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return formato.test(correo);
}

// Funcion 3: mostrar mensajes en pantalla
function mostrarMensaje(elemento, mensaje) {
    elemento.textContent = mensaje;
}
