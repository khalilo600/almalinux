// This script demonstrates working with Dictionaries in C#.

using System;
using System.Collections.Generic;

public class Program
{
    public static void Main(string[] args)
    {
        Dictionary<string, int> ages = new Dictionary<string, int>
        {
            { "Alice", 30 },
            { "Bob", 25 }
        };

        Console.WriteLine($"Alice's age: {ages["Alice"]}");

        ages.Add("Charlie", 35);
        Console.WriteLine($"Charlie's age: {ages["Charlie"]}");

        foreach (var entry in ages)
        {
            Console.WriteLine($"{entry.Key}: {entry.Value}");
        }
    }
}