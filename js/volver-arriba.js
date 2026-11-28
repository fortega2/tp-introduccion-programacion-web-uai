const DISTANCIA_PARA_MOSTRAR = 400;

const actualizarVisibilidad = (boton) => {
    boton.hidden = window.scrollY < DISTANCIA_PARA_MOSTRAR;
};

const tipoDeScroll = () => {
    let tipo = 'smooth';

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        tipo = 'auto';
    }

    return tipo;
};

const volverArriba = () => {
    const marca = document.querySelector('.marca');

    window.scrollTo({ top: 0, behavior: tipoDeScroll() });

    if (marca) {
        marca.focus({ preventScroll: true });
    }
};

const iniciarVolverArriba = () => {
    const boton = document.querySelector('.volver-arriba');

    if (boton) {
        actualizarVisibilidad(boton);
        window.addEventListener('scroll', () => actualizarVisibilidad(boton), { passive: true });
        boton.addEventListener('click', volverArriba);
    }
};

document.addEventListener('DOMContentLoaded', iniciarVolverArriba);
