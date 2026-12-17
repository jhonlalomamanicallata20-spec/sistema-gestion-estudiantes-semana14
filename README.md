# Sistema de Gestión de Estudiantes

## Descripción

Aplicación web que permite registrar, consultar, actualizar
y eliminar estudiantes mediante una API REST desarrollada
con Spring Boot.

El sistema funciona tanto en un entorno local con MySQL/MariaDB
como en la nube mediante Render y TiDB Cloud.

## Datos académicos

- Autor: Jhon Lalo Mamani Callatas
- Programa de estudios: APSTI
- Instituto: IESTP Huancané
- Curso: Arquitectura y Programación Web
- Semana: 14
- Año: 2026

## Tecnologías utilizadas

### Backend

- Java 21
- Spring Boot 4.0.10
- Spring Data JPA
- Hibernate
- Maven
- MySQL / MariaDB
- JDBC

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
- Docker

### Plataformas de despliegue

- Render: alojamiento del frontend y backend.
- TiDB Cloud: base de datos compatible con MySQL.
- GitHub: repositorio y control de versiones.

## Estructura del proyecto

- backend/: API REST y conexión a la base de datos.
- backend/Dockerfile: configuración del contenedor Docker.
- backend/.dockerignore: exclusión de archivos del contenedor.
- frontend-estudiantes/: interfaz de usuario.
- frontend-estudiantes/index.html: estructura de la página.
- frontend-estudiantes/style.css: diseño de la interfaz.
- frontend-estudiantes/app.js: lógica y consumo de la API REST.
- .gitignore: exclusión de archivos privados y temporales.
- README.md: documentación del proyecto.

## Funcionalidades

- Registrar estudiantes.
- Listar estudiantes.
- Consultar estudiantes por ID.
- Actualizar información.
- Eliminar estudiantes.
- Validar los datos del formulario.
- Validar el DNI y correo electrónico.
- Mostrar mensajes de éxito y error.
- Actualizar la lista sin recargar la página.
- Almacenar información en una base de datos.
- Detectar automáticamente el entorno local o en la nube.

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
- XAMPP con MySQL activo.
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

## Despliegue en la nube

El sistema fue publicado en Internet como parte de la
práctica de la Semana 14.

### Frontend

- Plataforma: Render.
- Tipo de servicio: Static Site.
- Estado: publicado.
- Plan: gratuito.

URL pública:

https://sistema-gestion-estudiantes-semana14-538i.onrender.com

### Backend

- Plataforma: Render.
- Tipo de servicio: Web Service.
- Entorno: Docker.
- Estado: publicado.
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

## Arquitectura del sistema

Usuario
|
v
Frontend - Render
HTML, CSS, Bootstrap y JavaScript
|
v
API REST - HTTPS y JSON
|
v
Backend - Render
Spring Boot, Java y Docker
|
v
Spring Data JPA e Hibernate
|
v
Base de datos - TiDB Cloud

## Variables de entorno

Las credenciales de la base de datos se configuran
mediante variables de entorno en Render.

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

Comandos utilizados:

```bash
git init
git status
git add .
git commit
git log
git diff
git push origin main
git pull
```

Repositorio:

https://github.com/jhonlalomamanicallata20-spec/sistema-gestion-estudiantes-semana14

## Despliegue automático

Render está conectado con el repositorio de GitHub.

Los cambios enviados a la rama main pueden generar
automáticamente un nuevo despliegue del servicio correspondiente.

## Pruebas realizadas

| Prueba                             | Resultado              |
| ---------------------------------- | ---------------------- |
| GET - Listar estudiantes           | Correcto               |
| POST - Registrar estudiante        | Correcto               |
| PUT - Actualizar estudiante        | Correcto               |
| DELETE - Eliminar estudiante       | Correcto               |
| Persistencia al recargar la página | Correcto               |
| Publicación del frontend           | Correcto               |
| Publicación del backend            | Correcto               |
| Conexión con TiDB Cloud            | Correcto               |
| Verificación directa mediante SQL  | Pendiente de evidencia |

## Seguridad

- Uso de variables de entorno para las credenciales.
- Exclusión de archivos privados mediante .gitignore.
- Exclusión de archivos innecesarios mediante .dockerignore.
- Comunicación HTTPS entre frontend y backend.
- Conexión TLS con la base de datos en la nube.
- Configuración de CORS.
- Validación de los datos del formulario.

El sistema es un proyecto académico sin autenticación.
Por ello, únicamente deben utilizarse datos ficticios.

Se recomienda cambiar las credenciales expuestas,
restringir el acceso a la base de datos e implementar
autenticación antes de utilizarlo en producción.

## Limitaciones

- El plan gratuito de Render puede suspender temporalmente
  el backend cuando no existe actividad.
- La primera solicitud puede demorar mientras se inicia el servidor.
- TiDB Cloud es compatible con MySQL, pero no es el motor
  MySQL original.
- Las pruebas automatizadas se omitieron durante la
  compilación del contenedor Docker.

## Estado del proyecto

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
- [ ] Recopilación final de evidencias.

## Conclusión

El proyecto permitió aplicar conocimientos de programación
web, arquitectura de software, servicios REST, bases de datos,
control de versiones y despliegue en la nube.

Se logró publicar una aplicación web funcional utilizando
Spring Boot, JavaScript, GitHub, Docker, Render y TiDB Cloud.

## Autor

Jhon Lalo Mamani Callatas

APSTI - IESTP Huancané

Arquitectura y Programación Web - 2026
