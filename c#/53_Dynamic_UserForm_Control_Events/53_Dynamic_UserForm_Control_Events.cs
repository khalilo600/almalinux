// This script demonstrates dynamic event handling for controls in Windows Forms.

using System.Windows.Forms;
using System.Drawing;

public class MyForm : Form
{
    public MyForm()
    {
        Text = "Dynamic Events";
        Width = 300;
        Height = 200;

        for (int i = 0; i < 3; i++)
        {
            Button newButton = new Button();
            newButton.Text = $"Button {i + 1}";
            newButton.Location = new Point(10, 10 + (i * 30));
            newButton.Click += (sender, e) => MessageBox.Show($"You clicked {((Button)sender).Text}");
            Controls.Add(newButton);
        }
    }

    public static void Main()
    {
        Application.Run(new MyForm());
    }
}