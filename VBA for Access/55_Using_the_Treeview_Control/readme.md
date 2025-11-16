# 55: Using the TreeView Control

The `TreeView` control allows you to display hierarchical data in a familiar, collapsible tree structure, like the folders in Windows Explorer.

It is an **ActiveX control**, which means it is not part of the standard Access control set. You must add it to your form manually.

**Note:** The TreeView control relies on a system library (`MSCOMCTL.OCX`). If you distribute your application, you must ensure your users have this file registered on their system, which can sometimes be a deployment challenge.

## Adding a TreeView Control

1.  Open a form in Design View.
2.  Go to the `Design` tab and click `ActiveX Controls`.
3.  Find and select **`Microsoft TreeView Control, version 6.0`** and click OK.
4.  Draw the control on your form. Give it a name, e.g., `tvwData`.

## The `Nodes` Collection

The TreeView is managed through its `Nodes` collection. Each item in the tree is a `Node` object.

-   **`Nodes.Add([Relative], [Relationship], [Key], [Text], [Image], [SelectedImage])`**: This is the main method for adding a new node.
-   **`Node` Object Properties:**
    -   `.Text`: The text displayed for the node.
    -   `.Key`: A unique string key to identify the node.
    -   `.Expanded`: A boolean property to set whether the node is expanded or collapsed.
    -   `.Children`: The number of child nodes.

## Example: Building a Simple Tree

This code will populate a TreeView control when a form loads.

```vba
' In a form's code module

Private Sub Form_Load()
    Dim tvw As TreeView ' Requires reference to "Microsoft Windows Common Controls 6.0"
    Set tvw = Me.tvwData.Object
    
    Dim nodRoot As Node
    Dim nodChild As Node
    
    ' Clear any existing nodes
    tvw.Nodes.Clear
    
    ' --- Add a Root Node ---
    ' Add(Relative, Relationship, Key, Text)
    ' tvwFirst adds it at the top level
    Set nodRoot = tvw.Nodes.Add(, tvwFirst, "root_A", "Continents")
    nodRoot.Expanded = True
    
    ' --- Add Child Nodes ---
    ' To add a child, specify the parent node as the Relative
    ' and tvwChild as the Relationship.
    Set nodChild = tvw.Nodes.Add(nodRoot.Key, tvwChild, "child_A1", "Africa")
    
    Set nodChild = tvw.Nodes.Add(nodRoot.Key, tvwChild, "child_A2", "Europe")
    ' We can add children to children
    tvw.Nodes.Add nodChild.Key, tvwChild, "child_A2_1", "Germany"
    tvw.Nodes.Add nodChild.Key, tvwChild, "child_A2_2", "France"
    
    ' --- Add another Root Node ---
    Set nodRoot = tvw.Nodes.Add(, tvwFirst, "root_B", "Planets")
    tvw.Nodes.Add nodRoot.Key, tvwChild, "child_B1", "Mars"
    tvw.Nodes.Add nodRoot.Key, tvwChild, "child_B2", "Jupiter"
    
    Set tvw = Nothing
End Sub
```

## Responding to Clicks

You can write code in the `NodeClick` event to respond when a user clicks on a node.

```vba
' In the form's code module

Private Sub tvwData_NodeClick(ByVal Node As MSComctlLib.Node)
    ' The "Node" argument is the node that was just clicked.
    
    MsgBox "You clicked on node:" & vbCrLf & _
           "Key: " & Node.Key & vbCrLf & _
           "Text: " & Node.Text
           
    ' You could use this to filter a subform, for example
    ' Dim strFilter as String
    ' strFilter = "[CategoryID] = " & Node.Key
    ' Me.subProducts.Form.Filter = strFilter
    ' Me.subProducts.Form.FilterOn = True
End Sub
```

TreeViews are excellent for displaying self-referencing data (like an employee/manager hierarchy) or for creating a navigation structure for your application.
