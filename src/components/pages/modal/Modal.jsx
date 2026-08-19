import React from 'react'
import './modal.scss'

const Modal = ({ active, id, children }) => (
  <div id={id} className={`modal ${active ? 'active' : ''}`}>
    {children}
  </div>
)

export const ModalContent = ({ onClose, children }) => (
  <div className="modal-content">
    <button type="button" className="modal-close" onClick={onClose} aria-label="Close trailer">
      x
    </button>
    {children}
  </div>
)

export default Modal
