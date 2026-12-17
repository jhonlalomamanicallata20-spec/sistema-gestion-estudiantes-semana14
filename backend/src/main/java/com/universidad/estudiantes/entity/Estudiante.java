package com.universidad.estudiantes.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "estudiantes")
public class Estudiante {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  // Validación de nombres
  @NotBlank(message = "Los nombres son obligatorios")
  @Size(min = 2, max = 60, message = "Los nombres deben tener entre 2 y 60 caracteres")
  @Column(nullable = false, length = 100)
  private String nombres;

  // Validación de apellidos
  @NotBlank(message = "Los apellidos son obligatorios")
  @Size(min = 2, max = 60, message = "Los apellidos deben tener entre 2 y 60 caracteres")
  @Column(nullable = false, length = 100)
  private String apellidos;

  // Validación del DNI
  @NotBlank(message = "El DNI es obligatorio")
  @Pattern(regexp = "[0-9]{8}", message = "El DNI debe contener exactamente 8 dígitos")
  @Column(nullable = false, unique = true, length = 8)
  private String dni;

  // Validación del correo
  @NotBlank(message = "El correo es obligatorio")
  @Email(message = "El correo electrónico no es válido")
  @Size(max = 150, message = "El correo no debe superar los 150 caracteres")
  @Column(nullable = false, unique = true, length = 150)
  private String correo;

  // Validación de carrera profesional
  @NotBlank(message = "La carrera es obligatoria")
  @Size(max = 100, message = "La carrera no debe superar los 100 caracteres")
  @Column(length = 100)
  private String carrera;

  // Constructor
  public Estudiante() {
  }

  // Getters y setters
  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getNombres() {
    return nombres;
  }

  public void setNombres(String nombres) {
    this.nombres = nombres;
  }

  public String getApellidos() {
    return apellidos;
  }

  public void setApellidos(String apellidos) {
    this.apellidos = apellidos;
  }

  public String getDni() {
    return dni;
  }

  public void setDni(String dni) {
    this.dni = dni;
  }

  public String getCorreo() {
    return correo;
  }

  public void setCorreo(String correo) {
    this.correo = correo;
  }

  public String getCarrera() {
    return carrera;
  }

  public void setCarrera(String carrera) {
    this.carrera = carrera;
  }
}