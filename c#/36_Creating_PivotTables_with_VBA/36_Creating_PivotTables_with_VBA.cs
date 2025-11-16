// This script demonstrates more complex data aggregation with LINQ.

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

        var pivotData = sales.GroupBy(s => s.Product)
                             .Select(g => new
                             {
                                 Product = g.Key,
                                 EastSales = g.Where(s => s.Region == "East").Sum(s => s.Amount),
                                 WestSales = g.Where(s => s.Region == "West").Sum(s => s.Amount)
                             });

        foreach (var item in pivotData)
        {
            Console.WriteLine($"Product: {item.Product}, East Sales: {item.EastSales}, West Sales: {item.WestSales}");
        }
    }
}