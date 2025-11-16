// This script demonstrates using System.Timers.Timer for timer-based events.

using System;
using System.Timers;

public class Program
{
    private static Timer aTimer;

    public static void Main(string[] args)
    {
        aTimer = new Timer(2000); // 2 seconds interval
        aTimer.Elapsed += OnTimedEvent;
        aTimer.AutoReset = true;
        aTimer.Enabled = true;

        Console.WriteLine("Press the Enter key to exit the program.");
        Console.ReadLine();
    }

    private static void OnTimedEvent(object source, ElapsedEventArgs e)
    {
        Console.WriteLine("Timer event triggered at {0}", e.SignalTime);
    }
}