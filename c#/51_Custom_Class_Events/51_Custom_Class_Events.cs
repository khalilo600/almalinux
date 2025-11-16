// This script demonstrates custom events in C#.

using System;

public class MyEventArgs : EventArgs
{
    public string Message { get; set; }
}

public class MyClass
{
    public event EventHandler<MyEventArgs> MyCustomEvent;

    public void RaiseCustomEvent(string message)
    {
        MyCustomEvent?.Invoke(this, new MyEventArgs { Message = message });
    }
}

public class Program
{
    public static void Main(string[] args)
    {
        MyClass obj = new MyClass();
        obj.MyCustomEvent += (sender, e) => Console.WriteLine($"Event received: {e.Message}");

        obj.RaiseCustomEvent("Hello from custom event!");
    }
}