// This script demonstrates working with different data structures, similar to worksheets.

using System;
using System.Collections.Generic;

public class Program
{
    public static void Main(string[] args)
    {
        // List of customer data (like a customer sheet)
        List<Dictionary<string, string>> customers = new List<Dictionary<string, string>> 
        {
            new Dictionary<string, string> { { "name", "Alice" }, { "city", "New York" } },
            new Dictionary<string, string> { { "name", "Bob" }, { "city", "London" } }
        };

        // List of product data (like a product sheet)
        List<Dictionary<string, object>> products = new List<Dictionary<string, object>> 
        {
            new Dictionary<string, object> { { "name", "Laptop" }, { "price", 1200.00 } },
            new Dictionary<string, object> { { "name", "Mouse" }, { "price", 25.00 } }
        };

        Console.WriteLine("--- Customer Data ---");
        foreach (var customer in customers)
        {
            Console.WriteLine($"Name: {customer["name"]}, City: {customer["city"]}");
        }

        Console.WriteLine("\n--- Product Data ---");
        foreach (var product in products)
        {
            Console.WriteLine($"Name: {product["name"]}, Price: {product["price"]}");
        }
    }
}