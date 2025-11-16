// This script demonstrates drag and drop functionality in Windows Forms.

using System.Windows.Forms;
using System.Drawing;

public class MyForm : Form
{
    private TextBox sourceTextBox;
    private TextBox targetTextBox;

    public MyForm()
    {
        Text = "Drag and Drop Example";
        Width = 400;
        Height = 200;

        sourceTextBox = new TextBox();
        sourceTextBox.Text = "Drag me!";
        sourceTextBox.Location = new Point(10, 10);
        sourceTextBox.AllowDrop = true; // Not strictly needed for source, but good practice
        sourceTextBox.MouseDown += SourceTextBox_MouseDown;
        Controls.Add(sourceTextBox);

        targetTextBox = new TextBox();
        targetTextBox.Text = "Drop here!";
        targetTextBox.Location = new Point(150, 10);
        targetTextBox.AllowDrop = true;
        targetTextBox.DragEnter += TargetTextBox_DragEnter;
        targetTextBox.DragDrop += TargetTextBox_DragDrop;
        Controls.Add(targetTextBox);
    }

    private void SourceTextBox_MouseDown(object sender, MouseEventArgs e)
    {
        sourceTextBox.DoDragDrop(sourceTextBox.Text, DragDropEffects.Copy);
    }

    private void TargetTextBox_DragEnter(object sender, DragEventArgs e)
    {
        if (e.Data.GetDataPresent(DataFormats.Text))
        {
            e.Effect = DragDropEffects.Copy;
        }
        else
        {
            e.Effect = DragDropEffects.None;
        }
    }

    private void TargetTextBox_DragDrop(object sender, DragEventArgs e)
    {
        targetTextBox.Text = e.Data.GetData(DataFormats.Text).ToString();
    }

    public static void Main()
    {
        Application.Run(new MyForm());
    }
}