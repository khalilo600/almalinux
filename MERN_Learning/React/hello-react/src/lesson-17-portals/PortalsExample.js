import React from 'react';
import Modal from './Modal';

class PortalsExample extends React.Component {
  constructor(props) {
    super(props);
    this.state = { showModal: false };
    this.handleShow = this.handleShow.bind(this);
    this.handleHide = this.handleHide.bind(this);
  }

  handleShow() {
    this.setState({ showModal: true });
  }

  handleHide() {
    this.setState({ showModal: false });
  }

  render() {
    const modal = this.state.showModal ? (
      <Modal>
        <div className="modal-content">
          With a portal, we can render content into a different part of the DOM tree,
          even if it is not a child of the parent component.
          <button onClick={this.handleHide}>Hide Modal</button>
        </div>
      </Modal>
    ) : null;

    return (
      <div className="app">
        This div has a z-index of 1.
        <button onClick={this.handleShow}>Show Modal</button>
        {modal}
      </div>
    );
  }
}

export default PortalsExample;