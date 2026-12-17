package com.universidad.estudiantes.controller;

import com.universidad.estudiantes.entity.Estudiante;
import com.universidad.estudiantes.repository.EstudianteRepository;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

// Permite la comunicación con el frontend local y Render.
@CrossOrigin(origins = {
    "http://localhost:5500",
    "http://127.0.0.1:5500",
    "https://sistema-gestion-estudiantes-semana14-538i.onrender.com"
})

@RestController
@RequestMapping("/api/estudiantes")
public class EstudianteController {

  // Repositorio para acceder a la base de datos.
  private final EstudianteRepository repository;

  // Constructor para la inyección de dependencias.
  public EstudianteController(EstudianteRepository repository) {
    this.repository = repository;
  }

  // POST: Registrar un nuevo estudiante.
  @PostMapping
  public ResponseEntity<Estudiante> registrar(
      @Valid @RequestBody Estudiante estudiante) {

    // Verificar si el DNI ya existe.
    if (repository.existsByDni(estudiante.getDni())) {
      return ResponseEntity.status(HttpStatus.CONFLICT).build();
    }

    // Verificar si el correo ya existe.
    if (repository.existsByCorreo(estudiante.getCorreo())) {
      return ResponseEntity.status(HttpStatus.CONFLICT).build();
    }

    // Garantiza que se genere un nuevo ID.
    estudiante.setId(null);

    // Guarda el estudiante en la base de datos.
    Estudiante guardado = repository.save(estudiante);

    // Devuelve HTTP 201 (Created).
    return ResponseEntity.status(HttpStatus.CREATED)
        .body(guardado);
  }

  // GET: Listar todos los estudiantes registrados.
  @GetMapping
  public List<Estudiante> listar() {
    return repository.findAll();
  }

  // GET: Buscar un estudiante mediante su ID.
  @GetMapping("/{id}")
  public ResponseEntity<Estudiante> buscarPorId(
      @PathVariable Long id) {

    // Devuelve 200 si existe o 404 si no existe.
    return repository.findById(id)
        .map(ResponseEntity::ok)
        .orElse(ResponseEntity.notFound().build());
  }

  // PUT: Actualizar los datos de un estudiante.
  @PutMapping("/{id}")
  public ResponseEntity<Estudiante> actualizar(
      @PathVariable Long id,
      @Valid @RequestBody Estudiante datos) {

    // Buscar el estudiante que se desea actualizar.
    return repository.findById(id)
        .map(estudiante -> {

          // Verificar DNI duplicado en otro estudiante.
          if (repository.existsByDniAndIdNot(
              datos.getDni(), id)) {

            return ResponseEntity.status(
                HttpStatus.CONFLICT)
                .<Estudiante>build();
          }

          // Verificar correo duplicado en otro estudiante.
          if (repository.existsByCorreoAndIdNot(
              datos.getCorreo(), id)) {

            return ResponseEntity.status(
                HttpStatus.CONFLICT)
                .<Estudiante>build();
          }

          // Actualizar los campos del estudiante.
          estudiante.setNombres(datos.getNombres());
          estudiante.setApellidos(datos.getApellidos());
          estudiante.setDni(datos.getDni());
          estudiante.setCorreo(datos.getCorreo());
          estudiante.setCarrera(datos.getCarrera());

          // Guardar los cambios y devolver HTTP 200.
          return ResponseEntity.ok(
              repository.save(estudiante));

        })
        .orElse(ResponseEntity.notFound().build());
  }

  // DELETE: Eliminar un estudiante mediante su ID.
  @DeleteMapping("/{id}")
  public ResponseEntity<Void> eliminar(
      @PathVariable Long id) {

    // Comprueba si el estudiante existe.
    if (!repository.existsById(id)) {
      return ResponseEntity.notFound().build();
    }

    // Elimina el registro de la base de datos.
    repository.deleteById(id);

    // Devuelve HTTP 204 (No Content).
    return ResponseEntity.noContent().build();
  }
}