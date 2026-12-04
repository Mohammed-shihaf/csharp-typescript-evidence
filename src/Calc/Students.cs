namespace Calc;

// EVIDENCE FERPA-1: student records with personal data in source code (fake).
public static class Students
{
    public static readonly (string Id, string Name, string Dob, string Email, string GuardianPhone, string Grade)[] All =
    {
        ("S-1001", "Emily Fakeperson", "2011-04-12", "emily.fakeperson@example.edu", "+1-202-555-0101", "B+"),
        ("S-1002", "Liam Notreal", "2012-09-30", "liam.notreal@example.edu", "+1-202-555-0102", "A"),
    };

    public static string? GradeOf(string id) => All.FirstOrDefault(s => s.Id == id).Grade;
}
