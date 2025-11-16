import React from 'react';

class PropsExample extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}!</h1>;
  }
}

export default PropsExample;