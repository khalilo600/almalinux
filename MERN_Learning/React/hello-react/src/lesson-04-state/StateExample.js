import React from 'react';

class StateExample extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      greeting: 'Hello, from state!'
    };
  }

  render() {
    return <h1>{this.state.greeting}</h1>;
  }
}

export default StateExample;