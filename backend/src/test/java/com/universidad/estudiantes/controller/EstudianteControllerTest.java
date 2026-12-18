
package com.universidad.estudiantes.controller;

import com.universidad.estudiantes.entity.Estudiante;
import com.universidad.estudiantes.repository.EstudianteRepository;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.http.MediaType;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

// Pruebas independientes del controlador REST
@WebMvcTest(EstudianteController.class)
class EstudianteControllerTest {

  private static final String API_URL = "/api/estudiantes";

  // Permite simular peticiones HTTP
  @Autowired
  private MockMvc mockMvc;

  // Simula el repositorio sin conectarse a MySQL
  @MockitoBean
  private EstudianteRepository repository;

  // Datos válidos para las pruebas
  private static final String ESTUDIANTE_VALIDO = """
      {
          "nombres": "Carlos Alberto",
          "apellidos": "Mendoza Quispe",
          "dni": "78945612",
          "correo": "carlos.prueba@example.com",
          "carrera": "APSTI"
      }
      """;

  // ==========================================
  // PRUEBA 1: REGISTRAR ESTUDIANTE VÁLIDO
  // ==========================================

  @Test
  void registrarEstudianteValido() throws Exception {

    when(repository.existsByDni("78945612"))
        .thenReturn(false);

    when(repository.existsByCorreo("carlos.prueba@example.com"))
        .thenReturn(false);

    when(repository.save(any(Estudiante.class)))
        .thenAnswer(invocation -> {
          Estudiante estudiante = invocation.getArgument(0);
          estudiante.setId(1L);
          return estudiante;
        });

    mockMvc.perform(post(API_URL)
        .contentType(MediaType.APPLICATION_JSON)
        .content(ESTUDIANTE_VALIDO))
        .andExpect(status().isCreated())
        .andExpect(jsonPath("$.id").value(1))
        .andExpect(jsonPath("$.nombres").value("Carlos Alberto"))
        .andExpect(jsonPath("$.dni").value("78945612"));
  }

  // ==========================================
  // PRUEBA 2: DNI INVÁLIDO
  // ==========================================

  @Test
  void registrarDniInvalido() throws Exception {

    String json = ESTUDIANTE_VALIDO
        .replace("78945612", "abc");

    mockMvc.perform(post(API_URL)
        .contentType(MediaType.APPLICATION_JSON)
        .content(json))
        .andExpect(status().isBadRequest())
        .andExpect(jsonPath("$.estado").value(400))
        .andExpect(jsonPath("$.detalles.dni").exists());

    verifyNoInteractions(repository);
  }

  // ==========================================
  // PRUEBA 3: DNI DUPLICADO
  // ==========================================

  @Test
  void registrarDniDuplicado() throws Exception {

    when(repository.existsByDni("78945612"))
        .thenReturn(true);

    mockMvc.perform(post(API_URL)
        .contentType(MediaType.APPLICATION_JSON)
        .content(ESTUDIANTE_VALIDO))
        .andExpect(status().isConflict())
        .andExpect(jsonPath("$.estado").value(409))
        .andExpect(jsonPath("$.mensaje")
            .value("El DNI ya está registrado"));
  }

  // ==========================================
  // PRUEBA 4: ESTUDIANTE INEXISTENTE
  // ==========================================

  @Test
  void buscarEstudianteInexistente() throws Exception {

    when(repository.findById(9999L))
        .thenReturn(Optional.empty());

    mockMvc.perform(get(API_URL + "/9999"))
        .andExpect(status().isNotFound())
        .andExpect(jsonPath("$.estado").value(404))
        .andExpect(jsonPath("$.mensaje")
            .value("No se encontró el estudiante con ID: 9999"));
  }

  // ==========================================
  // PRUEBA 5: CORREO INVÁLIDO
  // ==========================================

  @Test
  void registrarCorreoInvalido() throws Exception {

    String json = ESTUDIANTE_VALIDO
        .replace("carlos.prueba@example.com", "correo-invalido");

    mockMvc.perform(post(API_URL)
        .contentType(MediaType.APPLICATION_JSON)
        .content(json))
        .andExpect(status().isBadRequest())
        .andExpect(jsonPath("$.estado").value(400))
        .andExpect(jsonPath("$.detalles.correo").exists());

    verifyNoInteractions(repository);
  }

  // ==========================================
  // PRUEBA 6: NOMBRES VACÍOS
  // ==========================================

  @Test
  void registrarNombresVacios() throws Exception {

    String json = ESTUDIANTE_VALIDO
        .replace("Carlos Alberto", "");

    mockMvc.perform(post(API_URL)
        .contentType(MediaType.APPLICATION_JSON)
        .content(json))
        .andExpect(status().isBadRequest())
        .andExpect(jsonPath("$.estado").value(400))
        .andExpect(jsonPath("$.detalles.nombres").exists());

    verifyNoInteractions(repository);
  }

  // ==========================================
  // PRUEBA 7: CORREO DUPLICADO
  // ==========================================

  @Test
  void registrarCorreoDuplicado() throws Exception {

    when(repository.existsByDni("78945612"))
        .thenReturn(false);

    when(repository.existsByCorreo("carlos.prueba@example.com"))
        .thenReturn(true);

    mockMvc.perform(post(API_URL)
        .contentType(MediaType.APPLICATION_JSON)
        .content(ESTUDIANTE_VALIDO))
        .andExpect(status().isConflict())
        .andExpect(jsonPath("$.estado").value(409))
        .andExpect(jsonPath("$.mensaje")
            .value("El correo electrónico ya está registrado"));
  }

  // ==========================================
  // PRUEBA 8: CARRERA VACÍA
  // ==========================================

  @Test
  void registrarCarreraVacia() throws Exception {

    String json = ESTUDIANTE_VALIDO
        .replace("APSTI", "");

    mockMvc.perform(post(API_URL)
        .contentType(MediaType.APPLICATION_JSON)
        .content(json))
        .andExpect(status().isBadRequest())
        .andExpect(jsonPath("$.estado").value(400))
        .andExpect(jsonPath("$.detalles.carrera").exists());

    verifyNoInteractions(repository);
  }
}
