package com.universidad.estudiantes.controller;

import com.universidad.estudiantes.entity.Estudiante;
import com.universidad.estudiantes.repository.EstudianteRepository;
import com.universidad.estudiantes.exception.RecursoNoEncontradoException;
import com.universidad.estudiantes.exception.RecursoDuplicadoException;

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

  private final EstudianteRepository repository;

  // Inyección de dependencias.
  public EstudianteController(EstudianteRepository repository) {
    this.repository = repository;
  }

  // POST: Registrar un nuevo estudiante.
  @PostMapping
  public ResponseEntity<Estudiante> registrar(
      @Valid @RequestBody Estudiante estudiante) {

    // Comprobar DNI duplicado.
    if (repository.existsByDni(estudiante.getDni())) {
      throw new RecursoDuplicadoException(
          "El DNI ya está registrado");
    }

    // Comprobar correo duplicado.
    if (repository.existsByCorreo(estudiante.getCorreo())) {
      throw new RecursoDuplicadoException(
          "El correo electrónico ya está registrado");
    }

    estudiante.setId(null);

    Estudiante guardado = repository.save(estudiante);

    return ResponseEntity.status(HttpStatus.CREATED)
        .body(guardado);
  }

  // GET: Listar todos los estudiantes.
  @GetMapping
  public List<Estudiante> listar() {
    return repository.findAll();
  }

  // GET: Buscar un estudiante por ID.
  @GetMapping("/{id}")
  public ResponseEntity<Estudiante> buscarPorId(
      @PathVariable Long id) {

    Estudiante estudiante = repository.findById(id)
        .orElseThrow(() -> new RecursoNoEncontradoException(
            "No se encontró el estudiante con ID: " + id));

    return ResponseEntity.ok(estudiante);
  }

  // PUT: Actualizar un estudiante.
  @PutMapping("/{id}")
  public ResponseEntity<Estudiante> actualizar(
      @PathVariable Long id,
      @Valid @RequestBody Estudiante datos) {

    // Verificar que el estudiante exista.
    Estudiante estudiante = repository.findById(id)
        .orElseThrow(() -> new RecursoNoEncontradoException(
            "No se encontró el estudiante con ID: " + id));

    // Verificar DNI duplicado en otro estudiante.
    if (repository.existsByDniAndIdNot(datos.getDni(), id)) {
      throw new RecursoDuplicadoException(
          "El DNI ya pertenece a otro estudiante");
    }

    // Verificar correo duplicado en otro estudiante.
    if (repository.existsByCorreoAndIdNot(datos.getCorreo(), id)) {
      throw new RecursoDuplicadoException(
          "El correo electrónico ya pertenece a otro estudiante");
    }

    // Actualizar los datos.
    estudiante.setNombres(datos.getNombres());
    estudiante.setApellidos(datos.getApellidos());
    estudiante.setDni(datos.getDni());
    estudiante.setCorreo(datos.getCorreo());
    estudiante.setCarrera(datos.getCarrera());

    return ResponseEntity.ok(repository.save(estudiante));
  }

  // DELETE: Eliminar un estudiante.
  @DeleteMapping("/{id}")
  public ResponseEntity<Void> eliminar(
      @PathVariable Long id) {

    Estudiante estudiante = repository.findById(id)
        .orElseThrow(() -> new RecursoNoEncontradoException(
            "No se encontró el estudiante con ID: " + id));

    repository.delete(estudiante);

    return ResponseEntity.noContent().build();
  }
}