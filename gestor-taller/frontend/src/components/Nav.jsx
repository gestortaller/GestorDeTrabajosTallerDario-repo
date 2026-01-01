// src/components/Nav.jsx
export default function Nav({ modoActual, setModoActual }) {
  return (
    <nav>
      <button
        id="btnProyectos"
        className={modoActual === "proyectos" ? "activo" : ""}
        onClick={() => setModoActual("proyectos")}
      >
        Proyectos
      </button>
      <button
        id="btnMateriales"
        className={modoActual === "materiales" ? "activo" : ""}
        onClick={() => setModoActual("materiales")}
      >
        Materiales
      </button>
    </nav>
  );
}
