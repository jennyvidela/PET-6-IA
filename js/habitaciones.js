const sliders = document.querySelectorAll('.sliderHabitacion');

// Cada galería conserva sus propias imágenes y su propio contador.
function inicializarSlider(slider) {
    const imagenPrincipal = slider.querySelector('.imagenPrincipal img');
    const miniaturas = slider.querySelectorAll('.botonMiniatura');
    const botonAnterior = slider.querySelector('.botonAnterior');
    const botonSiguiente = slider.querySelector('.botonSiguiente');
    const estadoSlider = slider.querySelector('.estadoSlider');
    const imagenes = [{src: imagenPrincipal.src, alt: imagenPrincipal.alt, esPlano: false}];

    miniaturas.forEach(miniatura => {
        const imagen = miniatura.querySelector('img');
        imagenes.push({src: imagen.src, alt: imagen.alt, esPlano: miniatura.classList.contains('miniaturaPlano')});
    });

    let contadorImagen = 0;
    const cantidadImagenes = imagenes.length;

    function actualizarMiniaturas() {
        miniaturas.forEach(miniatura => {
            const activa = Number(miniatura.dataset.indice) === contadorImagen;
            miniatura.setAttribute('aria-pressed', String(activa));
        });
    }

    function mostrarImagen(indice) {
        contadorImagen = indice;
        imagenPrincipal.src = imagenes[contadorImagen].src;
        imagenPrincipal.alt = imagenes[contadorImagen].alt;
        imagenPrincipal.classList.toggle('imagenPlano', imagenes[contadorImagen].esPlano);
        actualizarMiniaturas();
        estadoSlider.textContent = `Imagen ${contadorImagen + 1} de ${cantidadImagenes}: ${imagenPrincipal.alt}`;
    }

    // Las flechas vuelven al extremo opuesto al llegar al límite.
    function imagenSiguiente() {
        mostrarImagen((contadorImagen + 1) % cantidadImagenes);
    }

    function imagenAnterior() {
        mostrarImagen((contadorImagen - 1 + cantidadImagenes) % cantidadImagenes);
    }

    botonAnterior.addEventListener('click', imagenAnterior);
    botonSiguiente.addEventListener('click', imagenSiguiente);
    miniaturas.forEach(miniatura => {
        miniatura.addEventListener('click', () => {
            mostrarImagen(Number(miniatura.dataset.indice));
        });
        miniatura.disabled = false;
    });
    actualizarMiniaturas();
    botonAnterior.disabled = false;
    botonSiguiente.disabled = false;
}

sliders.forEach(inicializarSlider);
