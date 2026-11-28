const coincideConFiltro = (valoresDelItem, valorElegido) =>
    valorElegido === 'todas' || valoresDelItem.split(' ').includes(valorElegido);

const cumpleFiltros = (articulo, filtrosElegidos) =>
    filtrosElegidos.every(([grupo, valor]) => coincideConFiltro(articulo.dataset[grupo] || '', valor));

const mensajeDeResultados = (visibles, total, nombrePlural) => {
    let mensaje = `Se muestran ${visibles} de ${total} ${nombrePlural}.`;

    if (visibles === 0) {
        mensaje = `No hay ${nombrePlural} que coincidan con estos filtros. Probá con otra combinación.`;
    } else if (visibles === 1) {
        mensaje = `Se muestra 1 de ${total} ${nombrePlural}.`;
    }

    return mensaje;
};

const aplicarFiltros = (formulario, lista, estado) => {
    const filtrosElegidos = [...new FormData(formulario)];
    const items = [...lista.children];
    let visibles = 0;

    items.forEach((item) => {
        const cumple = cumpleFiltros(item.querySelector('article'), filtrosElegidos);

        item.hidden = !cumple;

        if (cumple) {
            visibles += 1;
        }
    });

    estado.textContent = mensajeDeResultados(visibles, items.length, formulario.dataset.plural);
};

const iniciarFiltro = (formulario) => {
    const lista = document.getElementById(formulario.dataset.lista);
    const estado = formulario.querySelector('.filtros__estado');

    if (lista && estado) {
        formulario.hidden = false;
        formulario.addEventListener('change', () => aplicarFiltros(formulario, lista, estado));
        formulario.addEventListener('submit', (evento) => evento.preventDefault());
        aplicarFiltros(formulario, lista, estado);
    }
};

const iniciarFiltros = () => {
    document.querySelectorAll('.filtros').forEach(iniciarFiltro);
};

document.addEventListener('DOMContentLoaded', iniciarFiltros);
