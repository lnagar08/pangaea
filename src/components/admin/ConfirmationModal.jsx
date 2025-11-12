import { Modal } from "react-bootstrap";

export default function ConfirmationModal({ show, message, onConfirm, onCancel }){
    if (!show) {
        return null;
    }

  return (
    <Modal className="modaldesign" show={show} onHide={onCancel}>
    <div className="modal-overlay">
      <div className="modal-content">
        <p>{message}</p>
        <button onClick={onConfirm}>Confirm</button>
        <button onClick={onCancel}>Cancel</button>
      </div>
    </div>
    </Modal>
  );
}