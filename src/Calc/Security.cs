using System.Diagnostics;
using System.Security.Cryptography;
using System.Text;
using Newtonsoft.Json;

namespace Calc;

public static class Security
{
    // EVIDENCE SEC-1: hard-coded credential (fake).
    private const string ConnectionString = "Server=db.local;User Id=app;Password=Fake-Passw0rd-For-Testing;";

    // EVIDENCE SEC-2: SQL built by string concatenation (injection).
    public static string FindCustomerSql(string name) =>
        "SELECT * FROM Customers WHERE Name = '" + name + "' -- " + ConnectionString.Length;

    // EVIDENCE SEC-3: weak hash (MD5) for passwords.
    public static string HashPassword(string password)
    {
        using var md5 = MD5.Create();
        return Convert.ToHexString(md5.ComputeHash(Encoding.UTF8.GetBytes(password)));
    }

    // EVIDENCE SEC-4: insecure randomness for a token.
    public static string SessionToken() => new Random().Next().ToString("x8");

    // EVIDENCE SEC-5: insecure deserialization (TypeNameHandling.All) on Newtonsoft.Json 12.0.1.
    public static object? LoadSettings(string json) =>
        JsonConvert.DeserializeObject(json, new JsonSerializerSettings { TypeNameHandling = TypeNameHandling.All });

    // EVIDENCE SEC-6: command built from input (command injection).
    public static Process? Ping(string host) =>
        Process.Start("cmd.exe", "/c ping " + host);
}
