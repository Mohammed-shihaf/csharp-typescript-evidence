namespace Calc;

// EVIDENCE PIILOG-1..3: personal data written to logs (3 statements).
public static class AuditLog
{
    public static void LogSignup(string email, string ssn, string phone)
    {
        Console.WriteLine("signup email=" + email);
        Console.WriteLine($"signup ssn={ssn}");
        Console.Error.WriteLine("signup phone " + phone);
    }
}
