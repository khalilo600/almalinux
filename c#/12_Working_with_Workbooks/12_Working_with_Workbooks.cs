// This script demonstrates basic file input/output operations in C#.

using System;
using System.IO;

public class Program
{
    public static void Main(string[] args)
    {
        string filePath1 = "file1.txt";
        string filePath2 = "file2.txt";

        // Writing to files
        File.WriteAllText(filePath1, "This is file 1.");
        File.WriteAllText(filePath2, "This is file 2.");
        Console.WriteLine($"Created {filePath1} and {filePath2}");

        // Reading from files
        string content1 = File.ReadAllText(filePath1);
        string content2 = File.ReadAllText(filePath2);
        Console.WriteLine($"\nContent of {filePath1}:\n{content1}");
        Console.WriteLine($"\nContent of {filePath2}:\n{content2}");
    }
}