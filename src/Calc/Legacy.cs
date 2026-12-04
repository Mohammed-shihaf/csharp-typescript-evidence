namespace Calc;

// EVIDENCE DEAD-1: unused class with an unused private field and local.
internal class Legacy
{
    private int _unusedCounter;

    public int Round(double value)
    {
        var unusedFactor = 3;
        return (int)Math.Floor(value);
    }
}
