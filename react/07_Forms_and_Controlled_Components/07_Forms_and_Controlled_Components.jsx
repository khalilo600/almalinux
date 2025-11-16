// ----------------------------------------------------------------
// 07_Forms_and_Controlled_Components.jsx
// ----------------------------------------------------------------

import React, { useState } from 'react';

/*
 * This file demonstrates how to handle forms in React using controlled components.
 * A controlled component is one where React state is the "single source of truth"
 * for the form input's value.
 */


// --- 1. A Simple Controlled Input ---

function NameForm() {
    // Create a state variable to hold the input's value.
    const [name, setName] = useState('');

    // The `onChange` handler updates the state whenever the user types.
    const handleChange = (event) => {
        // `event.target.value` contains the current value of the input.
        setName(event.target.value);
    };

    const handleSubmit = (event) => {
        // `preventDefault` stops the default browser action of submitting the form and reloading the page.
        event.preventDefault();
        alert(`A name was submitted: ${name}`);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h3>Simple Controlled Input</h3>
            <label>
                Name:
                {/* The input's value is tied directly to the `name` state variable. */}
                <input type="text" value={name} onChange={handleChange} />
            </label>
            <input type="submit" value="Submit" />
            <p>Current value in state: {name}</p>
        </form>
    );
}


// --- 2. Handling Multiple Inputs ---
// You can handle multiple inputs with a single handler function by using the `name` attribute.

function Reservation() {
    const [formData, setFormData] = useState({
        isGoing: true,
        numberOfGuests: 2
    });

    const handleInputChange = (event) => {
        const target = event.target;
        const value = target.type === 'checkbox' ? target.checked : target.value;
        const name = target.name;

        // Use the `name` of the input to determine which piece of state to update.
        setFormData(prevFormData => ({
            ...prevFormData,
            [name]: value
        }));
    };

    return (
        <form>
            <h3>Handling Multiple Inputs</h3>
            <label>
                Is going:
                <input
                    name="isGoing"
                    type="checkbox"
                    checked={formData.isGoing}
                    onChange={handleInputChange} />
            </label>
            <br />
            <label>
                Number of guests:
                <input
                    name="numberOfGuests"
                    type="number"
                    value={formData.numberOfGuests}
                    onChange={handleInputChange} />
            </label>
            <p>Current state: {JSON.stringify(formData)}</p>
        </form>
    );
}


function App() {
    return (
        <div>
            <h1>Forms and Controlled Components</h1>
            <NameForm />
            <hr />
            <Reservation />
        </div>
    );
}

export default App;
