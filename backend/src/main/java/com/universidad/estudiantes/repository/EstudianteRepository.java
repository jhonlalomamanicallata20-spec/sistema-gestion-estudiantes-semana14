package com.universidad.estudiantes.repository;

import com.universidad.estudiantes.entity.Estudiante;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {

  // Verificar si el DNI ya está registrado
  boolean existsByDni(String dni);

  // Verificar si el correo ya está registrado
  boolean existsByCorreo(String correo);

  // Verificar DNI duplicado al actualizar un estudiante
  boolean existsByDniAndIdNot(String dni, Long id);

  // Verificar correo duplicado al actualizar un estudiante
  boolean existsByCorreoAndIdNot(String correo, Long id);

}