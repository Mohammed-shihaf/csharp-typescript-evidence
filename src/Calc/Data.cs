namespace Calc;

public interface IDb
{
    Task<decimal> ScalarAsync(string sql);
}

public static class Data
{
    // EVIDENCE PERF-3: N+1 query pattern.
    public static async Task<List<decimal>> OrderTotals(IDb db, IEnumerable<int> orderIds)
    {
        var totals = new List<decimal>();
        foreach (var id in orderIds)
        {
            totals.Add(await db.ScalarAsync("SELECT Total FROM Orders WHERE Id = " + id));
        }
        return totals;
    }

    // EVIDENCE PERF-4: large allocation inside a loop.
    public static long Buffers(int count)
    {
        long size = 0;
        for (var i = 0; i < count; i++)
        {
            var chunk = new byte[1_000_000];
            size += chunk.Length;
        }
        return size;
    }

    // EVIDENCE PERF-5: shared static state mutated from parallel threads without a lock (race).
    private static int _counter;
    public static int IncrementMany(int n)
    {
        Parallel.For(0, n, _ => _counter++);
        return _counter;
    }
}
