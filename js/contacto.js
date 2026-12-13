const formularioContacto = document.querySelector('#formularioContacto');
const nombre = document.querySelector('#nombre');
const fechaEntrada = document.querySelector('#fechaEntrada');
const fechaSalida = document.querySelector('#fechaSalida');
const mensajeEnviado = formularioContacto.querySelector('.mensajeEnviado');
const botonEnviar = formularioContacto.querySelector('.botonEnviar');

// Obtener la fecha local sin convertirla a UTC.
function fechaActualContacto() {
    const hoy = new Date();
    return `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}-${String(hoy.getDate()).padStart(2, '0')}`;
}

// Las fechas son opcionales; no se modifican los valores introducidos.
function validarFechasContacto() {
    const hoy = fechaActualContacto();
    fechaEntrada.min = hoy;
    fechaSalida.min = hoy;
    fechaSalida.setCustomValidity('');

    if (fechaEntrada.value && fechaSalida.value &&
        fechaSalida.value <= fechaEntrada.value) {
        fechaSalida.setCustomValidity('La salida debe ser posterior a la entrada.');
    }
}

function validarFormulario() {
    nombre.setCustomValidity(nombre.value.trim() === ''
        ? 'Introduce tu nombre.' : '');
    validarFechasContacto();
    return formularioContacto.reportValidity();
}

function mostrarMensajeEnviado() {
    mensajeEnviado.textContent = 'Gracias por tu consulta. El formulario se ha completado correctamente. Este envío es una simulación y no se ha enviado ningún mensaje real.';
}

function limpiarFormulario() {
    formularioContacto.reset();
    nombre.setCustomValidity('');
    validarFechasContacto();
}

formularioContacto.addEventListener('input', () => {
    mensajeEnviado.textContent = '';
    nombre.setCustomValidity('');
    validarFechasContacto();
});

formularioContacto.addEventListener('change', validarFechasContacto);

formularioContacto.addEventListener('submit', evento => {
    evento.preventDefault();
    if (validarFormulario()) {
        limpiarFormulario();
        mostrarMensajeEnviado();
    }
});

validarFechasContacto();
botonEnviar.disabled = false;
