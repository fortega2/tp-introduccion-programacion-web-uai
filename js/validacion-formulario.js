const MINIMO_NOMBRE = 2;
const MINIMO_MENSAJE = 20;
const MAXIMO_MENSAJE = 1000;

const DEMORA_ENVIO = 800;

const PATRON_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validarNombre = (campo) => {
    const valor = campo.value.trim();
    let error = '';

    if (valor === '') {
        error = 'Escribí tu nombre.';
    } else if (valor.length < MINIMO_NOMBRE) {
        error = `El nombre tiene que tener al menos ${MINIMO_NOMBRE} letras.`;
    }

    return error;
};

const validarEmail = (campo) => {
    const valor = campo.value.trim();
    let error = '';

    if (valor === '') {
        error = 'Escribí tu email para que podamos responderte.';
    } else if (!PATRON_EMAIL.test(valor)) {
        error = 'Revisá el email: tiene que tener el formato nombre@correo.com.';
    }

    return error;
};

const validarMotivo = (campo) => {
    let error = '';

    if (campo.value === '') {
        error = 'Elegí el motivo de tu mensaje.';
    }

    return error;
};

const validarMensaje = (campo) => {
    const largo = campo.value.trim().length;
    let error = '';

    if (largo === 0) {
        error = 'Escribí tu mensaje.';
    } else if (largo < MINIMO_MENSAJE) {
        error = `El mensaje es muy corto: tiene ${largo} caracteres y el mínimo es ${MINIMO_MENSAJE}.`;
    } else if (largo > MAXIMO_MENSAJE) {
        error = `El mensaje es muy largo: tiene ${largo} caracteres y el máximo es ${MAXIMO_MENSAJE}.`;
    }

    return error;
};

const validarAceptacion = (campo) => {
    let error = '';

    if (!campo.checked) {
        error = 'Para enviar el mensaje tenés que aceptar el uso de tus datos.';
    }

    return error;
};

const REGLAS_FORMULARIO = {
    nombre: validarNombre,
    email: validarEmail,
    motivo: validarMotivo,
    mensaje: validarMensaje,
    acepto: validarAceptacion,
};

const mostrarErrorCampo = (campo, mensaje) => {
    document.getElementById(`error-${campo.name}`).textContent = mensaje;
    campo.setAttribute('aria-invalid', String(mensaje !== ''));
};

const validarCampo = (campo) => {
    const mensaje = REGLAS_FORMULARIO[campo.name](campo);

    mostrarErrorCampo(campo, mensaje);

    return mensaje === '';
};

const revalidarSiTieneError = (campo) => {
    if (campo.getAttribute('aria-invalid') === 'true') {
        validarCampo(campo);
    }
};

const mensajeDeErrores = (cantidad) => {
    let mensaje = `No se pudo enviar: revisá los ${cantidad} campos marcados con error.`;

    if (cantidad === 1) {
        mensaje = 'No se pudo enviar: revisá el campo marcado con error.';
    }

    return mensaje;
};

const limpiarFormulario = (formulario, campos) => {
    formulario.reset();
    campos.forEach((campo) => campo.removeAttribute('aria-invalid'));
};

const simularEnvio = (formulario, campos, boton, confirmacion) => {
    const nombre = formulario.elements.nombre.value.trim();

    boton.disabled = true;
    boton.textContent = 'Enviando…';

    setTimeout(() => {
        limpiarFormulario(formulario, campos);
        boton.disabled = false;
        boton.textContent = 'Enviar mensaje';
        confirmacion.textContent = `¡Gracias, ${nombre}! Tu mensaje se envió correctamente. (Es un envío simulado: este sitio no tiene servidor).`;
        confirmacion.focus();
    }, DEMORA_ENVIO);
};

const enviarFormulario = (evento, formulario, campos, aviso, boton, confirmacion) => {
    const validos = campos.map(validarCampo);
    const invalidos = campos.filter((campo, indice) => !validos[indice]);

    evento.preventDefault();
    confirmacion.textContent = '';

    if (invalidos.length > 0) {
        aviso.textContent = mensajeDeErrores(invalidos.length);
        invalidos[0].focus();
    } else {
        aviso.textContent = '';
        simularEnvio(formulario, campos, boton, confirmacion);
    }
};

const iniciarFormulario = () => {
    const formulario = document.querySelector('.formulario');
    const aviso = document.querySelector('.formulario__aviso');
    const boton = document.querySelector('.formulario__enviar');
    const confirmacion = document.querySelector('.formulario__confirmacion');

    if (formulario && aviso && boton && confirmacion) {
        const campos = [...formulario.elements].filter((elemento) => elemento.name in REGLAS_FORMULARIO);

        formulario.noValidate = true;

        campos.forEach((campo) => {
            campo.addEventListener('change', () => validarCampo(campo));
            campo.addEventListener('input', () => revalidarSiTieneError(campo));
        });
        formulario.addEventListener('submit', (evento) => enviarFormulario(evento, formulario, campos, aviso, boton, confirmacion));
    }
};

document.addEventListener('DOMContentLoaded', iniciarFormulario);
