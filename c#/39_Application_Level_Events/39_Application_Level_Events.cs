// This script demonstrates application-level event handling in C#.

using System;

public class ApplicationEvents
{
    public event EventHandler ApplicationStarted;
    public event EventHandler ApplicationStopped;

    public void Start()
    {
        Console.WriteLine("Application starting...");
        ApplicationStarted?.Invoke(this, EventArgs.Empty);
    }

    public void Stop()
    {
        Console.WriteLine("Application stopping...");
        ApplicationStopped?.Invoke(this, EventArgs.Empty);
    }
}

public class Program
{
    public static void Main(string[] args)
    {
        ApplicationEvents app = new ApplicationEvents();
        app.ApplicationStarted += (sender, e) => Console.WriteLine("Application started event handled.");
        app.ApplicationStopped += (sender, e) => Console.WriteLine("Application stopped event handled.");

        app.Start();
        app.Stop();
    }
}