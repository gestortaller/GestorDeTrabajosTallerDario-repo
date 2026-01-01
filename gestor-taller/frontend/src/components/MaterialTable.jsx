export default function MaterialTable({ materiales, onEditar, onEliminar }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Tipo</th>
          <th>Medida</th>
          <th>Cantidad</th>
          <th>Ubicación</th>
          <th>Proyecto Asignado</th>
          <th>Estado</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {materiales.map((m) => (
          <tr key={m.id}>
            <td>{m.nombre}</td>
            <td>{m.tipo}</td>
            <td>{m.medida}</td>
            <td>{m.cantidad}</td>
            <td>{m.ubicacion}</td>
            <td>{m.proyectoAsignado}</td>
            <td>{m.estado}</td>
            <td>
              <button onClick={() => onEditar(m.id)}>Editar</button>
              <button onClick={() => onEliminar(m.id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
