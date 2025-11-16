// This script demonstrates setting file attributes to hide a file.

using System;
using System.IO;

public class Program
{
    public static void Main(string[] args)
    {
        string filePath = "hidden_file.txt";
        File.WriteAllText(filePath, "This file is hidden.");

        // Set the Hidden attribute
        File.SetAttributes(filePath, File.GetAttributes(filePath) | FileAttributes.Hidden);

        Console.WriteLine($"File '{filePath}' is now hidden.");
    }
}