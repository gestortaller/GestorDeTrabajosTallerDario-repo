// ==============================
// 📦 VARIABLES Y DATOS INICIALES
// ==============================
let proyectos = [];
let materiales = [];
let editando = null;
let modoActual = "proyectos"; // proyectos | materiales

// ==============================
// 🧭 ELEMENTOS DEL DOM
// ==============================
const btnProyectos = document.getElementById("btnProyectos");
const btnMateriales = document.getElementById("btnMateriales");
const seccionProyectos = document.getElementById("seccionProyectos");
const seccionMateriales = document.getElementById("seccionMateriales");
const modal = document.getElementById("modal");
const modalTitulo = document.getElementById("modalTitulo");
const formulario = document.getElementById("formulario");
const guardarBtn = document.getElementById("guardarBtn");
const cancelarBtn = document.getElementById("cancelarBtn");

const tablaProyectos = document.getElementById("tablaProyectos").querySelector("tbody");
const tablaMateriales = document.getElementById("tablaMateriales").querySelector("tbody");

// ==============================
// 🔄 CAMBIO ENTRE SECCIONES
// ==============================
btnProyectos.addEventListener("click", () => {
  modoActual = "proyectos";
  btnProyectos.classList.add("activo");
  btnMateriales.classList.remove("activo");
  seccionProyectos.classList.replace("oculto", "visible");
  seccionMateriales.classList.replace("visible", "oculto");
});

btnMateriales.addEventListener("click", () => {
  modoActual = "materiales";
  btnMateriales.classList.add("activo");
  btnProyectos.classList.remove("activo");
  seccionMateriales.classList.replace("oculto", "visible");
  seccionProyectos.classList.replace("visible", "oculto");
});

// ==============================
// ➕ AGREGAR NUEVOS ELEMENTOS
// ==============================
document.getElementById("agregarProyecto").addEventListener("click", () => {
  mostrarModal("Nuevo Proyecto");
  crearFormularioProyecto();
});

document.getElementById("agregarMaterial").addEventListener("click", () => {
  mostrarModal("Nuevo Material");
  crearFormularioMaterial();
});

// ==============================
// 🪟 MOSTRAR Y CERRAR MODAL
// ==============================
cancelarBtn.addEventListener("click", cerrarModal);

function mostrarModal(titulo) {
  modalTitulo.textContent = titulo;
  modal.classList.remove("oculto");
  modal.classList.add("visible");
}

function cerrarModal() {
  modal.classList.add("oculto");
  modal.classList.remove("visible");
  formulario.innerHTML = "";
  editando = null;
}

// ==============================
// 🧱 FORMULARIOS DINÁMICOS
// ==============================
function crearFormularioProyecto(proyecto = {}) {
  formulario.innerHTML = `
    <label>Nombre:</label>
    <input type="text" id="nombre" value="${proyecto.nombre || ""}" required>
    <label>Fecha de inicio:</label>
    <input type="date" id="fechaInicio" value="${proyecto.fechaInicio || ""}" required>
    <label>Fecha de fin:</label>
    <input type="date" id="fechaFin" value="${proyecto.fechaFin || ""}" required>
    <label>Responsable:</label>
    <input type="text" id="responsable" value="${proyecto.responsable || ""}">
    <label>Avance (%):</label>
    <input type="number" id="avance" min="0" max="100" value="${proyecto.avance || 0}">
    <label>Estado:</label>
    <select id="estado">
      <option ${proyecto.estado === "En progreso" ? "selected" : ""}>En progreso</option>
      <option ${proyecto.estado === "Completado" ? "selected" : ""}>Completado</option>
      <option ${proyecto.estado === "Pendiente" ? "selected" : ""}>Pendiente</option>
    </select>
    <label>Observaciones:</label>
    <textarea id="observaciones">${proyecto.observaciones || ""}</textarea>
  `;
}

function crearFormularioMaterial(material = {}) {
  formulario.innerHTML = `
    <label>Nombre:</label>
    <input type="text" id="nombre" value="${material.nombre || ""}" required>
    <label>Tipo:</label>
    <input type="text" id="tipo" value="${material.tipo || ""}">
    <label>Medida:</label>
    <input type="text" id="medida" value="${material.medida || ""}">
    <label>Cantidad:</label>
    <input type="number" id="cantidad" value="${material.cantidad || 0}">
    <label>Ubicación:</label>
    <input type="text" id="ubicacion" value="${material.ubicacion || ""}">
    <label>Proyecto asignado:</label>
    <input type="text" id="proyectoAsignado" value="${material.proyectoAsignado || ""}">
    <label>Estado:</label>
    <select id="estado">
      <option ${material.estado === "Disponible" ? "selected" : ""}>Disponible</option>
      <option ${material.estado === "En uso" ? "selected" : ""}>En uso</option>
      <option ${material.estado === "Agotado" ? "selected" : ""}>Agotado</option>
    </select>
  `;
}

// ==============================
// 💾 GUARDAR DATOS
// ==============================
guardarBtn.addEventListener("click", (e) => {
  e.preventDefault();
  if (modoActual === "proyectos") guardarProyecto();
  else guardarMaterial();
  cerrarModal();
  actualizarTablas();
});

function guardarProyecto() {
  const nuevo = {
    id: editando || Date.now(),
    nombre: document.getElementById("nombre").value,
    fechaInicio: document.getElementById("fechaInicio").value,
    fechaFin: document.getElementById("fechaFin").value,
    responsable: document.getElementById("responsable").value,
    avance: Number(document.getElementById("avance").value),
    estado: document.getElementById("estado").value,
    observaciones: document.getElementById("observaciones").value,
  };

  if (editando) {
    proyectos = proyectos.map((p) => (p.id === editando ? nuevo : p));
  } else {
    proyectos.push(nuevo);
  }
}

function guardarMaterial() {
  const nuevo = {
    id: editando || Date.now(),
    nombre: document.getElementById("nombre").value,
    tipo: document.getElementById("tipo").value,
    medida: document.getElementById("medida").value,
    cantidad: Number(document.getElementById("cantidad").value),
    ubicacion: document.getElementById("ubicacion").value,
    proyectoAsignado: document.getElementById("proyectoAsignado").value,
    estado: document.getElementById("estado").value,
  };

  if (editando) {
    materiales = materiales.map((m) => (m.id === editando ? nuevo : m));
  } else {
    materiales.push(nuevo);
  }
}

// ==============================
// 💾 GUARDAR Y CARGAR LOCALSTORAGE
// ==============================
function guardarEnLocalStorage() {
  localStorage.setItem("proyectos", JSON.stringify(proyectos));
  localStorage.setItem("materiales", JSON.stringify(materiales));
}

function cargarDesdeLocalStorage() {
  const proyectosGuardados = localStorage.getItem("proyectos");
  const materialesGuardados = localStorage.getItem("materiales");

  if (proyectosGuardados) proyectos = JSON.parse(proyectosGuardados);
  if (materialesGuardados) materiales = JSON.parse(materialesGuardados);
}

// ==============================
// 📋 ACTUALIZAR TABLAS
// ==============================
function actualizarTablas() {
  tablaProyectos.innerHTML = proyectos
    .map(
      (p) => `
    <tr>
      <td>${p.nombre}</td>
      <td>${p.fechaInicio}</td>
      <td>${p.fechaFin}</td>
      <td>${p.responsable}</td>
      <td>${p.avance}%</td>
      <td>${p.estado}</td>
      <td>
        <button class="editar" onclick="editarProyecto(${p.id})">Editar</button>
        <button class="eliminar" onclick="eliminarProyecto(${p.id})">Eliminar</button>
      </td>
    </tr>`
    )
    .join("");

  tablaMateriales.innerHTML = materiales
    .map(
      (m) => `
    <tr>
      <td>${m.nombre}</td>
      <td>${m.tipo}</td>
      <td>${m.medida}</td>
      <td>${m.cantidad}</td>
      <td>${m.ubicacion}</td>
      <td>${m.proyectoAsignado}</td>
      <td>${m.estado}</td>
      <td>
        <button class="editar" onclick="editarMaterial(${m.id})">Editar</button>
        <button class="eliminar" onclick="eliminarMaterial(${m.id})">Eliminar</button>
      </td>
    </tr>`
    )
    .join("");

  guardarEnLocalStorage();
}

// ==============================
// ✏️ EDITAR / ELIMINAR
// ==============================
function editarProyecto(id) {
  const proyecto = proyectos.find((p) => p.id === id);
  editando = id;
  mostrarModal("Editar Proyecto");
  crearFormularioProyecto(proyecto);
}

function eliminarProyecto(id) {
  proyectos = proyectos.filter((p) => p.id !== id);
  actualizarTablas();
}

function editarMaterial(id) {
  const material = materiales.find((m) => m.id === id);
  editando = id;
  mostrarModal("Editar Material");
  crearFormularioMaterial(material);
}

function eliminarMaterial(id) {
  materiales = materiales.filter((m) => m.id !== id);
  actualizarTablas();
}

// ==============================
// 🚀 INICIALIZACIÓN
// ==============================
cargarDesdeLocalStorage();
actualizarTablas();
