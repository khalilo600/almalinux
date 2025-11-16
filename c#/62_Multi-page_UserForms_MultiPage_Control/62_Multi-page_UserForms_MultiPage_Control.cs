// This script demonstrates using a TabControl for multi-page interfaces in Windows Forms.

using System.Windows.Forms;

public class MyForm : Form
{
    public MyForm()
    {
        Text = "Tab Control Example";
        Width = 400;
        Height = 300;

        TabControl tabControl = new TabControl();
        tabControl.Dock = DockStyle.Fill;
        Controls.Add(tabControl);

        TabPage tabPage1 = new TabPage("Page One");
        tabPage1.Controls.Add(new Label { Text = "Content for Page One", Dock = DockStyle.Fill });
        tabControl.TabPages.Add(tabPage1);

        TabPage tabPage2 = new TabPage("Page Two");
        tabPage2.Controls.Add(new Label { Text = "Content for Page Two", Dock = DockStyle.Fill });
        tabControl.TabPages.Add(tabPage2);
    }

    public static void Main()
    {
        Application.Run(new MyForm());
    }
}