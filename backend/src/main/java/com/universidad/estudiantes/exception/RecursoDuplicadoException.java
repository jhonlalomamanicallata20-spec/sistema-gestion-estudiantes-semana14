package com.universidad.estudiantes.exception;

// Excepción personalizada para registros duplicados.
public class RecursoDuplicadoException extends RuntimeException {

  public RecursoDuplicadoException(String mensaje) {
    super(mensaje);
  }
}