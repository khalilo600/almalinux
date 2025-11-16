// This script demonstrates customizing page setup for printing using PrintDocument.

using System.Drawing;
using System.Drawing.Printing;
using System.Windows.Forms;

public class PrintForm : Form
{
    private PrintDocument printDocument = new PrintDocument();

    public PrintForm()
    {
        Text = "Print Example";
        Button printButton = new Button { Text = "Print", Location = new Point(10, 10) };
        printButton.Click += PrintButton_Click;
        Controls.Add(printButton);

        printDocument.PrintPage += PrintDocument_PrintPage;
    }

    private void PrintButton_Click(object sender, System.EventArgs e)
    {
        PrintDialog printDialog = new PrintDialog();
        printDialog.Document = printDocument;
        if (printDialog.ShowDialog() == DialogResult.OK)
        {
            printDocument.Print();
        }
    }

    private void PrintDocument_PrintPage(object sender, PrintPageEventArgs e)
    {
        // Customize page setup here
        e.Graphics.DrawString("Hello from PrintDocument!", new Font("Arial", 12), Brushes.Black, 100, 100);
    }

    public static void Main()
    {
        Application.Run(new PrintForm());
    }
}