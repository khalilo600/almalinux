// This script demonstrates internationalization using CultureInfo.

using System;
using System.Globalization;
using System.Threading;

public class Program
{
    public static void Main(string[] args)
    {
        // Set current culture to German (Germany)
        Thread.CurrentThread.CurrentCulture = new CultureInfo("de-DE");
        Console.WriteLine($"Current Culture: {Thread.CurrentThread.CurrentCulture.Name}");
        Console.WriteLine($"Formatted Date: {DateTime.Now.ToLongDateString()}");

        // Set current culture to English (US)
        Thread.CurrentThread.CurrentCulture = new CultureInfo("en-US");
        Console.WriteLine($"Current Culture: {Thread.CurrentThread.CurrentCulture.Name}");
        Console.WriteLine($"Formatted Date: {DateTime.Now.ToLongDateString()}");
    }
}