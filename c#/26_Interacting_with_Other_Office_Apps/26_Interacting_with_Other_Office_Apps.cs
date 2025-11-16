// This script demonstrates COM Interop to interact with Microsoft Office applications.
// This requires adding references to the Office Interop assemblies.

// using Excel = Microsoft.Office.Interop.Excel;

// public class Program
// {
//     public static void Main(string[] args)
//     {
//         Excel.Application excelApp = new Excel.Application();
//         excelApp.Visible = true;
//         Excel.Workbook workbook = excelApp.Workbooks.Add();
//         Excel.Worksheet worksheet = (Excel.Worksheet)workbook.Sheets[1];
//         worksheet.Cells[1, 1].Value = "Hello from C#";
//         workbook.SaveAs("C:\\temp\\MyExcelFile.xlsx");
//         workbook.Close();
//         excelApp.Quit();
//     }
// }
Console.WriteLine("This script demonstrates COM Interop with Office applications.");