// This script demonstrates working with DataTables in C# (ADO.NET).

using System;
using System.Data;

public class Program
{
    public static void Main(string[] args)
    {
        // Create a DataTable
        DataTable dt = new DataTable("Employees");
        dt.Columns.Add("ID", typeof(int));
        dt.Columns.Add("Name", typeof(string));
        dt.Columns.Add("Age", typeof(int));

        // Add rows
        dt.Rows.Add(1, "Alice", 30);
        dt.Rows.Add(2, "Bob", 25);

        // Accessing data
        Console.WriteLine($"First employee name: {dt.Rows[0]["Name"]}");

        // Iterating through rows
        foreach (DataRow row in dt.Rows)
        {
            Console.WriteLine($"ID: {row["ID"]}, Name: {row["Name"]}, Age: {row["Age"]}");
        }
    }
}