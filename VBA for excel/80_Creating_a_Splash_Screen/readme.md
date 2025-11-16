# 80: Creating a Splash Screen

A **Splash Screen** is an introductory window that appears when your application starts. It's often used to display a logo, application name, version number, and a status message like "Loading..." while the application performs startup tasks in the background.

Creating a splash screen in Excel VBA is a great way to make your application look more professional.

## The Technique

1.  Create a borderless UserForm to act as the splash screen.
2.  Show the UserForm as **Modeless**. This is crucial because it allows your startup code to run while the form is visible.
3.  In the `Workbook_Open` event, show the splash screen.
4.  Run your startup procedures (e.g., connecting to databases, loading settings).
5.  Close the splash screen once all startup tasks are complete.

## Example: A Simple Splash Screen

### Step 1: Design the Splash Screen UserForm

1.  Create a new UserForm. Name it `frmSplash`.
2.  In the Properties window for the form:
    -   Set `ShowModal` to **`False`**. This is the most important step.
    -   Set `Caption` to be blank.
    -   Set `BorderStlye` to `0 - fmBorderStyleNone`.
    -   Set `StartUpPosition` to `1 - CenterOwner`.
3.  Add controls to the form to design your splash screen:
    -   An `Image` control for your logo.
    -   A `Label` for the application title (e.g., `lblTitle`).
    -   A `Label` for the version number (e.g., `lblVersion`).
    -   A `Label` for status messages (e.g., `lblStatus`). Make this one a different color or style.

### Step 2: Write the Code

**In the `ThisWorkbook` code module:**

This code will show the form, simulate some loading tasks, and then close it.

```vba
' In the ThisWorkbook code module

Private Sub Workbook_Open()
    ' --- 1. Show the Splash Screen ---
    frmSplash.Show
    
    ' The code continues to run immediately because the form is modeless.
    
    ' --- 2. Run Startup Tasks ---
    ' We use DoEvents to make sure the form and its labels are fully drawn
    ' before we start our tasks.
    DoEvents
    
    ' Task 1: Load settings
    frmSplash.lblStatus.Caption = "Loading settings..."
    SimulateTask 2 ' Call a sub that simulates a 2-second task
    
    ' Task 2: Connect to database
    frmSplash.lblStatus.Caption = "Connecting to database..."
    SimulateTask 2
    
    ' Task 3: Initialize reports
    frmSplash.lblStatus.Caption = "Initializing reports..."
    SimulateTask 1
    
    ' --- 3. Close the Splash Screen ---
    Unload frmSplash
    
    ' --- 4. Show the Main Application Window (Optional) ---
    MsgBox "Application has finished loading!"
    ' Or you might show your main UserForm here:
    ' frmMain.Show
End Sub

' A helper sub to simulate a task that takes time
Private Sub SimulateTask(ByVal seconds As Integer)
    Dim startTime As Double
    startTime = Timer
    Do While Timer < startTime + seconds
        DoEvents ' DoEvents is important in a loop to keep Excel responsive
    Loop
End Sub
```

**In the `frmSplash` UserForm code module:**

It's good practice to add some initial values in the `Initialize` event.

```vba
' In the frmSplash code module

Private Sub UserForm_Initialize()
    Me.lblTitle.Caption = "My Awesome Application"
    Me.lblVersion.Caption = "Version 2.1"
    Me.lblStatus.Caption = "Initializing..."
End Sub
```

### How It Works

When you open the workbook, the `Workbook_Open` event fires. It immediately shows the `frmSplash` form. Because the form is modeless, the VBA code doesn't stop. It continues on, updating the status label on the splash screen as it completes each task. `DoEvents` is used to pass control back to Windows briefly, allowing it to process events like redrawing the UserForm's labels. Once all tasks are done, `Unload frmSplash` closes the splash screen, and the main application is ready to be used.
