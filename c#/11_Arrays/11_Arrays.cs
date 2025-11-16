// This script demonstrates using Lists and Dictionaries in C#.

using System;
using System.Collections.Generic;

public class Program
{
    public static void Main(string[] args)
    {
        // List (dynamic array)
        List<string> names = new List<string> { "Alice", "Bob", "Charlie" };
        names.Add("David");
        Console.WriteLine($"Names in list: {string.Join(", ", names)}");

        // Dictionary (key-value pairs)
        Dictionary<string, int> ages = new Dictionary<string, int>
        {
            { "Alice", 30 },
            { "Bob", 25 }
        };
        ages.Add("Charlie", 35);
        Console.WriteLine($"Alice's age: {ages["Alice"]}");

        foreach (var entry in ages)
        {
            Console.WriteLine($"{entry.Key}: {entry.Value}");
        }
    }
}