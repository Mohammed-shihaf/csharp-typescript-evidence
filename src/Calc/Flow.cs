using System.Text.RegularExpressions; // EVIDENCE LINT-2: unused using directive

namespace Calc;

public static class Flow
{
    // EVIDENCE FLOW-1: exception path, only the happy path is tested.
    public static int ParseQuantity(string raw)
    {
        try
        {
            return int.Parse(raw);
        }
        catch (FormatException)
        {
            return -1;
        }
    }

    // EVIDENCE FLOW-2: loop with break/continue and boundary conditions.
    public static int FirstOver(int[] values, int limit)
    {
        var index = -1;
        for (var i = 0; i < values.Length; i++)
        {
            if (values[i] < 0)
            {
                continue;
            }
            if (values[i] > limit)
            {
                index = i;
                break;
            }
        }
        return index;
    }

    // EVIDENCE FLOW-3: nested conditions four levels deep.
    public static string ShippingBand(double weight, bool express, string country, bool member)
    {
        if (weight > 0)
        {
            if (express)
            {
                if (country == "US")
                {
                    if (member)
                    {
                        return "express-free";
                    }
                    return "express-us";
                }
                return "express-intl";
            }
            return weight > 20 ? "freight" : "standard";
        }
        return "invalid";
    }

    // EVIDENCE FLOW-4: null boundary handling.
    public static string DisplayName(string? first, string? last)
    {
        if (first is null && last is null)
        {
            return "anonymous";
        }
        return $"{first ?? ""} {last ?? ""}".Trim();
    }

    // EVIDENCE DEAD-2: unreachable code after return.
    public static bool LegacyFlag()
    {
        return true;
#pragma warning disable CS0162
        Console.WriteLine("never runs");
        return false;
#pragma warning restore CS0162
    }

    // EVIDENCE DF-1: multiple definitions before use and a dead definition.
    public static int Reassigned(int a)
    {
        var result = a * 2;
        result = a + 1;
        var neverRead = a * 10;
        return result;
    }

    // EVIDENCE NAME-1: naming-convention violations.
    public static string get_user_data(int id)
    {
        var TEMP_Value = "user-" + id;
        return TEMP_Value;
    }
}
