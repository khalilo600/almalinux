// This script demonstrates opening a hyperlink using Process.Start.

using System;
using System.Diagnostics;

public class Program
{
    public static void Main(string[] args)
    {
        string url = "https://www.google.com";
        Console.WriteLine($"Opening {url} in your default browser...");
        Process.Start(new ProcessStartInfo(url) { UseShellExecute = true });
    }
}