namespace Calc.Tests;

public class FlowTests
{
    [Fact] public void ParsesQuantity() => Assert.Equal(7, Flow.ParseQuantity("7"));
    [Fact] public void FindsFirstOver() => Assert.Equal(2, Flow.FirstOver(new[] { 1, -2, 9, 12 }, 8));
    [Fact] public void OneShippingPath() => Assert.Equal("standard", Flow.ShippingBand(5, false, "US", false));
    [Fact] public void MissingName() => Assert.Equal("anonymous", Flow.DisplayName(null, null));

    [Fact]
    public void MiscHelpers()
    {
        Assert.Equal(4, Flow.Reassigned(3));
        Assert.Equal("user-1", Flow.get_user_data(1));
        Assert.True(AccessControl.IsAdmin(new Request(new() { ["admin"] = "true" }, new())));
        Assert.Equal("A", Students.GradeOf("S-1002"));
    }
}
