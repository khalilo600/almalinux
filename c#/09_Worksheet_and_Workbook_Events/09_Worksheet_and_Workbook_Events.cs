// This script demonstrates delegates and events in C#.

using System;

public class Program
{
    // 1. Declare a delegate
    public delegate void MyEventHandler(string message);

    // 2. Declare an event based on the delegate
    public event MyEventHandler MyEvent;

    // 3. Method to raise the event
    public void RaiseEvent(string message)
    {
        MyEvent?.Invoke(message); // The '?' checks if there are any subscribers
    }

    public static void Main(string[] args)
    {
        Program p = new Program();

        // 4. Subscribe to the event
        p.MyEvent += (msg) => Console.WriteLine($"Event received: {msg}");
        p.MyEvent += (msg) => Console.WriteLine($"Another handler received: {msg}");

        // 5. Raise the event
        p.RaiseEvent("Hello from C# Event!");
    }
}