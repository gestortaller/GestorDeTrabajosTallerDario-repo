import { useState, useEffect } from "react";

export default function ProyectoForm({ proyectoInicial, onGuardar }) {
  const [proyecto, setProyecto] = useState({
    id: proyectoInicial?.id || Date.now(),
    nombre: proyectoInicial?.nombreCliente || "",
    fechaInicio: proyectoInicial?.fechaInicio || "",
    fechaFin: proyectoInicial?.fechaFin || "",
    responsable: proyectoInicial?.responsable || "",
    avance: proyectoInicial?.avance || 0,
    estado: proyectoInicial?.estado || "En progreso",
    observaciones: proyectoInicial?.observaciones || "",
  });

  useEffect(() => {
    if (proyectoInicial) setProyecto(proyectoInicial);
  }, [proyectoInicial]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setProyecto({ ...proyecto, [id]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGuardar(proyecto);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Nombre Cliente:</label>
      <input type="text" id="nombre" value={proyecto.nombreCliente} onChange={handleChange} required />

      <label>Fecha de inicio:</label>
      <input type="date" id="fechaInicio" value={proyecto.fechaInicio} onChange={handleChange} required />

      <label>Fecha de fin:</label>
      <input type="date" id="fechaFin" value={proyecto.fechaFin} onChange={handleChange} required />

      <label>Responsable:</label>
      <input type="text" id="responsable" value={proyecto.responsable} onChange={handleChange} />

      <label>Avance (%):</label>
      <input type="number" id="avance" min="0" max="100" value={proyecto.avance} onChange={handleChange} />

      <label>Estado:</label>
      <select id="estado" value={proyecto.estado} onChange={handleChange}>
        <option>En progreso</option>
        <option>Completado</option>
        <option>Pendiente</option>
      </select>

      <label>Observaciones:</label>
      <textarea id="observaciones" value={proyecto.observaciones} onChange={handleChange} />

      <button type="submit" className="guardar">Guardar</button>
    </form>
  );
}
