import { useState, useEffect } from "react";

export default function MaterialForm({ materialInicial, onGuardar }) {
  const [material, setMaterial] = useState({
    id: materialInicial?.id || Date.now(),
    nombre: materialInicial?.nombre || "",
    tipo: materialInicial?.tipo || "",
    medida: materialInicial?.medida || "",
    cantidad: materialInicial?.cantidad || 0,
    ubicacion: materialInicial?.ubicacion || "",
    proyectoAsignado: materialInicial?.proyectoAsignado || "",
    estado: materialInicial?.estado || "Disponible",
  });

  useEffect(() => {
    if (materialInicial) setMaterial(materialInicial);
  }, [materialInicial]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setMaterial({ ...material, [id]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGuardar(material);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Nombre:</label>
      <input type="text" id="nombre" value={material.nombre} onChange={handleChange} required />

      <label>Tipo:</label>
      <input type="text" id="tipo" value={material.tipo} onChange={handleChange} />

      <label>Medida:</label>
      <input type="text" id="medida" value={material.medida} onChange={handleChange} />

      <label>Cantidad:</label>
      <input type="number" id="cantidad" value={material.cantidad} onChange={handleChange} />

      <label>Ubicación:</label>
      <input type="text" id="ubicacion" value={material.ubicacion} onChange={handleChange} />

      <label>Proyecto asignado:</label>
      <input type="text" id="proyectoAsignado" value={material.proyectoAsignado} onChange={handleChange} />

      <label>Estado:</label>
      <select id="estado" value={material.estado} onChange={handleChange}>
        <option>Disponible</option>
        <option>En uso</option>
        <option>Agotado</option>
      </select>

      <button type="submit" className="guardar">Guardar</button>
    </form>
  );
}
