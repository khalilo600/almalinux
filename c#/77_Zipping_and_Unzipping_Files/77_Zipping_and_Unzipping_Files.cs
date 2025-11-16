// This script demonstrates zipping and unzipping files using System.IO.Compression.

using System;
using System.IO;
using System.IO.Compression;

public class Program
{
    public static void Main(string[] args)
    {
        string startPath = "start";
        string zipPath = "result.zip";
        string extractPath = "extract";

        // Create some dummy files
        Directory.CreateDirectory(startPath);
        File.WriteAllText(Path.Combine(startPath, "file1.txt"), "Content of file 1.");
        File.WriteAllText(Path.Combine(startPath, "file2.txt"), "Content of file 2.");

        // Zip the folder
        ZipFile.CreateFromDirectory(startPath, zipPath);
        Console.WriteLine($"'{startPath}' zipped to '{zipPath}'.");

        // Unzip the folder
        ZipFile.ExtractToDirectory(zipPath, extractPath);
        Console.WriteLine($"'{zipPath}' unzipped to '{extractPath}'.");
    }
}