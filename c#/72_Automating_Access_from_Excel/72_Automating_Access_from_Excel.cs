// This script demonstrates automating Access using COM Interop.

// using Access = Microsoft.Office.Interop.Access;

// public class Program
// {
//     public static void Main(string[] args)
//     {
//         Access.Application accessApp = new Access.Application();
//         accessApp.OpenCurrentDatabase("C:\\temp\\MyDatabase.accdb");
//         accessApp.DoCmd.RunSQL("INSERT INTO MyTable (Field1) VALUES ('Hello from C#');");
//         accessApp.CloseCurrentDatabase();
//         accessApp.Quit();
//     }
// }
Console.WriteLine("This script demonstrates COM Interop with Access.");