import React from 'react';

const ThemeContext = React.createContext('light');

class ContextApiExample extends React.Component {
  render() {
    return (
      <ThemeContext.Provider value="dark">
        <Toolbar />
      </ThemeContext.Provider>
    );
  }
}

function Toolbar() {
  return (
    <div>
      <ThemedButton />
    </div>
  );
}

class ThemedButton extends React.Component {
  static contextType = ThemeContext;

  render() {
    return <button theme={this.context}>I am a themed button</button>;
  }
}

export default ContextApiExample;