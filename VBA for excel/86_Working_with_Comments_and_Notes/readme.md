# 86: Working with Comments and Notes

In modern Excel, there is a distinction between **Comments** and **Notes**:

-   **Comments (Threaded Comments):** These are part of a modern, conversational commenting system. You can reply to comments, resolve threads, etc. They are associated with the `CommentThreaded` object.
-   **Notes (Legacy Comments):** This is the classic yellow sticky note that appears when you hover over a cell. They are associated with the `Comment` object.

VBA can interact with both types.

## Working with Notes (Legacy `Comment` Object)

This is the more common task in traditional VBA automation.

### Adding a Note

If a cell does not have a note, you add one with the `.AddComment` method. If it already has one, you will get an error, so you should delete the old one first or check for its existence.

```vba
Sub AddNoteToCell()
    Dim targetCell As Range
    Set targetCell = ThisWorkbook.Sheets(1).Range("A1")
    
    ' Delete the old note if it exists
    If Not targetCell.Comment Is Nothing Then
        targetCell.Comment.Delete
    End If
    
    ' Add a new note
    targetCell.AddComment Text:="This is a note added on " & Now()
    
    ' Optional: Make the note always visible
    targetCell.Comment.Visible = True
End Sub
```

### Reading and Deleting Notes

```vba
Sub ReadAndDeleteNote()
    Dim targetCell As Range
    Set targetCell = ThisWorkbook.Sheets(1).Range("A1")
    
    ' Check if a note exists
    If targetCell.Comment Is Nothing Then
        MsgBox "The cell has no note."
    Else
        ' Read the note's text
        MsgBox "The note says: " & vbCrLf & targetCell.Comment.Text
        
        ' Delete the note
        targetCell.Comment.Delete
        MsgBox "The note has been deleted."
    End If
End Sub
```

## Working with Threaded Comments (`CommentThreaded` Object)

Working with threaded comments is similar, but you use the `.AddCommentThreaded` method.

### Adding a Threaded Comment

```vba
Sub AddThreadedComment()
    Dim targetCell As Range
    Set targetCell = ThisWorkbook.Sheets(1).Range("B1")
    
    Dim newComment As CommentThreaded
    
    ' Add a new threaded comment
    Set newComment = targetCell.AddCommentThreaded("This is the first comment in the thread.")
    
    ' Add a reply to the thread
    newComment.AddReply "This is a reply to the first comment."
End Sub
```

### Looping Through All Comments and Notes on a Sheet

You can loop through the `Comments` and `CommentThreads` collections of a worksheet.

```vba
Sub ListAllCommentsAndNotes()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets(1)
    
    Dim cmt As Comment
    Dim cmtThread As CommentThreaded
    
    Debug.Print "--- Notes (Legacy Comments) ---"
    For Each cmt In ws.Comments
        Debug.Print cmt.Parent.Address & ": " & cmt.Text
    Next cmt
    
    Debug.Print vbCrLf & "--- Threaded Comments ---"
    For Each cmtThread In ws.CommentsThreaded
        Debug.Print cmtThread.Parent.Address & ": " & cmtThread.Text
        ' You can also loop through cmtThread.Replies
    Next cmtThread
End Sub
```
