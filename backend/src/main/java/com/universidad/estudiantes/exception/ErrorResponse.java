package com.universidad.estudiantes.exception;

import java.time.LocalDateTime;
import java.util.Map;

// Estructura uniforme para las respuestas de error.
public record ErrorResponse(

    LocalDateTime fecha,
    int estado,
    String error,
    String mensaje,
    Map<String, String> detalles

) {
}