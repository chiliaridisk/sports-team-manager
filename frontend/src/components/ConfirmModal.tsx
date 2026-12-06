import '../css/ConfirmModal.css'

type ConfirmModalProps = {
  title: string
  message: string
  confirmText?: string
  onConfirm: () => void
  onCancel: () => void
}

function ConfirmModal({ title, message, confirmText = 'Διαγραφή', onConfirm, onCancel }: ConfirmModalProps) {

    return (
        <div className = "modal-backdrop" onClick={onCancel}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">{title}</h2>
        <p className="modal-message">{message}</p>
        <div className="modal-actions">
          <button className="modal-cancel" onClick={onCancel}>Ακύρωση</button>
          <button className="modal-confirm" onClick={onConfirm}>{confirmText}</button>
        </div>
      </div>
    </div>

    )

}

export default ConfirmModal