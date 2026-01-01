import { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import Nav from "./components/Nav.jsx";
import ProyectoTable from "./components/ProyectoTable.jsx";
import ProyectoForm from "./components/ProyectoForm.jsx";
import MaterialTable from "./components/MaterialTable.jsx";
import MaterialForm from "./components/MaterialForm.jsx";
import Modal from "./components/Modal.jsx";
import  "./style.css";

function App() {
  const [modoActual, setModoActual] = useState("proyectos");

  // Proyectos
  const [proyectos, setProyectos] = useState([]);
  const [proyectoEditando, setProyectoEditando] = useState(null);

  const guardarProyecto = (nuevo) => {
    setProyectos((prev) => {
      const existe = prev.some((p) => p.id === nuevo.id);
      return existe
        ? prev.map((p) => (p.id === nuevo.id ? nuevo : p))
        : [...prev, nuevo];
    });
    setModalVisible(false);
    setProyectoEditando(null);
  };

  const eliminarProyecto = (id) => {
    setProyectos(proyectos.filter((p) => p.id !== id));
  };

  const editarProyecto = (id) => {
    const proyecto = proyectos.find((p) => p.id === id);
    setProyectoEditando(proyecto);
    setModalVisible(true);
  };

  const abrirNuevoProyecto = () => {
    setProyectoEditando(null);
    setModalVisible(true);
  };

  // Materiales
  const [materiales, setMateriales] = useState([]);
  const [materialEditando, setMaterialEditando] = useState(null);

  const guardarMaterial = (nuevo) => {
    setMateriales((prev) => {
      const existe = prev.some((m) => m.id === nuevo.id);
      return existe
        ? prev.map((m) => (m.id === nuevo.id ? nuevo : m))
        : [...prev, nuevo];
    });
    setModalVisible(false);
    setMaterialEditando(null);
  };

  const eliminarMaterial = (id) => {
    setMateriales(materiales.filter((m) => m.id !== id));
  };

  const editarMaterial = (id) => {
    const material = materiales.find((m) => m.id === id);
    setMaterialEditando(material);
    setModalVisible(true);
  };

  const abrirNuevoMaterial = () => {
    setMaterialEditando(null);
    setModalVisible(true);
  };

  // Modal
  const [modalVisible, setModalVisible] = useState(false);

  // Guardar en localStorage
  useEffect(() => {
    localStorage.setItem("proyectos", JSON.stringify(proyectos));
  }, [proyectos]);

  useEffect(() => {
    localStorage.setItem("materiales", JSON.stringify(materiales));
  }, [materiales]);

  // Cargar desde localStorage al iniciar
  useEffect(() => {
    const proyectosGuardados = localStorage.getItem("proyectos");
    const materialesGuardados = localStorage.getItem("materiales");

    if (proyectosGuardados) {
      setProyectos(JSON.parse(proyectosGuardados));
    }

    if (materialesGuardados) {
      setMateriales(JSON.parse(materialesGuardados));
    }
  }, []);

  return (
    <>
      <Header />
      <Nav modoActual={modoActual} setModoActual={setModoActual} />
      <main>
        {modoActual === "proyectos" && (
          <section>
            <h2>Proyectos en Ejecución</h2>
            <button onClick={abrirNuevoProyecto}>+ Agregar Proyecto</button>
            <ProyectoTable
              proyectos={proyectos}
              onEditar={editarProyecto}
              onEliminar={eliminarProyecto}
            />
          </section>
        )}

        {modoActual === "materiales" && (
          <section>
            <h2>Inventario de Materiales</h2>
            <button onClick={abrirNuevoMaterial}>+ Agregar Material</button>
            <MaterialTable
              materiales={materiales}
              onEditar={editarMaterial}
              onEliminar={eliminarMaterial}
            />
          </section>
        )}
      </main>

      <Modal
        visible={modalVisible}
        titulo={
          modoActual === "proyectos"
            ? proyectoEditando
              ? "Editar Proyecto"
              : "Nuevo Proyecto"
            : materialEditando
            ? "Editar Material"
            : "Nuevo Material"
        }
        onClose={() => {
          setModalVisible(false);
          setProyectoEditando(null);
          setMaterialEditando(null);
        }}
      >
        {modoActual === "proyectos" ? (
          <ProyectoForm
            proyectoInicial={proyectoEditando}
            onGuardar={guardarProyecto}
          />
        ) : (
          <MaterialForm
            materialInicial={materialEditando}
            onGuardar={guardarMaterial}
          />
        )}
      </Modal>
    </>
  );
}

export default App;
