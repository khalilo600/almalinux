import React from 'react';

class LifecycleExample extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      greeting: 'Hello, from state!'
    };
  }

  componentDidMount() {
    console.log('Component did mount!');
  }

  render() {
    return <h1>{this.state.greeting}</h1>;
  }
}

export default LifecycleExample;