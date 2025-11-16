// This script demonstrates advanced Windows Forms techniques like event handling and dynamic control creation.

using System.Windows.Forms;
using System.Drawing;

public class MyForm : Form
{
    public MyForm()
    {
        Text = "Advanced Form";
        Width = 400;
        Height = 300;

        Button addButton = new Button();
        addButton.Text = "Add Button";
        addButton.Location = new Point(10, 10);
        addButton.Click += AddButton_Click;
        Controls.Add(addButton);
    }

    private void AddButton_Click(object sender, System.EventArgs e)
    {
        Button newButton = new Button();
        newButton.Text = $"Dynamic Button {Controls.Count - 1}";
        newButton.Location = new Point(10, Controls.Count * 30);
        newButton.Click += (s, ev) => MessageBox.Show($"You clicked {newButton.Text}");
        Controls.Add(newButton);
    }

    public static void Main()
    {
        Application.Run(new MyForm());
    }
}