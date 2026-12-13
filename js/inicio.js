const formularioReservas = document.querySelector('.formularioReservas');
const fechaEntrada = document.querySelector('#entrada');
const fechaSalida = document.querySelector('#salida');
const huespedes = document.querySelector('#huespedes');
const mensajeReservas = document.querySelector('#mensajeReservas');
const botonReservas = formularioReservas.querySelector('button');

// Convertir una fecha local al formato de los campos date.
function formatearFecha(fecha) {
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const dia = String(fecha.getDate()).padStart(2, '0');
    return `${fecha.getFullYear()}-${mes}-${dia}`;
}

function diaSiguiente(valor) {
    const fecha = new Date(valor + 'T00:00:00');
    fecha.setDate(fecha.getDate() + 1);
    return formatearFecha(fecha);
}

function establecerFechasIniciales() {
    fechaEntrada.min = formatearFecha(new Date());
    fechaEntrada.value = fechaEntrada.min;
    fechaSalida.value = diaSiguiente(fechaEntrada.value);
    actualizarFechaSalida();
}

// Ajustar la fecha mínima sin borrar una salida que siga siendo válida.
function actualizarFechaSalida() {
    fechaEntrada.min = formatearFecha(new Date());
    const entrada = fechaEntrada.value;
    const base = entrada && entrada >= fechaEntrada.min ? entrada : fechaEntrada.min;
    fechaSalida.min = diaSiguiente(base);
    if (fechaSalida.value && fechaSalida.value < fechaSalida.min) {
        fechaSalida.value = fechaSalida.min;
    }
}

function validarFechas() {
    fechaEntrada.min = formatearFecha(new Date());
    return fechaEntrada.value !== '' && fechaEntrada.value >= fechaEntrada.min &&
        fechaSalida.value !== '' && fechaSalida.value > fechaEntrada.value;
}

function mostrarMensajeReserva(texto) {
    mensajeReservas.textContent = texto;
}

fechaEntrada.addEventListener('change', actualizarFechaSalida);
formularioReservas.addEventListener('input', () => mostrarMensajeReserva(''));
formularioReservas.addEventListener('submit', evento => {
    evento.preventDefault();
    if (!validarFechas()) {
        mostrarMensajeReserva('Selecciona una entrada válida y una salida posterior.');
        formularioReservas.reportValidity();
        return;
    }
    if (!Array.from(huespedes.options).some(opcion => opcion.value === huespedes.value && !opcion.disabled && opcion.value !== '')) {
        mostrarMensajeReserva('Selecciona una opción de huéspedes disponible.');
        return;
    }
    mostrarMensajeReserva('Consulta completada. Esta es una simulación: no se ha realizado ninguna reserva.');
});

establecerFechasIniciales();
botonReservas.disabled = false;

// Reproductor de vídeo del hotel.
const botonReproducir = document.querySelector('.botonReproducir');
const modalVideo = document.querySelector('#modalVideo');
const videoHotel = document.querySelector('#videoHotel');
const botonCerrarVideo = document.querySelector('.botonCerrarVideo');
const mensajeVideo = document.querySelector('#mensajeVideo');

function abrirVideo() {
    mensajeVideo.textContent = '';
    modalVideo.showModal();
    videoHotel.play().catch(() => {
        if (modalVideo.open) {
            mensajeVideo.textContent = 'Pulsa el control de reproducción para iniciar el vídeo.';
        }
    });
}

function cerrarVideo() {
    videoHotel.pause();
    videoHotel.currentTime = 0;
    modalVideo.close();
    botonReproducir.focus();
}

botonReproducir.addEventListener('click', abrirVideo);
botonCerrarVideo.addEventListener('click', cerrarVideo);

// Escape utiliza el mismo cierre que el botón.
modalVideo.addEventListener('cancel', evento => {
    evento.preventDefault();
    cerrarVideo();
});

videoHotel.addEventListener('playing', () => {
    mensajeVideo.textContent = '';
});
// El error de una fuente no se propaga al elemento video.
function mostrarErrorVideo() {
    mensajeVideo.textContent = 'No se ha podido cargar el vídeo.';
}

videoHotel.addEventListener('error', mostrarErrorVideo);
videoHotel.querySelector('source').addEventListener('error', mostrarErrorVideo);

botonReproducir.disabled = false;
