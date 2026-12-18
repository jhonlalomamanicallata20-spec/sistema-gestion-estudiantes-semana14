
// ============================================
// SISTEMA DE GESTIÓN DE ESTUDIANTES
// SEMANA 16 - CALIDAD, SEGURIDAD Y ESTÁNDARES
// ============================================


// ============================================
// CONFIGURACIÓN DE LA API REST
// ============================================

// Detectamos si el sistema se ejecuta localmente
// o desde el frontend publicado en Render.

const API_URL = ["localhost", "127.0.0.1"].includes(window.location.hostname)
    ? "http://localhost:8080/api/estudiantes"
    : "https://backend-estudiantes-semana14.onrender.com/api/estudiantes";


// Obtenemos los elementos principales del HTML.

const formulario = document.getElementById("formEstudiante");
const tabla = document.getElementById("tablaEstudiantes");
const botonGuardar = document.getElementById("btnGuardar");


// Cargamos los estudiantes al iniciar la página.

document.addEventListener("DOMContentLoaded", listarEstudiantes);


// ============================================
// FUNCIÓN PARA MOSTRAR MENSAJES SEGUROS
// ============================================

function mostrarMensaje(texto, tipo) {

    // Creamos una alerta de Bootstrap.

    const alerta = document.createElement("div");

    alerta.className = `alert alert-${tipo}`;

    // Conservamos los saltos de línea de los mensajes.

    alerta.style.whiteSpace = "pre-line";

    // textContent evita interpretar código HTML malicioso.

    alerta.textContent = texto;

    // Reemplazamos la notificación anterior.

    document.getElementById("mensaje").replaceChildren(alerta);

}


// ============================================
// FUNCIÓN PARA VALIDAR LOS DATOS
// ============================================

function validarEstudiante(estudiante) {

    const errores = [];


    // Validación de nombres.

    if (!estudiante.nombres) {

        errores.push("Los nombres son obligatorios.");

    } else if (
        estudiante.nombres.length < 2 ||
        estudiante.nombres.length > 60
    ) {

        errores.push(
            "Los nombres deben tener entre 2 y 60 caracteres."
        );

    }


    // Validación de apellidos.

    if (!estudiante.apellidos) {

        errores.push("Los apellidos son obligatorios.");

    } else if (
        estudiante.apellidos.length < 2 ||
        estudiante.apellidos.length > 60
    ) {

        errores.push(
            "Los apellidos deben tener entre 2 y 60 caracteres."
        );

    }


    // Validación del DNI.

    if (!/^[0-9]{8}$/.test(estudiante.dni)) {

        errores.push(
            "El DNI debe contener exactamente 8 dígitos."
        );

    }


    // Validación del correo electrónico.

    if (!estudiante.correo) {

        errores.push("El correo electrónico es obligatorio.");

    } else if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(estudiante.correo)
    ) {

        errores.push("El correo electrónico no es válido.");

    } else if (estudiante.correo.length > 150) {

        errores.push(
            "El correo no debe superar los 150 caracteres."
        );

    }


    // Validación de la carrera.

    if (!estudiante.carrera) {

        errores.push("La carrera es obligatoria.");

    } else if (estudiante.carrera.length > 100) {

        errores.push(
            "La carrera no debe superar los 100 caracteres."
        );

    }


    // Devolvemos todos los errores encontrados.

    return errores;

}


// ============================================
// FUNCIÓN PARA PROCESAR ERRORES DE LA API
// ============================================

async function obtenerMensajeError(respuesta) {

    // Mensaje alternativo según el código HTTP.

    const mensajes = {

        400: "Los datos enviados no son válidos.",

        404: "El estudiante solicitado no existe.",

        409: "El DNI o correo electrónico ya está registrado.",

        500: "Ocurrió un error interno en el servidor."

    };


    let mensaje = mensajes[respuesta.status]
        || `Ocurrió un error HTTP ${respuesta.status}.`;


    try {

        // Intentamos leer el JSON personalizado de Spring Boot.

        const error = await respuesta.json();


        // Obtenemos el mensaje principal.

        if (typeof error.mensaje === "string" && error.mensaje) {

            mensaje = error.mensaje;

        }


        // Obtenemos los errores específicos de cada campo.

        if (
            error.detalles &&
            typeof error.detalles === "object"
        ) {

            const detalles = Object.values(error.detalles)
                .filter(detalle => typeof detalle === "string");


            if (detalles.length > 0) {

                mensaje += "\n\n" + detalles
                    .map(detalle => "• " + detalle)
                    .join("\n");

            }

        }

    } catch {

        // Si la respuesta no contiene JSON válido,
        // conservamos el mensaje alternativo.

    }


    return mensaje;

}


// ============================================
// FUNCIÓN PARA CONTROLAR ERRORES DE CONEXIÓN
// ============================================

function manejarError(error) {

    if (error instanceof TypeError) {

        mostrarMensaje(

            "No se pudo establecer conexión con el servidor. " +
            "Verifique que el backend esté funcionando " +
            "y que exista conexión a la red.",

            "danger"

        );

    } else {

        mostrarMensaje(

            error.message || "Ocurrió un error inesperado.",

            "danger"

        );

    }

}


// ============================================
// GET: LISTAR TODOS LOS ESTUDIANTES
// ============================================

async function listarEstudiantes() {

    try {

        // Consultamos la API REST.

        const respuesta = await fetch(API_URL);


        // Procesamos los errores HTTP.

        if (!respuesta.ok) {

            throw new Error(
                await obtenerMensajeError(respuesta)
            );

        }


        // Convertimos la respuesta JSON.

        const estudiantes = await respuesta.json();


        // Verificamos que la respuesta sea una lista.

        if (!Array.isArray(estudiantes)) {

            throw new Error(
                "El servidor devolvió una respuesta inesperada."
            );

        }


        // Limpiamos la tabla de forma segura.

        tabla.replaceChildren();


        // Recorremos todos los estudiantes.

        estudiantes.forEach(estudiante => {

            const fila = document.createElement("tr");


            // Organizamos los datos del estudiante.

            const datos = [

                estudiante.id,

                estudiante.nombres,

                estudiante.apellidos,

                estudiante.dni,

                estudiante.correo,

                estudiante.carrera || "Sin especificar"

            ];


            // Creamos las celdas utilizando textContent.

            datos.forEach(dato => {

                const celda = document.createElement("td");

                celda.textContent = dato ?? "";

                fila.appendChild(celda);

            });


            // Creamos la columna de acciones.

            const acciones = document.createElement("td");

            acciones.className = "acciones";


            // ====================================
            // BOTÓN EDITAR
            // ====================================

            const editar = document.createElement("button");

            editar.type = "button";

            editar.className = "btn btn-warning btn-sm";

            editar.textContent = "Editar";

            editar.addEventListener("click", () => {

                editarEstudiante(estudiante.id);

            });


            // ====================================
            // BOTÓN ELIMINAR
            // ====================================

            const eliminar = document.createElement("button");

            eliminar.type = "button";

            eliminar.className = "btn btn-danger btn-sm";

            eliminar.textContent = "Eliminar";

            eliminar.addEventListener("click", () => {

                eliminarEstudiante(estudiante.id);

            });


            // Agregamos los botones a la tabla.

            acciones.append(editar, eliminar);

            fila.appendChild(acciones);

            tabla.appendChild(fila);

        });


        // ====================================
        // TABLA SIN REGISTROS
        // ====================================

        if (estudiantes.length === 0) {

            const fila = document.createElement("tr");

            const celda = document.createElement("td");

            celda.colSpan = 7;

            celda.className = "text-center";

            celda.textContent = "No hay estudiantes registrados.";

            fila.appendChild(celda);

            tabla.appendChild(fila);

        }


        // Actualizamos el contador de estudiantes.

        document.getElementById("totalEstudiantes").textContent =
            "Total de estudiantes: " + estudiantes.length;


    } catch (error) {

        manejarError(error);

    }

}


// ============================================
// POST Y PUT: REGISTRAR O ACTUALIZAR
// ============================================

formulario.addEventListener("submit", async function(evento) {

    // Evitamos que el navegador recargue la página.

    evento.preventDefault();


    // Evitamos envíos repetidos.

    if (botonGuardar.disabled) {

        return;

    }


    // Obtenemos el ID oculto del formulario.

    const id = document.getElementById("id").value;


    // Capturamos los datos y eliminamos espacios externos.

    const estudiante = {

        nombres: document.getElementById("nombres").value.trim(),

        apellidos: document.getElementById("apellidos").value.trim(),

        dni: document.getElementById("dni").value.trim(),

        correo: document.getElementById("correo").value.trim(),

        carrera: document.getElementById("carrera").value.trim()

    };


    // ====================================
    // VALIDACIÓN DE DATOS
    // ====================================

    const errores = validarEstudiante(estudiante);


    // Si existen errores, no enviamos la petición.

    if (errores.length > 0) {

        mostrarMensaje(

            "Corrija los siguientes datos:\n\n" +
            errores.map(error => "• " + error).join("\n"),

            "warning"

        );

        return;

    }


    // ====================================
    // SELECCIÓN DEL MÉTODO HTTP
    // ====================================

    const metodo = id ? "PUT" : "POST";

    const url = id ? `${API_URL}/${id}` : API_URL;


    // Deshabilitamos el botón durante la petición.

    botonGuardar.disabled = true;


    try {

        // Enviamos los datos al backend.

        const respuesta = await fetch(url, {

            method: metodo,

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(estudiante)

        });


        // Procesamos los errores personalizados.

        if (!respuesta.ok) {

            throw new Error(
                await obtenerMensajeError(respuesta)
            );

        }


        // Mostramos el mensaje de éxito.

        mostrarMensaje(

            id
                ? "Estudiante actualizado correctamente."
                : "Estudiante registrado correctamente.",

            "success"

        );


        // Limpiamos el formulario.

        limpiarFormulario();


        // Actualizamos la lista de estudiantes.

        await listarEstudiantes();


    } catch (error) {

        manejarError(error);


    } finally {

        // Habilitamos nuevamente el botón.

        botonGuardar.disabled = false;

    }

});


// ============================================
// GET POR ID: BUSCAR ESTUDIANTE PARA EDITAR
// ============================================

async function editarEstudiante(id) {

    if (botonGuardar.disabled) {

        return;

    }


    try {

        // Consultamos un estudiante específico.

        const respuesta = await fetch(`${API_URL}/${id}`);


        // Procesamos el error 404 u otros errores HTTP.

        if (!respuesta.ok) {

            throw new Error(
                await obtenerMensajeError(respuesta)
            );

        }


        const estudiante = await respuesta.json();


        // Cargamos los datos en el formulario.

        document.getElementById("id").value =
            estudiante.id;

        document.getElementById("nombres").value =
            estudiante.nombres;

        document.getElementById("apellidos").value =
            estudiante.apellidos;

        document.getElementById("dni").value =
            estudiante.dni;

        document.getElementById("correo").value =
            estudiante.correo;

        document.getElementById("carrera").value =
            estudiante.carrera || "";


        // Cambiamos el formulario al modo edición.

        document.getElementById("tituloFormulario").textContent =
            "Editar estudiante";

        botonGuardar.textContent = "Guardar cambios";


        // Eliminamos notificaciones anteriores.

        document.getElementById("mensaje").replaceChildren();


        // Desplazamos la página hacia el formulario.

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });


    } catch (error) {

        manejarError(error);

    }

}


// ============================================
// DELETE: ELIMINAR UN ESTUDIANTE
// ============================================

async function eliminarEstudiante(id) {

    if (botonGuardar.disabled) {

        return;

    }


    // Solicitamos confirmación al usuario.

    const confirmar = confirm(

        "¿Está seguro de eliminar este estudiante?"

    );


    if (!confirmar) {

        return;

    }


    try {

        // Enviamos una petición DELETE.

        const respuesta = await fetch(`${API_URL}/${id}`, {

            method: "DELETE"

        });


        // Procesamos los errores de la API.

        if (!respuesta.ok) {

            throw new Error(
                await obtenerMensajeError(respuesta)
            );

        }


        // Si el estudiante eliminado estaba siendo editado,
        // limpiamos el formulario.

        if (document.getElementById("id").value === String(id)) {

            limpiarFormulario();

        }


        // Mostramos el mensaje de éxito.

        mostrarMensaje(

            "Estudiante eliminado correctamente.",

            "success"

        );


        // Actualizamos la lista.

        await listarEstudiantes();


    } catch (error) {

        manejarError(error);

    }

}


// ============================================
// FUNCIÓN PARA LIMPIAR EL FORMULARIO
// ============================================

function limpiarFormulario() {

    // Restablecemos todos los campos.

    formulario.reset();


    // Eliminamos el ID seleccionado.

    document.getElementById("id").value = "";


    // Restauramos el título original.

    document.getElementById("tituloFormulario").textContent =
        "Registrar estudiante";


    // Restauramos el texto del botón.

    botonGuardar.textContent = "Registrar estudiante";

}


// ============================================
// EVENTOS DE LOS BOTONES ADICIONALES
// ============================================

// Botón Cancelar.

document.getElementById("btnCancelar")
    .addEventListener("click", () => {

        if (botonGuardar.disabled) {

            return;

        }

        limpiarFormulario();

        document.getElementById("mensaje").replaceChildren();

    });


// Botón Actualizar lista.

document.getElementById("btnActualizar")
    .addEventListener("click", listarEstudiantes);


// ============================================
// FIN DEL CÓDIGO JAVASCRIPT
// ============================================
