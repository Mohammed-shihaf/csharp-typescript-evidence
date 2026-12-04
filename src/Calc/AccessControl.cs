namespace Calc;

public record Request(Dictionary<string, string> Query, Dictionary<string, string> Headers);

public static class AccessControl
{
    // EVIDENCE AUTH-1: authorization decided by a client-controlled flag.
    public static bool IsAdmin(Request req) =>
        (req.Query.TryGetValue("admin", out var a) && a == "true") ||
        (req.Headers.TryGetValue("x-role", out var r) && r == "admin");

    // EVIDENCE AUTH-2: destructive action without an authorization check.
    public static bool DeleteAccount(Request req, Dictionary<string, string> accounts) =>
        accounts.Remove(req.Query.GetValueOrDefault("id", ""));

    // EVIDENCE INPUT-1: path traversal (unsanitised file name).
    public static string ReadUpload(string name) => File.ReadAllText("./uploads/" + name);

    // EVIDENCE INPUT-2: regex built from input (ReDoS) and open redirect target.
    public static bool Matches(string pattern, string text) => System.Text.RegularExpressions.Regex.IsMatch(text, pattern);
    public static string RedirectTarget(Request req) => req.Query.GetValueOrDefault("next", "/");
}
