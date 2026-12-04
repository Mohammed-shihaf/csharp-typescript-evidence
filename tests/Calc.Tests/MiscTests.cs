namespace Calc.Tests;

public class MiscTests
{
    [Fact]
    public void FormatsOrderLines()
    {
        var lines = OrderFormatter.Format(new[] { ("a1", 2, 1.5m) });
        Assert.Equal(3, lines.Count);
        Assert.EndsWith("3.00", lines[2]);
    }

    [Fact]
    public void BuildsSqlAndHashes()
    {
        Assert.Contains("bob", Security.FindCustomerSql("bob"));
        Assert.Equal(32, Security.HashPassword("x").Length);
    }

    [Fact]
    public void JoinsUniqueValues() => Assert.Equal("1,2,3", Perf.JoinUnique(new[] { 1, 2, 1, 3 }));
}
