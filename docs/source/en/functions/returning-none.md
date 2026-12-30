# Returning None

Result returns immediately to the caller. Without an expression, or when execution reaches the end of a function, the return value is none.

```nox
define first_or_none(items):
    if len(items) == 0:
        result none
    result items[0]

display(first_or_none([]))
```
Use an explicit `is none` check if zero or an empty collection is a valid result.
