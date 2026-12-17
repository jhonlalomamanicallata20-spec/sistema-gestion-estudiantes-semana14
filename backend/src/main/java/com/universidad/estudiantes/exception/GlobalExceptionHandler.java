package com.universidad.estudiantes.exception;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

@RestControllerAdvice
public class GlobalExceptionHandler extends ResponseEntityExceptionHandler {

  private static final Logger logger = LoggerFactory.getLogger(GlobalExceptionHandler.class);

  // HTTP 400: Errores de validación de campos.
  @Override
  protected ResponseEntity<Object> handleMethodArgumentNotValid(
      MethodArgumentNotValidException ex,
      org.springframework.http.HttpHeaders headers,
      org.springframework.http.HttpStatusCode status,
      org.springframework.web.context.request.WebRequest request) {

    Map<String, String> detalles = new LinkedHashMap<>();

    ex.getBindingResult().getFieldErrors().forEach(error -> detalles.putIfAbsent(
        error.getField(),
        error.getDefaultMessage()));

    ErrorResponse respuesta = new ErrorResponse(
        LocalDateTime.now(),
        400,
        "Bad Request",
        "Los datos enviados no son válidos",
        detalles);

    return ResponseEntity.badRequest().body(respuesta);
  }

  // HTTP 400: JSON incorrecto o mal formado.
  @Override
  protected ResponseEntity<Object> handleHttpMessageNotReadable(
      HttpMessageNotReadableException ex,
      org.springframework.http.HttpHeaders headers,
      org.springframework.http.HttpStatusCode status,
      org.springframework.web.context.request.WebRequest request) {

    ErrorResponse respuesta = new ErrorResponse(
        LocalDateTime.now(),
        400,
        "Bad Request",
        "El formato de los datos enviados es incorrecto",
        Map.of());

    return ResponseEntity.badRequest().body(respuesta);
  }

  // HTTP 404: Recurso no encontrado.
  @ExceptionHandler(RecursoNoEncontradoException.class)
  public ResponseEntity<ErrorResponse> manejarNoEncontrado(
      RecursoNoEncontradoException ex) {

    ErrorResponse respuesta = new ErrorResponse(
        LocalDateTime.now(),
        404,
        "Not Found",
        ex.getMessage(),
        Map.of());

    return ResponseEntity.status(HttpStatus.NOT_FOUND)
        .body(respuesta);
  }

  // HTTP 409: Registro duplicado.
  @ExceptionHandler(RecursoDuplicadoException.class)
  public ResponseEntity<ErrorResponse> manejarDuplicado(
      RecursoDuplicadoException ex) {

    ErrorResponse respuesta = new ErrorResponse(
        LocalDateTime.now(),
        409,
        "Conflict",
        ex.getMessage(),
        Map.of());

    return ResponseEntity.status(HttpStatus.CONFLICT)
        .body(respuesta);
  }

  // HTTP 409: Conflictos de integridad en la base de datos.
  @ExceptionHandler(DataIntegrityViolationException.class)
  public ResponseEntity<ErrorResponse> manejarIntegridad(
      DataIntegrityViolationException ex) {

    ErrorResponse respuesta = new ErrorResponse(
        LocalDateTime.now(),
        409,
        "Conflict",
        "Los datos generan un conflicto con un registro existente",
        Map.of());

    return ResponseEntity.status(HttpStatus.CONFLICT)
        .body(respuesta);
  }

  // HTTP 500: Errores internos inesperados.
  @ExceptionHandler(Exception.class)
  public ResponseEntity<ErrorResponse> manejarErrorGeneral(
      Exception ex) {

    // Registrar el error internamente en el servidor.
    logger.error("Error interno de la aplicación", ex);

    // No exponer información técnica al usuario.
    ErrorResponse respuesta = new ErrorResponse(
        LocalDateTime.now(),
        500,
        "Internal Server Error",
        "Ocurrió un error interno en el servidor",
        Map.of());

    return ResponseEntity.status(
        HttpStatus.INTERNAL_SERVER_ERROR)
        .body(respuesta);
  }
}