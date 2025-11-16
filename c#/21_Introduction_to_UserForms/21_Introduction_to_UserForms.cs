// This script demonstrates a basic Windows Forms application.
// This code is intended to be run in a Windows Forms project.

using System.Windows.Forms;

public class MyForm : Form
{
    public MyForm()
    {
        Text = "My First Form";
        Width = 300;
        Height = 200;
    }

    public static void Main()
    {
        Application.Run(new MyForm());
    }
}