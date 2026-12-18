# Sistema de Gestión de Estudiantes

## Descripción

Aplicación web que permite registrar, consultar, actualizar
y eliminar estudiantes mediante una API REST desarrollada
con Spring Boot.

El sistema funciona tanto en un entorno local con MySQL/MariaDB
como en la nube mediante Render y TiDB Cloud.

En las semanas 15 y 16 se incorporaron mejoras de calidad,
seguridad, validaciones, manejo global de excepciones,
estándares de programación y pruebas automatizadas.

## Datos académicos

- Autor: Jhon Lalo Mamani Callatas
- Programa de estudios: APSTI
- Instituto: IESTP Huancané
- Curso: Arquitectura y Programación Web
- Semestre: VI
- Semanas: 14, 15 y 16
- Año: 2026

## Tecnologías utilizadas

### Backend

- Java 21
- Spring Boot 4.0.10
- Spring Data JPA
- Hibernate
- Jakarta Bean Validation
- Maven
- MySQL / MariaDB
- JDBC

### Frontend

- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- Fetch API

### Pruebas automatizadas

- JUnit 5
- Mockito
- MockMvc
- Spring Boot Test
- Maven Surefire

### Herramientas

- Visual Studio Code
- XAMPP
- Postman
- Git
- GitHub
- Docker

### Plataformas de despliegue

- Render: alojamiento del frontend y backend.
- TiDB Cloud: base de datos compatible con MySQL.
- GitHub: repositorio y control de versiones.

## Estructura del proyecto

```text
sistema-gestion-estudiantes/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/universidad/estudiantes/
│   │   │   │   ├── controller/
│   │   │   │   │   └── EstudianteController.java
│   │   │   │   ├── entity/
│   │   │   │   │   └── Estudiante.java
│   │   │   │   ├── repository/
│   │   │   │   │   └── EstudianteRepository.java
│   │   │   │   ├── exception/
│   │   │   │   │   ├── ErrorResponse.java
│   │   │   │   │   ├── GlobalExceptionHandler.java
│   │   │   │   │   ├── RecursoDuplicadoException.java
│   │   │   │   │   └── RecursoNoEncontradoException.java
│   │   │   │   └── EstudiantesApplication.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   │       └── java/com/universidad/estudiantes/
│   │           ├── controller/
│   │           │   └── EstudianteControllerTest.java
│   │           └── EstudiantesApplicationTests.java
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── pom.xml
│   └── mvnw.cmd
├── frontend-estudiantes/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── .gitignore
└── README.md
```

## Funcionalidades

- Registrar estudiantes.
- Listar estudiantes.
- Consultar estudiantes por ID.
- Actualizar información.
- Eliminar estudiantes.
- Validar datos en el frontend y backend.
- Evitar registros con DNI o correo duplicados.
- Mostrar mensajes de éxito y error.
- Manejar excepciones de forma centralizada.
- Mostrar respuestas JSON estructuradas.
- Actualizar la lista sin recargar la página.
- Almacenar información en una base de datos.
- Detectar automáticamente el entorno local o en la nube.
- Ejecutar pruebas automatizadas.

## Validaciones del backend

Se implementó Jakarta Bean Validation en la entidad
Estudiante y la anotación @Valid en el controlador REST.

| Campo     | Regla de validación                                        |
| --------- | ---------------------------------------------------------- |
| Nombres   | Obligatorio, entre 2 y 60 caracteres                       |
| Apellidos | Obligatorio, entre 2 y 60 caracteres                       |
| DNI       | Obligatorio, exactamente 8 dígitos y único                 |
| Correo    | Obligatorio, formato válido, máximo 150 caracteres y único |
| Carrera   | Obligatorio, máximo 100 caracteres                         |

### Anotaciones utilizadas

- @NotBlank
- @Size
- @Pattern
- @Email
- @Valid

Las validaciones impiden almacenar registros incorrectos
y permiten devolver mensajes comprensibles al usuario.

Se adaptó el campo edad de la guía de práctica al campo
carrera, que forma parte de la estructura del proyecto.

## Validaciones del frontend

Se implementaron validaciones mediante HTML5 y JavaScript.

- Campos obligatorios mediante required.
- Longitudes mínimas y máximas.
- Validación del DNI mediante expresiones regulares.
- Validación del correo electrónico.
- Eliminación de espacios innecesarios mediante trim().
- Mensajes de error mediante alertas de Bootstrap.
- Prevención de envíos simultáneos desde el formulario.
- Manejo de errores de conexión con el backend.
- Visualización de mensajes enviados por la API REST.

## Manejo global de excepciones

Se implementó un paquete exception para centralizar
el tratamiento de errores del sistema.

| Clase                        | Función                                  |
| ---------------------------- | ---------------------------------------- |
| ErrorResponse                | Define la estructura JSON de los errores |
| GlobalExceptionHandler       | Centraliza el manejo de excepciones      |
| RecursoDuplicadoException    | Controla registros duplicados            |
| RecursoNoEncontradoException | Controla registros inexistentes          |

Se utilizaron las anotaciones @RestControllerAdvice
y @ExceptionHandler para controlar excepciones.

### Ejemplo de respuesta HTTP 400

```json
{
  "fecha": "2026-12-17T11:27:56",
  "estado": 400,
  "error": "Bad Request",
  "mensaje": "Los datos enviados no son válidos",
  "detalles": {
    "dni": "El DNI debe contener exactamente 8 dígitos",
    "correo": "El correo electrónico no es válido"
  }
}
```

### Ejemplo de respuesta HTTP 404

```json
{
  "fecha": "2026-12-17T11:29:31",
  "estado": 404,
  "error": "Not Found",
  "mensaje": "No se encontró el estudiante con ID: 9999",
  "detalles": {}
}
```

### Ejemplo de respuesta HTTP 409

```json
{
  "fecha": "2026-12-17T11:30:20",
  "estado": 409,
  "error": "Conflict",
  "mensaje": "El DNI ya está registrado",
  "detalles": {}
}
```

## Códigos de respuesta HTTP

| Código | Estado                | Descripción                             |
| ------ | --------------------- | --------------------------------------- |
| 200    | OK                    | Consulta o actualización correcta       |
| 201    | Created               | Registro creado correctamente           |
| 204    | No Content            | Registro eliminado correctamente        |
| 400    | Bad Request           | Datos inválidos o JSON incorrecto       |
| 404    | Not Found             | Estudiante inexistente                  |
| 409    | Conflict              | Conflicto de datos o registro duplicado |
| 500    | Internal Server Error | Error interno controlado                |

## Endpoints de la API REST

| Método | Ruta                  | Función               |
| ------ | --------------------- | --------------------- |
| GET    | /api/estudiantes      | Listar estudiantes    |
| GET    | /api/estudiantes/{id} | Buscar estudiante     |
| POST   | /api/estudiantes      | Registrar estudiante  |
| PUT    | /api/estudiantes/{id} | Actualizar estudiante |
| DELETE | /api/estudiantes/{id} | Eliminar estudiante   |

## Requisitos para ejecución local

- JDK 21 o compatible con el proyecto.
- XAMPP con MySQL/MariaDB activo.
- Visual Studio Code.
- Extensión Live Server.
- Base de datos bd_estudiantes.
- Git instalado.

## Ejecución local

1. Iniciar MySQL desde XAMPP.
2. Crear la base de datos bd_estudiantes si no existe.
3. Configurar las credenciales privadas de la base de datos.
4. Abrir una terminal en la carpeta backend.
5. Ejecutar el siguiente comando:

```powershell
.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=local"
```

6. Abrir index.html mediante Live Server.

## Direcciones locales

- Backend: http://localhost:8080/api/estudiantes
- Frontend: http://127.0.0.1:5500

## Arquitectura del sistema

```text
Usuario
   |
   v
Frontend - HTML5, CSS3, Bootstrap y JavaScript
   |
   v
API REST - HTTP/HTTPS y JSON
   |
   v
EstudianteController
   |
   +---- Bean Validation
   |
   +---- GlobalExceptionHandler
   |
   v
EstudianteRepository
   |
   v
Spring Data JPA e Hibernate
   |
   v
MySQL/MariaDB local o TiDB Cloud
```

## Pruebas automatizadas

Se implementó la clase EstudianteControllerTest.java
utilizando JUnit 5, Mockito y MockMvc.

Mockito permite simular el repositorio de estudiantes
sin modificar los registros reales de la base de datos.

MockMvc permite simular peticiones HTTP y verificar
los códigos de respuesta y el contenido JSON.

### Resultados de las pruebas del controlador

| N.º | Caso de prueba                | HTTP esperado | Resultado |
| --- | ----------------------------- | ------------- | --------- |
| 1   | Registrar estudiante válido   | 201           | Aprobado  |
| 2   | Registrar DNI inválido        | 400           | Aprobado  |
| 3   | Registrar DNI duplicado       | 409           | Aprobado  |
| 4   | Buscar estudiante inexistente | 404           | Aprobado  |
| 5   | Registrar correo inválido     | 400           | Aprobado  |
| 6   | Registrar nombres vacíos      | 400           | Aprobado  |
| 7   | Registrar correo duplicado    | 409           | Aprobado  |
| 8   | Registrar carrera vacía       | 400           | Aprobado  |

### Ejecutar las pruebas del controlador

```powershell
.\mvnw.cmd test "-Dtest=EstudianteControllerTest"
```

### Ejecutar todas las pruebas

```powershell
.\mvnw.cmd test "-Dspring.profiles.active=local"
```

### Resultado general confirmado durante la práctica

```text
Tests run: 9
Failures: 0
Errors: 0
Skipped: 0

BUILD SUCCESS
```

- Pruebas ejecutadas: 9.
- Pruebas aprobadas: 9.
- Fallos: 0.
- Errores: 0.
- Porcentaje de éxito: 100 %.

## Matriz de pruebas manuales

| N.º | Caso de prueba              | Resultado esperado           | Estado local                  |
| --- | --------------------------- | ---------------------------- | ----------------------------- |
| 1   | Registrar estudiante válido | HTTP 201                     | Aprobado                      |
| 2   | Nombres vacíos              | HTTP 400                     | Aprobado                      |
| 3   | DNI inválido                | HTTP 400                     | Aprobado                      |
| 4   | Correo inválido             | HTTP 400                     | Aprobado                      |
| 5   | Carrera inválida            | HTTP 400                     | Pendiente de evidencia manual |
| 6   | DNI duplicado               | HTTP 409                     | Aprobado                      |
| 7   | Estudiante inexistente      | HTTP 404                     | Aprobado                      |
| 8   | Backend desconectado        | Aviso de conexión            | Pendiente de confirmación     |
| 9   | Texto con etiquetas HTML    | Mostrar texto sin ejecutarlo | Pendiente de confirmación     |

Las pruebas pendientes deberán verificarse y documentarse
antes de concluir la práctica.

## Comparación antes y después

| Aspecto                | Antes                                   | Después                             |
| ---------------------- | --------------------------------------- | ----------------------------------- |
| Datos inválidos        | La API aceptaba datos incorrectos       | Bean Validation devuelve HTTP 400   |
| DNI duplicado          | Error de base de datos                  | HTTP 409 controlado                 |
| Estudiante inexistente | Respuesta sin detalles personalizados   | HTTP 404 con mensaje JSON           |
| Mensajes de error      | Información limitada                    | Mensajes claros para el usuario     |
| Validaciones frontend  | Validaciones básicas                    | HTML5 y JavaScript                  |
| Pruebas automatizadas  | Sin pruebas específicas del controlador | 8 pruebas del controlador aprobadas |
| Seguridad XSS          | Renderizado mediante innerHTML          | Uso de textContent                  |

## Estándares de programación

| Estándar               | Implementación                                     |
| ---------------------- | -------------------------------------------------- |
| PascalCase             | Nombres de clases Java                             |
| camelCase              | Métodos y variables                                |
| MAYÚSCULAS             | Constantes como API_URL                            |
| Separación de paquetes | controller, entity, repository y exception         |
| Endpoints REST         | Rutas en plural y minúsculas                       |
| Códigos HTTP           | Respuestas según la operación                      |
| JavaScript moderno     | Uso de const y let                                 |
| Manejo de errores      | Respuestas JSON estructuradas                      |
| Documentación          | Comentarios descriptivos y README                  |
| Seguridad              | Variables de entorno y archivos privados excluidos |

## Seguridad

Se implementaron medidas básicas de seguridad:

- Uso de variables de entorno para las credenciales.
- Exclusión de archivos privados mediante .gitignore.
- Exclusión de archivos innecesarios mediante .dockerignore.
- Comunicación HTTPS entre frontend y backend publicados.
- Conexión TLS con la base de datos en la nube.
- Configuración de CORS con orígenes específicos.
- Validación de datos en frontend y backend.
- Uso de Spring Data JPA para el acceso a los datos.
- Prevención de registros duplicados.
- Uso de textContent para mostrar datos sin interpretar HTML.
- Manejo controlado de excepciones.
- Configuración para ocultar trazas de errores internos.
- Exclusión de application-local.properties del repositorio.

### Revisión de seguridad

| Aspecto                                     | Resultado                 |
| ------------------------------------------- | ------------------------- |
| Credenciales mediante variables de entorno  | Implementado              |
| Archivos privados excluidos                 | Verificado                |
| CORS restringido                            | Implementado              |
| Consultas mediante Spring Data JPA          | Implementado              |
| Uso de textContent                          | Verificado                |
| Validaciones de datos                       | Implementado              |
| Manejo de excepciones                       | Implementado              |
| Revisión completa del historial de secretos | Pendiente de confirmación |
| Autenticación de usuarios                   | No implementada           |

El sistema es un proyecto académico sin autenticación.
Únicamente deben utilizarse datos ficticios.

Se recomienda cambiar las credenciales que hayan sido
expuestas, restringir el acceso a la base de datos e
implementar autenticación y autorización antes de utilizar
el sistema en producción.

## Variables de entorno

| Variable    | Descripción                        |
| ----------- | ---------------------------------- |
| DB_URL      | Dirección JDBC de la base de datos |
| DB_USER     | Usuario de la base de datos        |
| DB_PASSWORD | Contraseña de la base de datos     |
| PORT        | Puerto del servidor                |

Los valores privados no deben publicarse en GitHub.

## Control de versiones

Se utilizó Git para administrar los cambios del proyecto
y GitHub para almacenar el repositorio remoto.

### Ramas

- main: versión principal del proyecto.
- feature/calidad-semana16: mejoras de calidad y seguridad.

### Historial de mejoras

| Commit  | Descripción                           |
| ------- | ------------------------------------- |
| 1c03771 | Validaciones Bean Validation          |
| f47a2c5 | Manejo global de excepciones          |
| 874c6e3 | Validaciones y seguridad del frontend |
| 8a78be1 | Pruebas automatizadas del controlador |

### Repositorio GitHub

https://github.com/jhonlalomamanicallata20-spec/sistema-gestion-estudiantes-semana14

## Despliegue en la nube

El sistema fue publicado en Internet durante la Semana 14.

La versión mejorada de calidad y seguridad está preparada
localmente y queda pendiente de publicación y verificación.

### Frontend

- Plataforma: Render.
- Tipo de servicio: Static Site.
- Plan: gratuito.

URL pública:

https://sistema-gestion-estudiantes-semana14-538i.onrender.com

### Backend

- Plataforma: Render.
- Tipo de servicio: Web Service.
- Entorno: Docker.
- Plan: gratuito.

URL pública:

https://backend-estudiantes-semana14.onrender.com

### API REST pública

https://backend-estudiantes-semana14.onrender.com/api/estudiantes

### Base de datos en la nube

- Plataforma: TiDB Cloud.
- Instancia: estudiantes-semana14.
- Base de datos: bd_estudiantes.
- Tabla: estudiantes.
- Compatibilidad: MySQL.
- Conexión: JDBC mediante TLS.

## Despliegue automático

Render está conectado con el repositorio de GitHub.

Los cambios enviados a la rama main pueden generar
automáticamente un nuevo despliegue del servicio
correspondiente.

## Registro de incidencias

| Incidencia                                | Causa                                         | Solución                                         |
| ----------------------------------------- | --------------------------------------------- | ------------------------------------------------ |
| Puerto 8080 ocupado                       | Instancia anterior de Spring Boot activa      | Identificar el PID y detener el proceso anterior |
| Dependencias de validación no reconocidas | Edición de una copia diferente del proyecto   | Abrir el proyecto correcto y compilar con Maven  |
| Propiedades de errores                    | Diferencias entre versiones de Spring Boot    | Actualizar la configuración para Spring Boot 4   |
| Advertencia de Hibernate                  | Compatibilidad del dialecto MySQL con MariaDB | Pendiente de revisión; no impidió el arranque    |
| Advertencia LF y CRLF                     | Diferencias de finales de línea en Windows    | No impidió registrar los commits                 |

## Limitaciones

- El plan gratuito de Render puede suspender temporalmente
  el backend cuando no existe actividad.
- La primera solicitud puede demorar mientras se inicia
  el servidor.
- TiDB Cloud es compatible con MySQL, pero no es el motor
  MySQL original.
- El sistema no cuenta con autenticación ni autorización.
- Las pruebas se ejecutan localmente y se omiten durante
  la compilación del contenedor Docker.
- Las pruebas con Mockito no sustituyen las pruebas
  de integración con una base de datos real.

## Estado del proyecto

### Semana 14

- [x] Backend desarrollado.
- [x] Frontend desarrollado.
- [x] Operaciones CRUD implementadas.
- [x] Git instalado y configurado.
- [x] Repositorio GitHub publicado.
- [x] Archivo .gitignore configurado.
- [x] Contenedor Docker configurado.
- [x] Frontend publicado en Render.
- [x] Backend publicado en Render.
- [x] Base de datos en la nube configurada.
- [x] Frontend conectado con la API REST pública.
- [x] Pruebas funcionales CRUD realizadas.
- [ ] Evidencia directa de registros en TiDB Cloud.

### Semanas 15 y 16

- [x] Rama feature/calidad-semana16 creada.
- [x] Bean Validation implementado.
- [x] Validaciones del frontend implementadas.
- [x] Manejo global de excepciones implementado.
- [x] Respuestas JSON de errores implementadas.
- [x] Control de DNI y correo duplicados.
- [x] Medidas básicas de seguridad implementadas.
- [x] Pruebas automatizadas del controlador creadas.
- [x] Nueve pruebas automatizadas aprobadas.
- [x] Commits de mejoras y pruebas registrados.
- [ ] Matriz de pruebas manuales completamente verificada.
- [ ] Revisión final del historial de credenciales.
- [ ] README registrado en Git.
- [ ] Rama de mejoras publicada en GitHub.
- [ ] Fusión con la rama main.
- [ ] Redespliegue del frontend y backend.
- [ ] Verificación de la versión mejorada en Internet.
- [ ] Recopilación final de evidencias.

## Conclusión

El proyecto permitió fortalecer los conocimientos de
programación web, arquitectura de software y servicios REST.

La implementación de Bean Validation mejoró la calidad
de los datos ingresados al sistema.

El manejo global de excepciones permitió proporcionar
respuestas claras y controladas ante errores.

Las validaciones del frontend mejoraron la experiencia
del usuario y redujeron los envíos de datos incorrectos.

Las pruebas automatizadas permitieron comprobar el
comportamiento del controlador REST.

Finalmente, el uso de Git, GitHub y las buenas prácticas
de seguridad contribuyó a desarrollar una aplicación
más organizada, confiable y mantenible.

## Autor

Jhon Lalo Mamani Callatas

APSTI - IESTP Huancané

VI Semestre

Arquitectura y Programación Web - 2026
