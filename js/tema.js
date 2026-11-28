const CLAVE_TEMA = 'tema';

const leerTemaGuardado = () => {
    let tema = null;

    try {
        tema = localStorage.getItem(CLAVE_TEMA);
    } catch (error) {
        tema = null;
    }

    return tema;
};

const guardarTema = (tema) => {
    try {
        localStorage.setItem(CLAVE_TEMA, tema);
    } catch (error) {
        console.info('No se pudo guardar el tema elegido en este navegador.');
    }
};

const aplicarTema = (tema) => {
    document.documentElement.dataset.tema = tema;
};

const temaActual = () => {
    let tema = document.documentElement.dataset.tema;

    if (!tema && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        tema = 'oscuro';
    } else if (!tema) {
        tema = 'claro';
    }

    return tema;
};

const actualizarBoton = (boton) => {
    boton.setAttribute('aria-pressed', String(temaActual() === 'oscuro'));
};

const alternarTema = (boton) => {
    let nuevoTema = 'oscuro';

    if (temaActual() === 'oscuro') {
        nuevoTema = 'claro';
    }

    aplicarTema(nuevoTema);
    guardarTema(nuevoTema);
    actualizarBoton(boton);
};

const iniciarBotonTema = () => {
    const boton = document.querySelector('.boton-tema');

    if (boton) {
        boton.hidden = false;
        actualizarBoton(boton);
        boton.addEventListener('click', () => alternarTema(boton));
    }
};

document.documentElement.classList.add('con-js');

const temaGuardado = leerTemaGuardado();

if (temaGuardado === 'claro' || temaGuardado === 'oscuro') {
    aplicarTema(temaGuardado);
}

document.addEventListener('DOMContentLoaded', iniciarBotonTema);
