# 30 Deploying a React App

Deploying a React application involves taking your development code and making it accessible to users on the internet. This typically involves building your application for production and then hosting it on a web server or a specialized hosting platform.

## 1. Building for Production

Before deploying, you need to create a production build of your React application. This process optimizes your code for performance by:

*   Minifying JavaScript, CSS, and HTML.
*   Bundling all your assets into a few files.
*   Optimizing images.
*   Removing development-only code.

If you used Create React App, you can create a production build by running:

```bash
npm run build
# or
yarn build
```

This command creates a `build` folder in your project directory, containing all the static assets (HTML, CSS, JavaScript, images) that are ready to be deployed.

## 2. Choosing a Hosting Platform

There are many options for hosting React applications, ranging from simple static file servers to more advanced platforms with serverless functions and global CDNs.

### a. Static Site Hosting (Most Common for SPAs)

React applications are typically Single-Page Applications (SPAs), which means they are essentially a collection of static files (HTML, CSS, JavaScript). These can be hosted on any static file server.

*   **Netlify:** Popular for its ease of use, continuous deployment from Git, and generous free tier.
*   **Vercel:** Similar to Netlify, optimized for Next.js but supports any static site.
*   **GitHub Pages:** Free hosting directly from a GitHub repository. Good for personal projects or open-source documentation.
*   **Firebase Hosting:** Google's hosting service, offers fast and secure hosting for web apps.
*   **AWS S3 + CloudFront:** Highly scalable and performant, but requires more manual configuration.

### b. Node.js Servers (for Server-Side Rendering or APIs)

If your React application uses server-side rendering (SSR) with frameworks like Next.js or has a Node.js backend API, you'll need a server that can run Node.js.

*   **Heroku:** Platform as a Service (PaaS) that supports Node.js.
*   **AWS EC2 / Google Cloud Compute Engine:** Virtual machines where you have full control over the server environment.
*   **DigitalOcean / Linode:** Cloud providers offering virtual private servers (VPS).

## 3. Deployment Process (Example with Netlify)

Netlify is a popular choice for deploying React SPAs due to its simplicity and integration with Git.

1.  **Push your code to Git:** Ensure your React project is pushed to a Git repository (GitHub, GitLab, Bitbucket).
2.  **Connect Netlify to your Git repository:**
    *   Log in to Netlify.
    *   Click "Add new site" -> "Import an existing project".
    *   Connect to your Git provider and select your repository.
3.  **Configure build settings:**
    *   **Build command:** `npm run build` (or `yarn build`)
    *   **Publish directory:** `build/` (this is where Create React App puts the production files)
4.  **Deploy:** Netlify will automatically build and deploy your site. Subsequent pushes to your Git repository will trigger new deployments.

## 4. Environment Variables

For production deployments, you often need different environment variables (e.g., API keys, database URLs) than in development.

*   **Create React App:** Uses `.env` files. For production, you might have a `.env.production` file. Variables must be prefixed with `REACT_APP_`.
*   **Hosting Platforms:** Most hosting platforms provide a way to set environment variables directly in their dashboard.

## 5. Custom Domains and HTTPS

Most hosting platforms allow you to easily configure a custom domain for your deployed application and automatically provide HTTPS certificates (e.g., via Let's Encrypt).

## 6. Continuous Integration/Continuous Deployment (CI/CD)

For larger projects, setting up a CI/CD pipeline automates the testing, building, and deployment process, ensuring that changes are delivered quickly and reliably. Tools like GitHub Actions, GitLab CI/CD, Jenkins, or CircleCI can be used for this.
