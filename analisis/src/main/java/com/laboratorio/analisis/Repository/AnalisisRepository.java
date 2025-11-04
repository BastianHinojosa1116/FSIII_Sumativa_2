package com.laboratorio.analisis.repository;

import com.laboratorio.analisis.model.ResultadoAnalisis;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AnalisisRepository extends JpaRepository<ResultadoAnalisis, Long> {
}
