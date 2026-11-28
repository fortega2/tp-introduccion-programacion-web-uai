const cambiarEstadoMenu = (boton, navegacion, abrir) => {
    boton.setAttribute('aria-expanded', String(abrir));
    navegacion.classList.toggle('navegacion--abierta', abrir);
};

const menuEstaAbierto = (boton) => boton.getAttribute('aria-expanded') === 'true';

const alternarMenu = (boton, navegacion) => {
    cambiarEstadoMenu(boton, navegacion, !menuEstaAbierto(boton));
};

const cerrarMenuConEscape = (evento, boton, navegacion) => {
    if (evento.key === 'Escape' && menuEstaAbierto(boton)) {
        cambiarEstadoMenu(boton, navegacion, false);
        boton.focus();
    }
};

const iniciarMenu = () => {
    const boton = document.querySelector('.boton-menu');
    const navegacion = document.querySelector('.navegacion');

    if (boton && navegacion) {
        boton.hidden = false;

        boton.addEventListener('click', () => alternarMenu(boton, navegacion));
        document.addEventListener('keydown', (evento) => cerrarMenuConEscape(evento, boton, navegacion));
    }
};

document.addEventListener('DOMContentLoaded', iniciarMenu);
