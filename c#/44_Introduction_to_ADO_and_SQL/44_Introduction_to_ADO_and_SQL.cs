// This script provides an introduction to ADO.NET for database interaction.

using System;
using System.Data.SqlClient; // For SQL Server

public class Program
{
    public static void Main(string[] args)
    {
        string connectionString = "Data Source=server;Initial Catalog=database;Integrated Security=True";

        using (SqlConnection connection = new SqlConnection(connectionString))
        {
            try
            {
                connection.Open();
                Console.WriteLine("Successfully connected to the database.");
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error connecting to database: {ex.Message}");
            }
        }
    }
}