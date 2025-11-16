// ----------------------------------------------------------------
// 02_React_Components_and_Props.jsx
// ----------------------------------------------------------------

import React from 'react';

/*
 * This file demonstrates how to create React components and pass data to them using props.
 * To run this code, you would typically use it within a Create React App environment.
 */


// --- 1. Function Components ---
// This is the simplest way to define a component. It's a JavaScript function
// that accepts a single "props" (properties) object and returns a React element.

function Welcome(props) {
    // `props` is an object containing all the attributes passed to the component.
    // e.g., if you write <Welcome name="Sara" />, props will be { name: "Sara" }
    return <h1>Hello, {props.name}</h1>;
}


// --- 2. Class Components ---
// You can also use an ES6 class to define a component.
// This was the traditional way to create components that needed state or lifecycle methods.
// With Hooks, function components are now often preferred.

class Greeting extends React.Component {
    render() {
        // In class components, props are available via `this.props`.
        return <p>This is a greeting from a class component, {this.props.to}.</p>;
    }
}


// --- 3. Composing and Reusing Components ---
// Components can be nested and reused. This is one of the core strengths of React.

function App() {
    return (
        <div>
            <h1>Components and Props</h1>
            <p>Components let you split the UI into independent, reusable pieces.</p>

            {/* This `Welcome` component is reused multiple times with different props. */}
            <Welcome name="Alice" />
            <Welcome name="Bob" />
            <Welcome name="Charlie" />

            <Greeting to="everyone" />

            <hr />

            <Comment
                author={{ name: 'Sam', avatarUrl: 'https://placekitten.com/g/64/64' }}
                text="This is a great example of component composition!"
                date={new Date()}
            />
        </div>
    );
}


// --- 4. Extracting Components ---
// It's a good practice to break down complex components into smaller, simpler ones.

// Original complex component (before extraction)
/*
function Comment(props) {
  return (
    <div className="Comment">
      <div className="UserInfo">
        <img className="Avatar" src={props.author.avatarUrl} alt={props.author.name} />
        <div className="UserInfo-name">{props.author.name}</div>
      </div>
      <div className="Comment-text">{props.text}</div>
      <div className="Comment-date">{props.date.toLocaleDateString()}</div>
    </div>
  );
}
*/

// After extracting `Avatar` and `UserInfo` components:

function Avatar(props) {
    return (
        <img className="Avatar"
            src={props.user.avatarUrl}
            alt={props.user.name}
            style={{ borderRadius: '50%', width: '50px', height: '50px', marginRight: '10px' }}
        />
    );
}

function UserInfo(props) {
    return (
        <div className="UserInfo" style={{ display: 'flex', alignItems: 'center' }}>
            <Avatar user={props.user} />
            <div className="UserInfo-name">{props.user.name}</div>
        </div>
    );
}

// The `Comment` component is now simpler and easier to understand.
function Comment(props) {
    return (
        <div className="Comment" style={{ border: '1px solid #eee', padding: '10px', margin: '10px 0' }}>
            <UserInfo user={props.author} />
            <p style={{ marginTop: '10px' }}>{props.text}</p>
            <small>{props.date.toLocaleDateString()}</small>
        </div>
    );
}


export default App;
