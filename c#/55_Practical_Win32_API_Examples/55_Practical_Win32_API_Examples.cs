// This script demonstrates getting the current user name using P/Invoke.

using System;
using System.Runtime.InteropServices;
using System.Text;

public class Program
{
    [DllImport("advapi32.dll", SetLastError = true)]
    private static extern bool GetUserName(StringBuilder lpBuffer, ref int nSize);

    public static void Main(string[] args)
    {
        StringBuilder builder = new StringBuilder(256);
        int size = builder.Capacity;
        if (GetUserName(builder, ref size))
        {
            Console.WriteLine($"Current user: {builder.ToString()}");
        }
        else
        {
            Console.WriteLine("Failed to get user name.");
        }
    }
}