# Sistema de Gestión de Estudiantes

## Descripción

Aplicación web que permite registrar, consultar, actualizar
y eliminar estudiantes mediante una API REST conectada
a una base de datos MySQL.

## Datos académicos

- Autor: Jhon Lalo Mamani Callatas
- Programa de estudios: APSTI
- Instituto: IESTP Huancané
- Curso: Arquitectura y Programación Web
- Semana: 14
- Año: 2026

## Tecnologías utilizadas

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- Maven
- MySQL / MariaDB

### Frontend
- HTML5
- CSS3
- Bootstrap
- JavaScript
- Fetch API

### Herramientas
- Visual Studio Code
- XAMPP
- Postman
- Git
- GitHub

## Estructura del proyecto

- backend/: API REST y conexión a la base de datos.
- frontend-estudiantes/: Interfaz de usuario.
- .gitignore: Exclusión de archivos privados y temporales.
- README.md: Documentación del proyecto.

## Funcionalidades

- Registrar estudiantes.
- Listar estudiantes.
- Consultar estudiantes por ID.
- Actualizar información.
- Eliminar estudiantes.
- Validar los datos del formulario.

## Endpoints de la API REST

| Método | Ruta | Función |
|--------|------|---------|
| GET | /api/estudiantes | Listar estudiantes |
| GET | /api/estudiantes/{id} | Buscar estudiante |
| POST | /api/estudiantes | Registrar estudiante |
| PUT | /api/estudiantes/{id} | Actualizar estudiante |
| DELETE | /api/estudiantes/{id} | Eliminar estudiante |

## Requisitos

- JDK 21 o compatible con el proyecto.
- XAMPP con MySQL activo.
- Visual Studio Code.
- Extensión Live Server.
- Base de datos bd_estudiantes.

## Ejecución local

1. Iniciar MySQL desde XAMPP.
2. Configurar las credenciales privadas de la base de datos.
3. Abrir una terminal en la carpeta backend.
4. Ejecutar:

   .\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=local"

5. Abrir index.html mediante Live Server.

## Direcciones locales

- Backend: http://localhost:8080/api/estudiantes
- Frontend: http://127.0.0.1:5500

## Seguridad

Las contraseñas y credenciales privadas no se publican
en GitHub. Se utiliza .gitignore y variables de entorno.

## Estado del proyecto

- Backend desarrollado.
- Frontend desarrollado.
- Operaciones CRUD implementadas.
- Repositorio GitHub publicado.
- Despliegue en Internet pendiente.
