// This script demonstrates using a Dictionary to manage named ranges (subsets of data).

using System;
using System.Collections.Generic;
using System.Linq;

public class Program
{
    public static void Main(string[] args)
    {
        List<int> data = new List<int> { 10, 20, 30, 40, 50, 60 };

        Dictionary<string, List<int>> namedRanges = new Dictionary<string, List<int>>();
        namedRanges.Add("FirstThree", data.Take(3).ToList());
        namedRanges.Add("LastThree", data.Skip(3).Take(3).ToList());

        Console.WriteLine($"First three elements: {string.Join(", ", namedRanges["FirstThree"])}");
        Console.WriteLine($"Last three elements: {string.Join(", ", namedRanges["LastThree"])}");
    }
}