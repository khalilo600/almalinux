// This script demonstrates creating dynamic named ranges based on conditions.

using System;
using System.Collections.Generic;
using System.Linq;

public class Program
{
    public static void Main(string[] args)
    {
        List<int> data = new List<int> { 10, 20, 30, 40, 50, 60, 70, 80, 90, 100 };

        Dictionary<string, List<int>> dynamicRanges = new Dictionary<string, List<int>>();

        // Create a range based on a condition
        dynamicRanges.Add("EvenNumbers", data.Where(n => n % 2 == 0).ToList());
        dynamicRanges.Add("NumbersGreaterThan50", data.Where(n => n > 50).ToList());

        Console.WriteLine($"Even Numbers: {string.Join(", ", dynamicRanges["EvenNumbers"])}");
        Console.WriteLine($"Numbers > 50: {string.Join(", ", dynamicRanges["NumbersGreaterThan50"])}");
    }
}