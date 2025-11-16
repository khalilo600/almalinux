// ----------------------------------------------------------------
// 30_Deploying_a_React_App.jsx
// ----------------------------------------------------------------

import React from 'react';

/*
 * This file provides a conceptual overview of deploying a React application.
 * Deployment is primarily a build and hosting process, so there isn't
 * runnable React code directly related to "deployment" itself within a component.
 *
 * Instead, this component will explain the steps and tools involved.
 */

function DeploymentGuide() {
    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h1>30 Deploying a React App</h1>
            <p>
                Deploying a React application involves taking your development code and making it accessible to users on the internet.
                This typically includes building your application for production and then hosting it.
            </p>

            <h2>1. Building for Production</h2>
            <p>
                Before deployment, you need to create an optimized production build of your React app.
                This process minifies code, bundles assets, and removes development-only features.
            </p>
            <p>If you used Create React App, run:</p>
            <pre><code>npm run build</code></pre>
            <p>
                This command creates a <code>build/</code> folder containing all the static assets ready for deployment.
            </p>

            <h2>2. Choosing a Hosting Platform</h2>
            <p>Several platforms are suitable for hosting React applications:</p>
            <ul>
                <li><strong>Static Site Hosting (for SPAs):</strong>
                    <ul>
                        <li><a href="https://www.netlify.com/" target="_blank" rel="noopener noreferrer">Netlify</a>: Easy to use, continuous deployment from Git.</li>
                        <li><a href="https://vercel.com/" target="_blank" rel="noopener noreferrer">Vercel</a>: Optimized for Next.js, but supports any static site.</li>
                        <li><a href="https://pages.github.com/" target="_blank" rel="noopener noreferrer">GitHub Pages</a>: Free hosting directly from a GitHub repository.</li>
                        <li><a href="https://firebase.google.com/docs/hosting" target="_blank" rel="noopener noreferrer">Firebase Hosting</a>: Fast and secure hosting from Google.</li>
                    </ul>
                </li>
                <li><strong>Node.js Servers (for SSR or APIs):</strong>
                    <ul>
                        <li><a href="https://www.heroku.com/" target="_blank" rel="noopener noreferrer">Heroku</a>: Platform as a Service (PaaS).</li>
                        <li>AWS EC2 / Google Cloud Compute Engine / DigitalOcean: Virtual machines for more control.</li>
                    </ul>
                </li>
            </ul>

            <h2>3. Deployment Process (Example with Netlify)</h2>
            <p>Netlify simplifies deployment for static sites:</p>
            <ol>
                <li><strong>Push your code to Git:</strong> Ensure your project is on GitHub, GitLab, or Bitbucket.</li>
                <li><strong>Connect Netlify to your Git repository:</strong>
                    <ul>
                        <li>Log in to Netlify.</li>
                        <li>Click "Add new site" &gt; "Import an existing project".</li>
                        <li>Select your repository.</li>
                    </ul>
                </li>
                <li><strong>Configure build settings:</strong>
                    <ul>
                        <li>Build command: <code>npm run build</code></li>
                        <li>Publish directory: <code>build/</code></li>
                    </ul>
                </li>
                <li><strong>Deploy:</strong> Netlify automatically builds and deploys. Subsequent pushes to Git trigger new deployments.</li>
            </ol>

            <h2>4. Environment Variables</h2>
            <p>
                Manage different environment variables for production (e.g., API keys).
                Create React App uses <code>.env.production</code> files (variables must be prefixed with <code>REACT_APP_</code>).
                Hosting platforms usually provide dashboards to set these.
            </p>

            <h2>5. Custom Domains and HTTPS</h2>
            <p>
                Most hosting platforms offer easy setup for custom domains and automatically provide HTTPS certificates.
            </p>

            <h2>6. Continuous Integration/Continuous Deployment (CI/CD)</h2>
            <p>
                For larger projects, automate testing, building, and deployment with CI/CD pipelines using tools like
                GitHub Actions, GitLab CI/CD, Jenkins, or CircleCI.
            </p>

            <p style={{ marginTop: '30px', fontStyle: 'italic' }}>
                This component serves as an informational guide. The actual deployment steps are performed outside of the React application code.
            </p>
        </div>
    );
}

function App() {
    return (
        <div>
            <DeploymentGuide />
        </div>
    );
}

export default App;
