// This script demonstrates creating a simple splash screen using Windows Forms.

using System.Windows.Forms;
using System.Threading;
using System.Drawing;

public class SplashScreen : Form
{
    public SplashScreen()
    {
        this.FormBorderStyle = FormBorderStyle.None;
        this.StartPosition = FormStartPosition.CenterScreen;
        this.BackColor = Color.Blue;
        this.Size = new Size(300, 200);

        Label loadingLabel = new Label();
        loadingLabel.Text = "Loading...";
        loadingLabel.ForeColor = Color.White;
        loadingLabel.Font = new Font("Arial", 20);
        loadingLabel.AutoSize = true;
        loadingLabel.Location = new Point(80, 80);
        this.Controls.Add(loadingLabel);
    }
}

public class Program
{
    public static void Main()
    {
        Thread splashThread = new Thread(new ThreadStart(ShowSplashScreen));
        splashThread.Start();

        // Simulate application loading time
        Thread.Sleep(3000);

        splashThread.Abort(); // Terminate splash screen thread
        Application.Run(new MainForm());
    }

    public static void ShowSplashScreen()
    {
        Application.Run(new SplashScreen());
    }
}

public class MainForm : Form
{
    public MainForm()
    {
        Text = "Main Application";
        Width = 500;
        Height = 400;
        Controls.Add(new Label { Text = "Welcome to the Main Application!", Dock = DockStyle.Fill, TextAlign = ContentAlignment.MiddleCenter });
    }
}