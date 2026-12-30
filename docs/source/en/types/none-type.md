# None Type

The literal none represents the absence of a value. It is returned by a function that reaches the end without result or uses result without an expression.

```nox
value = none
if value is none:
    display("missing")
fallback = "default" if value is none else value
```
Use `is none` or `is not none` when checking absence. Zero, false and empty collections are distinct values.
