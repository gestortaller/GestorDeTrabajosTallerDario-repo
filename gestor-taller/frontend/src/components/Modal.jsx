export default function Modal({ visible, titulo, onClose, children }) {
  if (!visible) return null;

  return (
    <div className="modal visible">
      <div className="modal-contenido">
        <h3>{titulo}</h3>
        {children}
        <div className="acciones-modal">
          <button className="cancelar" onClick={onClose}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}
