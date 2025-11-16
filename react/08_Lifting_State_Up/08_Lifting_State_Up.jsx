
// ----------------------------------------------------------------
// 08_Lifting_State_Up.jsx
// ----------------------------------------------------------------

import React, { useState } from 'react';

/*
 * This file demonstrates the concept of "lifting state up".
 * When multiple components need to share and reflect the same changing data,
 * it's recommended to lift the shared state up to their closest common ancestor.
 */


// --- Child Component 1: A verdict on whether water would boil ---

function BoilingVerdict(props) {
    if (props.celsius >= 100) {
        return <p style={{ color: 'red' }}>The water would boil.</p>;
    }
    return <p style={{ color: 'blue' }}>The water would not boil.</p>;
}


// --- Child Component 2: An input for the temperature ---
// This component will now receive its value and a change handler from its parent.

function TemperatureInput(props) {
    const handleChange = (event) => {
        // When the input value changes, it calls the function passed down as a prop.
        // It doesn't manage the temperature state itself.
        props.onTemperatureChange(event.target.value);
    };

    return (
        <fieldset>
            <legend>Enter temperature in {props.scale}:</legend>
            <input
                value={props.temperature}
                onChange={handleChange}
            />
        </fieldset>
    );
}


// --- The Parent Component: The "single source of truth" ---

function Calculator() {
    // The shared state (`temperature`) is "lifted up" to this parent component.
    const [temperature, setTemperature] = useState('');

    // The parent also defines the function to change the state.
    const handleTemperatureChange = (newTemperature) => {
        setTemperature(newTemperature);
    };

    return (
        <div>
            <h1>Lifting State Up</h1>
            <p>
                Both components below share the same state, which is managed by their common parent (`Calculator`).
            </p>

            {
              // The parent passes the state down as a prop (`temperature`) and also
              // passes down the function to update the state (`onTemperatureChange`).
            }
            <TemperatureInput
                scale="Celsius"
                temperature={temperature}
                onTemperatureChange={handleTemperatureChange}
            />

            {
              // This component also receives the shared state as a prop, so it
              // re-renders whenever the temperature changes.
            }
            <BoilingVerdict celsius={parseFloat(temperature)} />
        </div>
    );
}


// --- A more complex example with two inputs ---

function toCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5 / 9;
}

function toFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32;
}

function tryConvert(temperature, convert) {
    const input = parseFloat(temperature);
    if (Number.isNaN(input)) {
        return '';
    }
    const output = convert(input);
    const rounded = Math.round(output * 1000) / 1000;
    return rounded.toString();
}

function AdvancedCalculator() {
    const [temperature, setTemperature] = useState('');
    const [scale, setScale] = useState('c');

    const handleCelsiusChange = (temp) => {
        setScale('c');
        setTemperature(temp);
    }

    const handleFahrenheitChange = (temp) => {
        setScale('f');
        setTemperature(temp);
    }

    const celsius = scale === 'f' ? tryConvert(temperature, toCelsius) : temperature;
    const fahrenheit = scale === 'c' ? tryConvert(temperature, toFahrenheit) : temperature;

    return (
        <div>
            <h2>Advanced Example: Synced Inputs</h2>
            <TemperatureInput
                scale="Celsius"
                temperature={celsius}
                onTemperatureChange={handleCelsiusChange}
            />
            <TemperatureInput
                scale="Fahrenheit"
                temperature={fahrenheit}
                onTemperatureChange={handleFahrenheitChange}
            />
            <BoilingVerdict celsius={parseFloat(celsius)} />
        </div>
    );
}


function App() {
    return (
        <div>
            <Calculator />
            <hr />
            <AdvancedCalculator />
        </div>
    );
}

export default App;
