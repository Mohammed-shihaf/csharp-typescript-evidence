using System.Text;

namespace Calc;

// EVIDENCE DUP-1: this formatter is duplicated between OrderFormatter and InvoiceFormatter.
public static class InvoiceFormatter
{
    public static List<string> Format(IEnumerable<(string Sku, int Qty, decimal Price)> lines)
    {
        var output = new List<string>();
        decimal total = 0m;
        foreach (var line in lines)
        {
            var amount = line.Qty * line.Price;
            total += amount;
            var sku = line.Sku.Trim().ToUpperInvariant();
            var qty = line.Qty.ToString().PadLeft(4);
            var price = line.Price.ToString("F2").PadLeft(10);
            var value = amount.ToString("F2").PadLeft(12);
            output.Add(sku.PadRight(12) + qty + price + value);
        }
        output.Add(new string('-', 38));
        output.Add("TOTAL".PadRight(26) + total.ToString("F2").PadLeft(12));
        return output;
    }
}
