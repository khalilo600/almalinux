// This script demonstrates using SendKeys to simulate keyboard input.
// Be cautious with SendKeys as it can interfere with user input.

using System;
using System.Windows.Forms; // Requires reference to System.Windows.Forms

public class Program
{
    public static void Main(string[] args)
    {
        Console.WriteLine("This script will type 'Hello, World!' in 5 seconds.");
        System.Threading.Thread.Sleep(5000); // Wait for 5 seconds
        SendKeys.SendWait("Hello, World!");
        Console.WriteLine("Text sent.");
    }
}