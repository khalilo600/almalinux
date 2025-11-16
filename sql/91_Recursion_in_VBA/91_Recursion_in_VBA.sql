-- This script demonstrates a recursive Common Table Expression (CTE).

WITH RecursiveCTE AS (
    -- Anchor member
    SELECT 1 AS Number, 1 AS Factorial
    UNION ALL
    -- Recursive member
    SELECT Number + 1, (Number + 1) * Factorial
    FROM RecursiveCTE
    WHERE Number < 5
)
SELECT Number, Factorial
FROM RecursiveCTE;