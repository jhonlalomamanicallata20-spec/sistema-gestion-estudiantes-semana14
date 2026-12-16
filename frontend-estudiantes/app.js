
 // ============================================
 // SISTEMA DE GESTIÓN DE ESTUDIANTES
 // SEMANA 14 - GIT Y DESPLIEGUE EN LA NUBE
 // ============================================


// ============================================
// CONFIGURACIÓN DE LA API REST
// ============================================

// Detectamos si el sistema se ejecuta localmente
// o desde el frontend publicado en Render.

const API_URL = ["localhost", "127.0.0.1"].includes(window.location.hostname)
    ? "http://localhost:8080/api/estudiantes"
    : "https://backend-estudiantes-semana14.onrender.com/api/estudiantes";


// Obtenemos los elementos HTML mediante sus identificadores.

const formulario = document.getElementById("formEstudiante");
const tabla = document.getElementById("tablaEstudiantes");


// Cargamos los estudiantes cuando termina de cargar la página.

document.addEventListener("DOMContentLoaded", listarEstudiantes);


// ============================================
// FUNCIÓN PARA MOSTRAR MENSAJES
// ============================================

function mostrarMensaje(texto, tipo) {

    // Creamos dinámicamente un elemento div.
    const alerta = document.createElement("div");

    // Aplicamos las clases de alertas de Bootstrap.
    // success: éxito, danger: error, warning: advertencia.
    alerta.className = `alert alert-${tipo}`;

    // Insertamos el mensaje como texto seguro.
    alerta.textContent = texto;

    // Reemplazamos la notificación anterior.
    document.getElementById("mensaje").replaceChildren(alerta);

}


// ============================================
// GET: LISTAR TODOS LOS ESTUDIANTES
// ============================================

async function listarEstudiantes() {

    try {

        // Realizamos una petición GET al backend.
        const respuesta = await fetch(API_URL);

        // Verificamos que la respuesta sea exitosa.
        if (!respuesta.ok) {
            throw new Error("No se pudo consultar la API");
        }

        // Convertimos la respuesta JSON.
        const estudiantes = await respuesta.json();

        // Limpiamos la tabla para evitar registros duplicados.
        tabla.replaceChildren();

        // Recorremos todos los estudiantes.
        estudiantes.forEach(estudiante => {

            // Creamos una fila HTML.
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

            // Creamos las celdas de la tabla.
            datos.forEach(dato => {

                const celda = document.createElement("td");

                // Insertamos texto de forma segura.
                celda.textContent = dato;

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

            editar.onclick = () => editarEstudiante(estudiante.id);


            // ====================================
            // BOTÓN ELIMINAR
            // ====================================

            const eliminar = document.createElement("button");

            eliminar.type = "button";

            eliminar.className = "btn btn-danger btn-sm";

            eliminar.textContent = "Eliminar";

            eliminar.onclick = () => eliminarEstudiante(estudiante.id);


            // Agregamos los botones a la columna.
            acciones.append(editar, eliminar);

            // Agregamos la columna a la fila.
            fila.appendChild(acciones);

            // Agregamos la fila a la tabla.
            tabla.appendChild(fila);

        });


        // Mostramos un mensaje si no existen estudiantes.

        if (estudiantes.length === 0) {

            tabla.innerHTML = `
                <tr>
                    <td colspan="7" class="text-center">
                        No hay estudiantes registrados.
                    </td>
                </tr>
            `;

        }


        // Actualizamos el contador de estudiantes.

        document.getElementById("totalEstudiantes").textContent =
            "Total de estudiantes: " + estudiantes.length;


    } catch (error) {

        // Capturamos errores de conexión.

        mostrarMensaje(
            "Error de conexión con el servidor: " + error.message,
            "danger"
        );

        console.error("Error al listar estudiantes:", error);

    }

}


// ============================================
// POST Y PUT: REGISTRAR O ACTUALIZAR ESTUDIANTES
// ============================================

formulario.addEventListener("submit", async function(evento) {

    // Evitamos que el navegador recargue la página.
    evento.preventDefault();

    // Obtenemos el ID oculto del formulario.
    const id = document.getElementById("id").value;


    // Capturamos los datos ingresados por el usuario.

    const estudiante = {

        nombres: document.getElementById("nombres").value.trim(),

        apellidos: document.getElementById("apellidos").value.trim(),

        dni: document.getElementById("dni").value.trim(),

        correo: document.getElementById("correo").value.trim(),

        carrera: document.getElementById("carrera").value.trim() || null

    };


    // ====================================
    // VALIDACIÓN DE DATOS
    // ====================================

    // Validamos los nombres y apellidos.

    if (!estudiante.nombres || !estudiante.apellidos) {

        mostrarMensaje(
            "Complete los nombres y apellidos.",
            "warning"
        );

        return;

    }


    // Validamos que el DNI tenga exactamente 8 dígitos.

    if (!/^[0-9]{8}$/.test(estudiante.dni)) {

        mostrarMensaje(
            "El DNI debe contener 8 dígitos.",
            "warning"
        );

        return;

    }


    // Validamos el correo electrónico.

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(estudiante.correo)) {

        mostrarMensaje(
            "Ingrese un correo electrónico válido.",
            "warning"
        );

        return;

    }


    // ====================================
    // SELECCIÓN DEL MÉTODO HTTP
    // ====================================

    // PUT: actualizar un estudiante existente.
    // POST: registrar un nuevo estudiante.

    const metodo = id ? "PUT" : "POST";


    // Construimos la URL según la operación.

    const url = id ? `${API_URL}/${id}` : API_URL;


    // Obtenemos el botón principal del formulario.

    const boton = document.getElementById("btnGuardar");

    // Deshabilitamos el botón para evitar envíos repetidos.

    boton.disabled = true;


    try {

        // Enviamos los datos al backend mediante Fetch.

        const respuesta = await fetch(url, {

            method: metodo,

            headers: {
                "Content-Type": "application/json"
            },

            // Convertimos el objeto a formato JSON.

            body: JSON.stringify(estudiante)

        });


        // Verificamos la respuesta del servidor.

        if (!respuesta.ok) {

            throw new Error(
                `Error HTTP ${respuesta.status}. Verifique los datos, el DNI y el correo.`
            );

        }


        // Mostramos el mensaje correspondiente.

        mostrarMensaje(

            id ? "Estudiante actualizado correctamente."
               : "Estudiante registrado correctamente.",

            "success"

        );


        // Limpiamos el formulario.

        limpiarFormulario();


        // Actualizamos la lista de estudiantes.

        await listarEstudiantes();


    } catch (error) {

        mostrarMensaje(error.message, "danger");

        console.error("Error al guardar estudiante:", error);


    } finally {

        // Habilitamos nuevamente el botón.

        boton.disabled = false;

    }

});


// ============================================
// GET POR ID: BUSCAR ESTUDIANTE PARA EDITAR
// ============================================

async function editarEstudiante(id) {

    try {

        // Consultamos un estudiante específico.

        const respuesta = await fetch(`${API_URL}/${id}`);


        // Verificamos que el estudiante exista.

        if (!respuesta.ok) {

            throw new Error("Estudiante no encontrado");

        }


        // Convertimos la respuesta JSON.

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


        // Cambiamos el título al modo edición.

        document.getElementById("tituloFormulario").textContent =
            "Editar estudiante";


        // Cambiamos el texto del botón principal.

        document.getElementById("btnGuardar").textContent =
            "Guardar cambios";


        // Desplazamos la página hacia el formulario.

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });


    } catch (error) {

        mostrarMensaje(error.message, "danger");

        console.error("Error al editar estudiante:", error);

    }

}


// ============================================
// DELETE: ELIMINAR UN ESTUDIANTE
// ============================================

async function eliminarEstudiante(id) {

    // Solicitamos confirmación antes de eliminar.

    const confirmar = confirm(
        "¿Está seguro de eliminar este estudiante?"
    );


    // Si el usuario cancela, detenemos la operación.

    if (!confirmar) {

        return;

    }


    try {

        // Enviamos una petición DELETE al backend.

        const respuesta = await fetch(`${API_URL}/${id}`, {

            method: "DELETE"

        });


        // Verificamos que la eliminación sea exitosa.

        if (!respuesta.ok) {

            throw new Error("No se pudo eliminar al estudiante");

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


        // Actualizamos la lista de estudiantes.

        await listarEstudiantes();


    } catch (error) {

        mostrarMensaje(error.message, "danger");

        console.error("Error al eliminar estudiante:", error);

    }

}


// ============================================
// FUNCIÓN PARA LIMPIAR EL FORMULARIO
// ============================================

function limpiarFormulario() {

    // Restablecemos todos los campos.

    formulario.reset();


    // Eliminamos el ID del estudiante seleccionado.

    document.getElementById("id").value = "";


    // Restauramos el título original.

    document.getElementById("tituloFormulario").textContent =
        "Registrar estudiante";


    // Restauramos el texto del botón principal.

    document.getElementById("btnGuardar").textContent =
        "Registrar estudiante";

}


// ============================================
// EVENTOS DE LOS BOTONES ADICIONALES
// ============================================

// Botón Cancelar.

document.getElementById("btnCancelar")
    .addEventListener("click", limpiarFormulario);


// Botón Actualizar lista.

document.getElementById("btnActualizar")
    .addEventListener("click", listarEstudiantes);


// ============================================
// FIN DEL CÓDIGO JAVASCRIPT
// ============================================
