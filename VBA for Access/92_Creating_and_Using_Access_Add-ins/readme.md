# 92: Creating and Using Access Add-ins

An **Access Add-in** (`.accda` file) is a special type of Access database file that is designed to provide supplemental tools and functionality to the Access development environment itself. 

Add-ins are primarily tools **for developers**, not for end-users. They can add new buttons to the ribbon that help automate common development tasks, analyze database objects, or generate documentation.

## Key Characteristics of an Add-in

-   **File Extension:** They are saved as `.accda` files.
-   **Installation:** They are installed via `File > Options > Add-ins`.
-   **Global Availability:** Once installed, an add-in is loaded by Access and can be used in any database that is open.
-   **Purpose:** To provide reusable developer tools.

## Creating a Simple Add-in

Let's create an add-in that provides a button to list all the hidden objects in the current database.

### 1. Create the Add-in Database

1.  Start a new, blank Access database. Save it as `MyDevTools.accdb`.
2.  Create a standard module (e.g., `modAddinLogic`).
3.  Write the public function that will do the work. This function needs to operate on the `Application.ActiveProject` or `Application.CodeProject`, not `CurrentProject`, so that it affects the database the developer is actively working on, not the add-in database itself.

    ```vba
    ' In modAddinLogic
    Public Function ListHiddenObjects()
        Dim obj As AccessObject
        Dim i As Integer
        
        Debug.Print "--- Hidden Objects in " & Application.CodeProject.Name & " ---"
        i = 0
        
        For Each obj In Application.CodeProject.AllForms
            If Not obj.IsVisible Then: Debug.Print "Form: " & obj.Name: i = i + 1
        Next obj
        For Each obj In Application.CodeProject.AllReports
            If Not obj.IsVisible Then: Debug.Print "Report: " & obj.Name: i = i + 1
        Next obj
        ' ...and so on for queries, modules, etc.
        
        MsgBox i & " hidden object(s) found. See Immediate Window for details."
    End Function
    ```

### 2. Create the User Interface (Ribbon XML)

1.  Create the `USysRibbons` table in your `MyDevTools.accdb` file.
2.  Add the XML to create a custom tab that will appear on the `Database Tools` ribbon.

    ```xml
    <customUI xmlns="http://schemas.microsoft.com/office/2009/07/customui">
      <ribbon>
        <tabs>
          <tab idMso="TabDatabaseTools">
            <group id="grpMyDevTools" label="My Dev Tools">
              <button id="btnListHidden" 
                      label="List Hidden Objects" 
                      size="large" 
                      onAction="=ListHiddenObjects()" 
                      imageMso="SearchFolder" />
            </group>
          </tab>
        </tabs>
      </ribbon>
    </customUI>
    ```
    -   **`idMso="TabDatabaseTools"`**: This special tag tells Access to add our group to the existing "Database Tools" tab instead of creating a new top-level tab.
    -   **`onAction="=ListHiddenObjects()"`**: This calls our public function. Note that because add-ins run in a different context, the simple `onAction="MySub"` syntax may not always work reliably. Calling a function with `onAction="=MyFunction()"` is more robust.

### 3. Save as an Add-in (`.accda`)

1.  In your `MyDevTools.accdb`, go to `File > Save As`.
2.  Change the `Save as type` to **`Access Add-in (*.accda)`**.
3.  Save the file. Access will typically default to the correct Add-ins folder.

### 4. Install the Add-in

1.  Go to `File > Options > Add-ins`.
2.  In the `Manage` dropdown, select `Access Add-ins` and click `Go`.
3.  Click `Add New...`, browse to your `.accda` file, and add it. It should now appear in the list with a checkmark.
4.  Restart Access.

Now, when you open *any* database, you can go to the `Database Tools` tab, and you will see your "My Dev Tools" group with the "List Hidden Objects" button.
