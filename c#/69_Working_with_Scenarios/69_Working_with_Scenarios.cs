// This script demonstrates reading configuration from an App.config file.

using System;
using System.Configuration;

public class Program
{
    public static void Main(string[] args)
    {
        // You would typically have an App.config file in your project:
        // <?xml version="1.0" encoding="utf-8" ?>
        // <configuration>
        //   <appSettings>
        //     <add key="ApiUrl" value="http://api.example.com"/>
        //     <add key="DebugMode" value="true"/>
        //   </appSettings>
        // </configuration>

        string apiUrl = ConfigurationManager.AppSettings["ApiUrl"];
        bool debugMode = Convert.ToBoolean(ConfigurationManager.AppSettings["DebugMode"]);

        Console.WriteLine($"API URL: {apiUrl}");
        Console.WriteLine($"Debug Mode: {debugMode}");
    }
}