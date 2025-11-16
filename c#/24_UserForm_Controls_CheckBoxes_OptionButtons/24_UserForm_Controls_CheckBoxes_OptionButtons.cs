// This script demonstrates adding CheckBox and RadioButton controls to a Windows Forms application.

using System.Windows.Forms;

public class MyForm : Form
{
    public MyForm()
    {
        Text = "Check and Radio Buttons";
        Width = 300;
        Height = 200;

        CheckBox myCheckBox = new CheckBox();
        myCheckBox.Text = "Enable Feature";
        myCheckBox.Location = new System.Drawing.Point(10, 10);
        Controls.Add(myCheckBox);

        RadioButton radio1 = new RadioButton();
        radio1.Text = "Option A";
        radio1.Location = new System.Drawing.Point(10, 50);
        Controls.Add(radio1);

        RadioButton radio2 = new RadioButton();
        radio2.Text = "Option B";
        radio2.Location = new System.Drawing.Point(10, 70);
        Controls.Add(radio2);
    }

    public static void Main()
    {
        Application.Run(new MyForm());
    }
}