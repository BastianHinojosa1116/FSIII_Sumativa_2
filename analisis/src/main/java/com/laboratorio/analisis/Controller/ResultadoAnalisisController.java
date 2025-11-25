package com.laboratorio.analisis.controller;

import com.laboratorio.analisis.model.ResultadoAnalisis;
import com.laboratorio.analisis.repository.AnalisisRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/resultados")
public class ResultadoAnalisisController {

    private final AnalisisRepository analisisRepository;

    public ResultadoAnalisisController(AnalisisRepository analisisRepository) {
        this.analisisRepository = analisisRepository;
    }

    // Listar todos los resultados
    @GetMapping
    public List<ResultadoAnalisis> listarResultados() {
        return analisisRepository.findAll();
    }

    // Obtener resultado por ID
    @GetMapping("/{id}")
    public ResultadoAnalisis obtenerResultado(@PathVariable Long id) {
        return analisisRepository.findById(id).orElse(null);
    }

    // Crear un nuevo resultado
    @PostMapping
    public ResultadoAnalisis crearResultado(@RequestBody ResultadoAnalisis resultado) {
        return analisisRepository.save(resultado);
    }

    // Actualizar un resultado existente
    @PutMapping("/{id}")
    public ResultadoAnalisis actualizarResultado(@PathVariable Long id, @RequestBody ResultadoAnalisis resultadoActualizado) {
        return analisisRepository.findById(id)
                .map(r -> {
                    r.setTipoAnalisis(resultadoActualizado.getTipoAnalisis());
                    r.setResultado(resultadoActualizado.getResultado());
                    r.setUnidad(resultadoActualizado.getUnidad());
                    r.setObservaciones(resultadoActualizado.getObservaciones());
                    return analisisRepository.save(r);
                })
                .orElse(null);
    }

    // Eliminar un resultado
    @DeleteMapping("/{id}")
    public void eliminarResultado(@PathVariable Long id) {
        analisisRepository.deleteById(id);
    }
    
}
