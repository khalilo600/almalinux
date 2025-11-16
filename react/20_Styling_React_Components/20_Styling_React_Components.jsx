// ----------------------------------------------------------------
// 20_Styling_React_Components.jsx
// ----------------------------------------------------------------

import React from 'react';
// Import external CSS stylesheet
import './20_Styling_React_Components.css';
// Import CSS Module (note the .module.css extension)
import styles from './20_Styling_React_Components.module.css';
// Import styled-components (requires installation: npm install styled-components)
import styled from 'styled-components';

/*
 * This file demonstrates various ways to style React components.
 * To fully appreciate some of these examples (like CSS Modules or Styled Components),
 * you would typically need a React development environment (e.g., Create React App).
 */


// --- 1. Inline Styles ---
// Styles are applied directly to elements using a JavaScript object.
function InlineStyledComponent() {
    const myStyle = {
        color: "white",
        backgroundColor: "DodgerBlue",
        padding: "10px",
        fontFamily: "Arial",
        borderRadius: "5px"
    };
    return (
        <div style={myStyle}>
            <h3>Inline Styled Component</h3>
            <p>This component uses inline styles.</p>
        </div>
    );
}


// --- 2. External CSS Stylesheet ---
// Traditional CSS file imported into the component.
function ExternalCssComponent() {
    return (
        <div className="external-css-component">
            <h3>External CSS Stylesheet</h3>
            <p>This component uses an external CSS file.</p>
        </div>
    );
}


// --- 3. CSS Modules ---
// CSS Modules scope class names locally to prevent conflicts.
function CssModuleComponent() {
    return (
        <div className={styles.cssModuleComponent}>
            <h3>CSS Module Component</h3>
            <p>This component uses CSS Modules.</p>
        </div>
    );
}


// --- 4. Styled Components (CSS-in-JS) ---
// Write actual CSS in your JavaScript files using a library like styled-components.
const StyledButton = styled.button`
  background: palevioletred;
  color: white;
  font-size: 1em;
  margin: 1em;
  padding: 0.25em 1em;
  border: 2px solid palevioletred;
  border-radius: 3px;
  cursor: pointer;

  &:hover {
    background: #ff69b4;
  }
`;

const StyledDiv = styled.div`
  background-color: #f0f0f0;
  padding: 20px;
  border-radius: 8px;
  margin-top: 20px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

function StyledComponentsExample() {
    return (
        <StyledDiv>
            <h3>Styled Components</h3>
            <p>This component uses the styled-components library.</p>
            <StyledButton>Click Me</StyledButton>
        </StyledDiv>
    );
}


// --- 5. Utility-First CSS (e.g., Tailwind CSS) ---
// Conceptual example, as Tailwind requires configuration.
function TailwindCssExample() {
    return (
        <div className="p-4 bg-blue-100 rounded-lg shadow-md mt-4">
            <h3 className="text-xl font-bold text-blue-800">Utility-First CSS (Tailwind CSS)</h3>
            <p className="text-gray-700">This is a conceptual example using Tailwind CSS classes.</p>
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-2">
                Tailwind Button
            </button>
        </div>
    );
}


function App() {
    return (
        <div>
            <h1>Styling React Components</h1>
            <InlineStyledComponent />
            <hr />
            <ExternalCssComponent />
            <hr />
            <CssModuleComponent />
            <hr />
            <StyledComponentsExample />
            <hr />
            <TailwindCssExample />
        </div>
    );
}

export default App;
