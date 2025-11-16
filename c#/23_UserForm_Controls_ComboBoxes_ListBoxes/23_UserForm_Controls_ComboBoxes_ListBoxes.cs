// This script demonstrates adding ComboBox and ListBox controls to a Windows Forms application.

using System.Windows.Forms;

public class MyForm : Form
{
    public MyForm()
    {
        Text = "ComboBox and ListBox";
        Width = 300;
        Height = 300;

        ComboBox myComboBox = new ComboBox();
        myComboBox.Items.Add("Option 1");
        myComboBox.Items.Add("Option 2");
        myComboBox.Location = new System.Drawing.Point(10, 10);
        Controls.Add(myComboBox);

        ListBox myListBox = new ListBox();
        myListBox.Items.Add("Item A");
        myListBox.Items.Add("Item B");
        myListBox.Location = new System.Drawing.Point(10, 50);
        Controls.Add(myListBox);
    }

    public static void Main()
    {
        Application.Run(new MyForm());
    }
}