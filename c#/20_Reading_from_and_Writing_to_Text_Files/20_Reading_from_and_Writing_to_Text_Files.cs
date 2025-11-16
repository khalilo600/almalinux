// This script demonstrates reading from and writing to text files in C#.

using System;
using System.IO;

public class Program
{
    public static void Main(string[] args)
    {
        string filePath = "myTextFile.txt";

        // Writing to a text file
        File.WriteAllText(filePath, "This is the first line.\nThis is the second line.");
        Console.WriteLine($"File '{filePath}' has been written.");

        // Reading from a text file
        string content = File.ReadAllText(filePath);
        Console.WriteLine($"\n--- Reading the whole file ---\n{content}");

        Console.WriteLine("\n--- Reading line by line ---");
        string[] lines = File.ReadAllLines(filePath);
        foreach (string line in lines)
        {
            Console.WriteLine(line);
        }
    }
}