package com.laboratorio.analisis.model;

import jakarta.persistence.*;

@Entity
@Table(name = "RESULTADO_ANALISIS")
public class ResultadoAnalisis {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String tipoAnalisis;  // Ej: "Sangre", "Orina", etc.
    private String resultado;      // Ej: "Normal", "Positivo", "Negativo"
    private String unidad;         // Ej: "mg/dL", "mmol/L"
    private String observaciones;  // Observaciones opcionales

    public ResultadoAnalisis() {}

    public ResultadoAnalisis(Long id, String tipoAnalisis, String resultado, String unidad, String observaciones) {
        this.id = id;
        this.tipoAnalisis = tipoAnalisis;
        this.resultado = resultado;
        this.unidad = unidad;
        this.observaciones = observaciones;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTipoAnalisis() { return tipoAnalisis; }
    public void setTipoAnalisis(String tipoAnalisis) { this.tipoAnalisis = tipoAnalisis; }

    public String getResultado() { return resultado; }
    public void setResultado(String resultado) { this.resultado = resultado; }

    public String getUnidad() { return unidad; }
    public void setUnidad(String unidad) { this.unidad = unidad; }

    public String getObservaciones() { return observaciones; }
    public void setObservaciones(String observaciones) { this.observaciones = observaciones; }
}
