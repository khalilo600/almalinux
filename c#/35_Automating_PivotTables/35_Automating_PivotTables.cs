// This script demonstrates data aggregation using LINQ, similar to a pivot table.

using System;
using System.Collections.Generic;
using System.Linq;

public class Sale
{
    public string Region { get; set; }
    public string Product { get; set; }
    public decimal Amount { get; set; }
}

public class Program
{
    public static void Main(string[] args)
    {
        List<Sale> sales = new List<Sale>
        {
            new Sale { Region = "East", Product = "A", Amount = 100 },
            new Sale { Region = "East", Product = "B", Amount = 150 },
            new Sale { Region = "West", Product = "A", Amount = 200 },
            new Sale { Region = "East", Product = "A", Amount = 50 }
        };

        var regionalSales = sales.GroupBy(s => s.Region)
                                 .Select(g => new { Region = g.Key, TotalSales = g.Sum(s => s.Amount) });

        foreach (var rs in regionalSales)
        {
            Console.WriteLine($"Region: {rs.Region}, Total Sales: {rs.TotalSales}");
        }
    }
}