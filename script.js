let solicitudes = [];

const btnRegistrar = document.getElementById('btnRegistrar');
const btnLimpiar = document.getElementById('btnLimpiar');
const formSoporte = document.getElementById('formSoporte');
const modalMensaje = document.getElementById('modalMensaje');
const modalCuerpo = document.getElementById('modalCuerpo');
const modalTexto = document.getElementById('modalTexto');
const modalIcono = document.getElementById('modalIcono');
const btnCerrarModal = document.getElementById('btnCerrarModal');
const btnDarkMode = document.getElementById('btnDarkMode');

function registrarSolicitud() {
    let nombre = document.getElementById('nombre').value.trim();
    let correo = document.getElementById('correo').value.trim();
    let area = document.getElementById('area').value.trim();
    let tipo = document.getElementById('tipo').value;
    let descripcion = document.getElementById('descripcion').value.trim();

    if (nombre === '' || correo === '' || area === '' || tipo === '' || descripcion === '') {
        mostrarMensaje('Todos los campos son obligatorios.', 'error');
    } else if (!correo.includes('@')) {
        mostrarMensaje('El correo debe contener un "@".', 'error');
    } else {
        let nuevaSolicitud = { nombre: nombre, correo: correo, area: area, tipo: tipo, descripcion: descripcion };
        solicitudes.push(nuevaSolicitud);
        actualizarTabla();
        mostrarMensaje('Solicitud registrada exitosamente.', 'exito');
        limpiarFormulario(); 
    }
}

function limpiarFormulario() {
    formSoporte.reset(); 
    document.getElementById('nombre').focus(); 
}

function mostrarMensaje(texto, tipo) {
    modalTexto.textContent = texto;
    modalIcono.className = 'bi'; 
    modalCuerpo.className = 'modal-contenido';

    if (tipo === 'exito') {
        modalIcono.classList.add('bi-check-circle-fill');
        modalCuerpo.classList.add('modal-exito');
    } else {
        modalIcono.classList.add('bi-exclamation-triangle-fill');
        modalCuerpo.classList.add('modal-error');
    }
    modalMensaje.classList.add('activo');
}

function eliminarSolicitud(index) {
    solicitudes.splice(index, 1);
    actualizarTabla();
    mostrarMensaje('Solicitud eliminada correctamente.', 'exito');
}

function actualizarTabla() {
    const cuerpoTabla = document.getElementById('cuerpoTabla');
    const totalSpan = document.getElementById('totalSolicitudes');
    
    cuerpoTabla.innerHTML = '';

    solicitudes.forEach((solicitud, index) => {
        let fila = document.createElement('tr');
        fila.innerHTML = `
            <td>${index + 1}</td>
            <td><strong>${solicitud.nombre}</strong></td>
            <td>${solicitud.area}</td>
            <td><span class="etiqueta-${solicitud.tipo.toLowerCase()}">${solicitud.tipo}</span></td>
            <td>${solicitud.descripcion}</td>
            <td><button class="btn-eliminar-mockup" onclick="eliminarSolicitud(${index})" title="Eliminar registro"><i class="bi bi-trash3"></i></button></td>
        `;
        cuerpoTabla.appendChild(fila);
    });

    totalSpan.textContent = solicitudes.length;
}

btnDarkMode.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark-mode');
    
    const icono = btnDarkMode.querySelector('i');
    if (document.documentElement.classList.contains('dark-mode')) {
        icono.classList.replace('bi-moon-stars-fill', 'bi-sun-fill');
    } else {
        icono.classList.replace('bi-sun-fill', 'bi-moon-stars-fill');
    }
});

btnRegistrar.addEventListener('click', registrarSolicitud);
btnLimpiar.addEventListener('click', limpiarFormulario);
btnCerrarModal.addEventListener('click', () => { modalMensaje.classList.remove('activo'); });