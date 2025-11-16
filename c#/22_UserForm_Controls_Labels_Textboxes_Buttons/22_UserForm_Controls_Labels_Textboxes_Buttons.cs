// This script demonstrates adding basic controls to a Windows Forms application.

using System.Windows.Forms;
using System.Drawing;

public class MyForm : Form
{
    public MyForm()
    {
        Text = "Basic Controls";
        Width = 300;
        Height = 200;

        Label myLabel = new Label();
        myLabel.Text = "Enter Name:";
        myLabel.Location = new System.Drawing.Point(10, 10);
        Controls.Add(myLabel);

        TextBox myTextBox = new TextBox();
        myTextBox.Location = new System.Drawing.Point(100, 10);
        Controls.Add(myTextBox);

        Button myButton = new Button();
        myButton.Text = "Click Me";
        myButton.Location = new System.Drawing.Point(10, 50);
        myButton.Click += (sender, e) => MessageBox.Show($"Hello, {myTextBox.Text}!");
        Controls.Add(myButton);
    }

    public static void Main()
    {
        Application.Run(new MyForm());
    }
}