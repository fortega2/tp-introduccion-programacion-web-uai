const cambiarEstadoEvento = ({ boton, detalle }, abrir) => {
    boton.setAttribute('aria-expanded', String(abrir));
    detalle.hidden = !abrir;
};

const eventoEstaAbierto = ({ boton }) => boton.getAttribute('aria-expanded') === 'true';

const todosLosEventosAbiertos = (eventos) => eventos.every(eventoEstaAbierto);

const actualizarControlEventos = (control, eventos) => {
    let texto = 'Desplegar todos los eventos';

    if (todosLosEventosAbiertos(eventos)) {
        texto = 'Plegar todos los eventos';
    }

    control.textContent = texto;
};

const eventoEsDesplegable = (evento) =>
    evento.querySelector('h3') !== null && evento.querySelector('.evento__detalle') !== null;

const prepararEvento = (evento, indice) => {
    const titulo = evento.querySelector('h3');
    const detalle = evento.querySelector('.evento__detalle');
    const boton = document.createElement('button');
    const parEvento = { boton, detalle };

    detalle.id = `evento-detalle-${indice + 1}`;
    boton.type = 'button';
    boton.className = 'evento__boton';
    boton.setAttribute('aria-controls', detalle.id);
    boton.append(...titulo.childNodes);
    titulo.append(boton);
    cambiarEstadoEvento(parEvento, false);

    return parEvento;
};

const alternarEvento = (parEvento, eventos, control) => {
    cambiarEstadoEvento(parEvento, !eventoEstaAbierto(parEvento));

    if (control) {
        actualizarControlEventos(control, eventos);
    }
};

const alternarTodosLosEventos = (eventos, control) => {
    const abrir = !todosLosEventosAbiertos(eventos);

    eventos.forEach((parEvento) => cambiarEstadoEvento(parEvento, abrir));
    actualizarControlEventos(control, eventos);
};

const iniciarLineaDeTiempo = () => {
    const eventos = [...document.querySelectorAll('.evento')].filter(eventoEsDesplegable).map(prepararEvento);
    const control = document.querySelector('.linea-tiempo__control');

    if (eventos.length > 0) {
        eventos.forEach((parEvento) => {
            parEvento.boton.addEventListener('click', () => alternarEvento(parEvento, eventos, control));
        });
    }

    if (eventos.length > 0 && control) {
        control.hidden = false;
        actualizarControlEventos(control, eventos);
        control.addEventListener('click', () => alternarTodosLosEventos(eventos, control));
    }
};

document.addEventListener('DOMContentLoaded', iniciarLineaDeTiempo);
