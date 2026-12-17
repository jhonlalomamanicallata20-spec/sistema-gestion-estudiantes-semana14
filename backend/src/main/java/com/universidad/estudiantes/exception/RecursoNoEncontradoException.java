package com.universidad.estudiantes.exception;

// Excepción personalizada para recursos no encontrados.
public class RecursoNoEncontradoException extends RuntimeException {

  public RecursoNoEncontradoException(String mensaje) {
    super(mensaje);
  }
}