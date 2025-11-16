import React from 'react';
import ReactDOM from 'react-dom';

function Modal(props) {
  return ReactDOM.createPortal(
    <div className="modal">
      {props.children}
    </div>,
    document.getElementById('modal-root')
  );
}

export default Modal;