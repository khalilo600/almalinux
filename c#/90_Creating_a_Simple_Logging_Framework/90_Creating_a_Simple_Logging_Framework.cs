// This script demonstrates creating a simple logging framework using System.Diagnostics.

using System;
using System.Diagnostics;

public class Program
{
    public static void Main(string[] args)
    {
        // Configure trace listeners (e.g., to console or file)
        Trace.Listeners.Add(new ConsoleTraceListener());
        Trace.Listeners.Add(new TextWriterTraceListener("myLog.txt"));
        Trace.AutoFlush = true;

        Trace.TraceInformation("This is an informational message.");
        Trace.TraceWarning("This is a warning message.");
        Trace.TraceError("This is an error message.");
    }
}