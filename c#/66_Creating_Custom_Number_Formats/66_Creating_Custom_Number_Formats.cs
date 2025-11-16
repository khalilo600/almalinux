// This script demonstrates various ways to format numbers in C#.

using System;
using System.Globalization;

public class Program
{
    public static void Main(string[] args)
    {
        double price = 49.99;
        Console.WriteLine($"The price is {price.ToString("C", CultureInfo.GetCultureInfo("en-US"))}"); // Currency

        double ratio = 0.85;
        Console.WriteLine($"The ratio is {ratio.ToString("P1", CultureInfo.GetCultureInfo("en-US"))}"); // Percentage with 1 decimal

        int largeNumber = 1234567;
        Console.WriteLine($"Formatted number: {largeNumber.ToString("N0", CultureInfo.GetCultureInfo("en-US"))}"); // Number with thousands separator
    }
}