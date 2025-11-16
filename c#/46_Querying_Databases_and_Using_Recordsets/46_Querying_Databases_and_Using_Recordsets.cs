// This script demonstrates querying data and using a DataReader in ADO.NET.

using System;
using System.Data.SqlClient;

public class Program
{
    public static void Main(string[] args)
    {
        string connectionString = "Data Source=.;Initial Catalog=Northwind;Integrated Security=True";
        string query = "SELECT CustomerID, ContactName FROM Customers";

        using (SqlConnection connection = new SqlConnection(connectionString))
        {
            SqlCommand command = new SqlCommand(query, connection);
            connection.Open();

            using (SqlDataReader reader = command.ExecuteReader())
            {
                while (reader.Read())
                {
                    Console.WriteLine($"ID: {reader["CustomerID"]}, Name: {reader["ContactName"]}");
                }
            }
        }
    }
}