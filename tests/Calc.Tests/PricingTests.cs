namespace Calc.Tests;

public class PricingTests
{
    private static readonly LineItem Book = new("B1", 2, 20m, Category.Books);

    [Fact]
    public void ZeroQuantityHasNoDiscount() => Assert.Equal(0m, Pricing.DiscountRate(Book with { Qty = 0 }, true));

    [Fact]
    public void MembersGetExtraFivePercent()
    {
        Assert.Equal(0.09m, Pricing.DiscountRate(Book, true));
        Assert.Equal(0.04m, Pricing.DiscountRate(Book, false));
    }

    [Theory]
    [InlineData(12, 0.10)]
    [InlineData(1, 0.02)]
    public void FoodDiscountDependsOnQuantity(int qty, double expected) =>
        Assert.Equal((decimal)expected, Pricing.DiscountRate(new LineItem("F", qty, 3m, Category.Food), false));

    [Fact]
    public void OrderTotalSumsLines() =>
        Assert.Equal(11.76m, Pricing.OrderTotal(new[] { new LineItem("F1", 3, 4m, Category.Food) }, false));

    // Run 3: COV-1 closed - Electronics + TECH coupon branch is now tested.
    [Fact]
    public void ElectronicsCouponDiscount()
    {
        var tv = new LineItem("E1", 1, 100m, Category.Electronics);
        Assert.Equal(0.15m, Pricing.DiscountRate(tv, false, "TECH10"));
        Assert.Equal(0.01m, Pricing.DiscountRate(tv, false));
    }

    [Fact] public void LoyaltyPointsDoubleForMembers() => Assert.Equal(20, Pricing.LoyaltyPoints(100m, true));
}
