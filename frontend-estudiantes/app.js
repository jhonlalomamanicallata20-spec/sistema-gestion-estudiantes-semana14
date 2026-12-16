
// ============================================
// SISTEMA DE GESTIÓN DE ESTUDIANTES
// SEMANA 13 - JAVASCRIPT Y CONSUMO DE API REST
// ============================================


// Dirección de la API REST desarrollada en Spring Boot
// durante la Semana 12.
const API_URL = "http://localhost:8080/api/estudiantes";


// Obtenemos los elementos HTML mediante sus identificadores.
const formulario = document.getElementById("formEstudiante");
const tabla = document.getElementById("tablaEstudiantes");


// DOMContentLoaded ejecuta la función listarEstudiantes
// cuando termina de cargar el documento HTML.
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

    // Insertamos el mensaje como texto de forma segura.
    alerta.textContent = texto;

    // Reemplazamos la notificación anterior.
    document.getElementById("mensaje").replaceChildren(alerta);

}


// ============================================
// GET: LISTAR TODOS LOS ESTUDIANTES
// ============================================

// Async permite ejecutar operaciones asíncronas.
async function listarEstudiantes() {

    try {

        // Fetch realiza una petición GET al backend.
        // Await espera la respuesta del servidor
        // sin bloquear la interfaz.
        const respuesta = await fetch(API_URL);

        // Verificamos si la respuesta tiene un estado exitoso.
        if (!respuesta.ok) {

            throw new Error("No se pudo consultar la API");

        }

        // Convertimos el JSON recibido en objetos JavaScript.
        const estudiantes = await respuesta.json();

        // Limpiamos la tabla para evitar registros duplicados
        // al actualizar la lista.
        tabla.replaceChildren();


        // Recorremos todos los estudiantes obtenidos de MySQL.
        estudiantes.forEach(estudiante => {

            // Creamos una fila HTML para cada estudiante.
            const fila = document.createElement("tr");

            // Organizamos los datos que mostraremos en la tabla.
            const datos = [

                estudiante.id,

                estudiante.nombres,

                estudiante.apellidos,

                estudiante.dni,

                estudiante.correo,

                // Si la carrera es nula o está vacía,
                // mostramos un texto alternativo.
                estudiante.carrera || "Sin especificar"

            ];


            // Recorremos los datos para crear las celdas.
            datos.forEach(dato => {

                const celda = document.createElement("td");

                // TextContent inserta texto sin interpretarlo como HTML.
                celda.textContent = dato;

                // Agregamos cada celda a la fila.
                fila.appendChild(celda);

            });


            // Creamos la columna que contiene los botones.
            const acciones = document.createElement("td");

            acciones.className = "acciones";


            // ====================================
            // BOTÓN EDITAR
            // ====================================

            // Creamos dinámicamente el botón.
            const editar = document.createElement("button");

            editar.className = "btn btn-warning btn-sm";

            editar.textContent = "Editar";

            // Al presionar, enviamos el ID del estudiante
            // a la función editarEstudiante.
            editar.onclick = () => editarEstudiante(estudiante.id);


            // ====================================
            // BOTÓN ELIMINAR
            // ====================================

            const eliminar = document.createElement("button");

            eliminar.className = "btn btn-danger btn-sm";

            eliminar.textContent = "Eliminar";

            // Enviamos el ID del estudiante que se desea eliminar.
            eliminar.onclick = () => eliminarEstudiante(estudiante.id);


            // Agregamos ambos botones a la columna de acciones.
            acciones.append(editar, eliminar);

            // Agregamos la columna a la fila.
            fila.appendChild(acciones);

            // Finalmente agregamos la fila a la tabla HTML.
            tabla.appendChild(fila);

        });


        // Si no existen estudiantes, mostramos un mensaje.
        if (estudiantes.length === 0) {

            tabla.innerHTML = `

                <tr>

                    <td colspan="7" class="text-center">

                        No hay estudiantes registrados.

                    </td>

                </tr>

            `;

        }


        // Length permite conocer la cantidad de estudiantes.
        // Actualizamos el contador de registros.
        document.getElementById("totalEstudiantes").textContent =
            "Total de estudiantes: " + estudiantes.length;

    } catch (error) {

        // Catch captura los errores de conexión
        // o las respuestas incorrectas del servidor.
        mostrarMensaje(

            "Error de conexión con el servidor: " + error.message,

            "danger"

        );

    }

}


// ============================================
// POST Y PUT: REGISTRAR O ACTUALIZAR ESTUDIANTES
// ============================================

// Escuchamos el evento submit del formulario.
formulario.addEventListener("submit", async function(evento) {

    // Evitamos que el navegador recargue toda la página.
    evento.preventDefault();


    // Obtenemos el ID oculto del formulario.
    // Si está vacío, se trata de un nuevo registro.
    const id = document.getElementById("id").value;


    // Capturamos los datos que ingresó el usuario.
    // Trim elimina espacios al inicio y al final.
    const estudiante = {

        nombres: document.getElementById("nombres").value.trim(),

        apellidos: document.getElementById("apellidos").value.trim(),

        dni: document.getElementById("dni").value.trim(),

        correo: document.getElementById("correo").value.trim(),

        // La carrera es opcional y puede enviarse como null.
        carrera: document.getElementById("carrera").value.trim() || null

    };


    // ====================================
    // VALIDACIÓN DE DATOS
    // ====================================

    // Comprobamos que los nombres y apellidos no estén vacíos.
    if (!estudiante.nombres || !estudiante.apellidos) {

        mostrarMensaje(

            "Complete los nombres y apellidos.",

            "warning"

        );

        // Return detiene la ejecución de la función.
        return;

    }


    // Utilizamos una expresión regular para comprobar
    // que el DNI tenga exactamente ocho dígitos numéricos.
    if (!/^[0-9]{8}$/.test(estudiante.dni)) {

        mostrarMensaje(

            "El DNI debe contener 8 dígitos.",

            "warning"

        );

        return;

    }


    // ====================================
    // SELECCIÓN DEL MÉTODO HTTP
    // ====================================

    // Operador ternario:
    // Si existe un ID, utilizamos PUT para actualizar.
    // Si no existe un ID, utilizamos POST para registrar.
    const metodo = id ? "PUT" : "POST";


    // Construimos la URL de acuerdo con la operación.
    // PUT necesita el ID del estudiante.
    const url = id ? `${API_URL}/${id}` : API_URL;


    // Obtenemos el botón principal del formulario.
    const boton = document.getElementById("btnGuardar");

    // Deshabilitamos el botón para evitar envíos repetidos.
    boton.disabled = true;


    try {

        // Enviamos la petición HTTP al backend.
        const respuesta = await fetch(url, {

            // Seleccionamos POST o PUT.
            method: metodo,


            // Indicamos que los datos enviados son JSON.
            headers: {

                "Content-Type": "application/json"

            },


            // JSON.stringify convierte el objeto JavaScript
            // en una cadena de texto con formato JSON.
            body: JSON.stringify(estudiante)

        });


        // Verificamos si el servidor procesó correctamente
        // la petición de registro o actualización.
        if (!respuesta.ok) {

            throw new Error(

                `Error HTTP ${respuesta.status}. Verifique los datos, el DNI y el correo.`

            );

        }


        // Mostramos un mensaje dependiendo de la operación.
        mostrarMensaje(

            id ? "Estudiante actualizado correctamente."

               : "Estudiante registrado correctamente.",

            "success"

        );


        // Limpiamos los datos del formulario.
        limpiarFormulario();


        // Volvemos a consultar los registros de MySQL
        // para actualizar la tabla sin recargar la página.
        await listarEstudiantes();


    } catch (error) {

        // Mostramos los errores devueltos por el servidor.
        mostrarMensaje(error.message, "danger");


    } finally {

        // Finally se ejecuta tanto si la petición es exitosa
        // como si ocurre un error.
        // Habilitamos nuevamente el botón.
        boton.disabled = false;

    }

});


// ============================================
// GET POR ID: BUSCAR ESTUDIANTE PARA EDITAR
// ============================================

async function editarEstudiante(id) {

    try {

        // Consultamos un estudiante específico por su ID.
        const respuesta = await fetch(`${API_URL}/${id}`);


        // Comprobamos que el estudiante exista.
        if (!respuesta.ok) {

            throw new Error("Estudiante no encontrado");

        }


        // Convertimos la respuesta JSON en un objeto JavaScript.
        const estudiante = await respuesta.json();


        // Cargamos los datos del estudiante en el formulario.
        // Esto permite modificar la información existente.
        document.getElementById("id").value = estudiante.id;

        document.getElementById("nombres").value = estudiante.nombres;

        document.getElementById("apellidos").value = estudiante.apellidos;

        document.getElementById("dni").value = estudiante.dni;

        document.getElementById("correo").value = estudiante.correo;

        document.getElementById("carrera").value = estudiante.carrera || "";


        // Cambiamos el título del formulario al modo edición.
        document.getElementById("tituloFormulario").textContent =
            "Editar estudiante";


        // Cambiamos el texto del botón principal.
        document.getElementById("btnGuardar").textContent =
            "Guardar cambios";


        // Desplazamos suavemente la página hacia el formulario.
        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });


    } catch (error) {

        // Mostramos un mensaje si ocurre un error.
        mostrarMensaje(error.message, "danger");

    }

}


// ============================================
// DELETE: ELIMINAR UN ESTUDIANTE
// ============================================

async function eliminarEstudiante(id) {

    // Confirm solicita autorización al usuario
    // antes de eliminar el registro.
    const confirmar = confirm(

        "¿Está seguro de eliminar este estudiante?"

    );


    // Si seleccionamos Cancelar, detenemos la función.
    if (!confirmar) {

        return;

    }


    try {

        // Enviamos una petición DELETE con el ID del estudiante.
        const respuesta = await fetch(`${API_URL}/${id}`, {

            method: "DELETE"

        });


        // Verificamos que la eliminación sea exitosa.
        if (!respuesta.ok) {

            throw new Error("No se pudo eliminar al estudiante");

        }


        // Si el estudiante eliminado estaba siendo editado,
        // limpiamos los datos del formulario.
        if (document.getElementById("id").value === String(id)) {

            limpiarFormulario();

        }


        // Informamos que la eliminación fue exitosa.
        mostrarMensaje(

            "Estudiante eliminado correctamente.",

            "success"

        );


        // Actualizamos la tabla después de eliminar el registro.
        await listarEstudiantes();


    } catch (error) {

        // Mostramos un mensaje si ocurre algún error.
        mostrarMensaje(error.message, "danger");

    }

}


// ============================================
// FUNCIÓN PARA LIMPIAR EL FORMULARIO
// ============================================

function limpiarFormulario() {

    // Reset restablece los campos del formulario.
    formulario.reset();


    // Eliminamos el ID del estudiante seleccionado
    // para volver al modo registro.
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

// AddEventListener escucha el clic del botón Cancelar
// y ejecuta la función limpiarFormulario.
document.getElementById("btnCancelar")
    .addEventListener("click", limpiarFormulario);


// Al presionar Actualizar lista, realizamos
// una nueva petición GET al backend.
document.getElementById("btnActualizar")
    .addEventListener("click", listarEstudiantes);


// ============================================
// FIN DEL CÓDIGO JAVASCRIPT
// ============================================
