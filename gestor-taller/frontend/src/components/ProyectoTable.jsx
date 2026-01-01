export default function ProyectoTable({ proyectos, onEditar, onEliminar }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Nombre Cliente</th>
          <th>Inicio</th>
          <th>Fin</th>
          <th>Responsable</th>
          <th>Avance (%)</th>
          <th>Estado</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {proyectos.map((p) => (
          <tr key={p.id}>
            <td>{p.nombreCliente}</td>
            <td>{p.fechaInicio}</td>
            <td>{p.fechaFin}</td>
            <td>{p.responsable}</td>
            <td>{p.avance}%</td>
            <td>{p.estado}</td>
            <td>
              <button onClick={() => onEditar(p.id)}>Editar</button>
              <button onClick={() => onEliminar(p.id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
