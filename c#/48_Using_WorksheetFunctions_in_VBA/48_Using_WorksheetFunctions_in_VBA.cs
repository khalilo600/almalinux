// This script demonstrates using C# built-in Math and String functions.

using System;

public class Program
{
    public static void Main(string[] args)
    {
        // Math functions
        Console.WriteLine($"Max: {Math.Max(10, 20)}");
        Console.WriteLine($"Min: {Math.Min(10, 20)}");
        Console.WriteLine($"Square Root of 25: {Math.Sqrt(25)}");

        // String functions
        string text = "hello world";
        Console.WriteLine($"Uppercase: {text.ToUpper()}");
        Console.WriteLine($"Contains 'world': {text.Contains("world")}");
    }
}