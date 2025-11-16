# 40: Deploying an Access Application

Deploying an Access application means preparing it and distributing it to your end-users in a professional, secure, and reliable way.

Simply sending them your `.accdb` development file is not a good practice. Here are the standard steps for proper deployment.

## 1. Split the Database

This is the most critical step (see Topic 24). You must have a **Back-End (BE)** file containing only the tables, and a **Front-End (FE)** file containing the forms, reports, queries, and code.

-   The BE is placed on a shared network drive that all users can access.
-   Each user gets their own individual copy of the FE file on their local machine (e.g., on their C: drive or in their Documents folder).

## 2. Create an ACCDE File

An `.accde` file is a special, compiled, "execute-only" version of your front-end database.

-   To create one, go to `File > Save As > Make ACCDE`.

**Advantages of an ACCDE:**
-   **Compiled Code:** All your VBA code is compiled into a binary format and the original source code is removed. This makes it run slightly faster.
-   **Locked Design:** Users **cannot** open any forms, reports, or modules in Design View. This prevents them from seeing or changing your application's design and code.
-   **Security:** It provides a strong layer of protection for your intellectual property (your VBA code and design work).

**The Process:** You develop in your `.accdb` file. When you are ready to release a new version, you create an `.accde` from it and distribute this compiled file to your users.

## 3. Set Professional Startup Options

Before creating the `.accde`, you should set the startup options to give your application a professional feel.

Go to `File > Options > Current Database`:

-   **Application Title:** Set a title for your application window.
-   **Application Icon:** Assign a custom icon (`.ico` file).
-   **Display Form:** Set your main navigation form to open automatically on startup.
-   **Display Status Bar:** Uncheck this to hide the status bar.
-   **Use Access Special Keys:** Uncheck this to disable keys like `F11` (to show the Navigation Pane) and `Ctrl+Break` (to interrupt VBA code).
-   **Navigation:** Uncheck `Display Navigation Pane` to hide it from users.
-   **Ribbon and Toolbar Options:** Set your custom ribbon name here.

## 4. Create an Installer Package (Optional but Recommended)

For a truly professional deployment, you can create an installer package. An installer automates the process of:
1.  Copying the front-end `.accde` file to the user's computer.
2.  Creating a desktop shortcut to launch the application.
3.  Ensuring the user has the correct version of the Access Runtime installed.
4.  Setting up trusted locations so the user doesn't get security warnings.

There are many third-party tools available for creating installer packages for Windows applications.

## 5. The Access Runtime

What if your users don't have Microsoft Access installed on their computers?

Microsoft provides the **Access Runtime**, which is a free, distributable version of Access that allows users to *run* an Access application but not to *design* one. 

Your `.accde` file will run perfectly on a machine that only has the Access Runtime. Your installer package should ideally check for and install the runtime if it's not already present.

By following these steps, you can deploy your Access application in a way that is secure, reliable, and provides a seamless experience for your end-users.
