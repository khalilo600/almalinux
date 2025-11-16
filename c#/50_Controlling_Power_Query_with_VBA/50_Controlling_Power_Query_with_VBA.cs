// This script demonstrates data transformation using LINQ.

using System;
using System.Collections.Generic;
using System.Linq;

public class Item
{
    public int Value { get; set; }
}

public class Program
{
    public static void Main(string[] args)
    {
        List<Item> items = new List<Item>
        {
            new Item { Value = 10 },
            new Item { Value = 20 },
            new Item { Value = 30 }
        };

        var transformedItems = items.Select(item => new { Original = item.Value, Doubled = item.Value * 2 }).ToList();

        foreach (var item in transformedItems)
        {
            Console.WriteLine($"Original: {item.Original}, Doubled: {item.Doubled}");
        }
    }
}