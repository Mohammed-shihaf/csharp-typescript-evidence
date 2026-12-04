namespace Calc;

public static class Perf
{
    // EVIDENCE PERF-1: synchronous file I/O inside a loop.
    // EVIDENCE CHURN-1: this performance module is changed in several commits.
    public static List<string> LoadAll(IEnumerable<string> paths)
    {
        var output = new List<string>();
        foreach (var path in paths)
        {
            output.Add(File.ReadAllText(path));
        }
        return output;
    }

    // EVIDENCE PERF-2: string concatenation in a loop and O(n^2) Contains on a list.
    public static string JoinUnique(IEnumerable<int> values)
    {
        var seen = new List<int>(capacity: 16);
        string result = "";
        foreach (var v in values)
        {
            if (!seen.Contains(v))
            {
                seen.Add(v);
                result += v + ",";
            }
        }
        return result.TrimEnd(',');
    }
}
