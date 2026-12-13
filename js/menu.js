const botonMenu = document.querySelector('.botonMenu');
const menuPrincipal = document.querySelector('#menuPrincipal');
const enlacesMenu = menuPrincipal.querySelectorAll('a');
const pantallaMovil = window.matchMedia('(max-width: 768px)');
let menuAbierto = false;

// Mostrar la navegación y actualizar el estado del botón.
function abrirMenu() {
    menuAbierto = true;
    menuPrincipal.hidden = false;
    botonMenu.setAttribute('aria-expanded', 'true');
    botonMenu.setAttribute('aria-label', 'Cerrar menú');
    botonMenu.querySelector('span').textContent = '×';
}

// Ocultar la navegación móvil sin dejar enlaces accesibles al teclado.
function cerrarMenu() {
    menuAbierto = false;
    menuPrincipal.hidden = pantallaMovil.matches;
    botonMenu.setAttribute('aria-expanded', 'false');
    botonMenu.setAttribute('aria-label', 'Abrir menú');
    botonMenu.querySelector('span').textContent = '☰';
}

function alternarMenu() {
    if (menuAbierto) {
        cerrarMenu();
    } else {
        abrirMenu();
    }
}

// Restablecer el menú al cruzar el breakpoint de 768 px.
function restablecerMenu() {
    const focoEnMenu = menuPrincipal.contains(document.activeElement);
    const focoEnBoton = document.activeElement === botonMenu;
    botonMenu.hidden = !pantallaMovil.matches;
    cerrarMenu();
    if (pantallaMovil.matches && focoEnMenu) {
        botonMenu.focus();
    } else if (!pantallaMovil.matches && focoEnBoton) {
        enlacesMenu[0].focus();
    }
}

botonMenu.addEventListener('click', alternarMenu);
enlacesMenu.forEach(enlace => {
    enlace.addEventListener('click', () => {
        if (pantallaMovil.matches) {
            cerrarMenu();
            botonMenu.focus();
        }
    });
});

document.addEventListener('keydown', evento => {
    if (evento.key === 'Escape' && menuAbierto && !document.querySelector('dialog[open]')) {
        cerrarMenu();
        botonMenu.focus();
    }
});

pantallaMovil.addEventListener('change', restablecerMenu);
restablecerMenu();
