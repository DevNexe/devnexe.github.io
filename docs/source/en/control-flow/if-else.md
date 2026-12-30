# If and Else

An if block runs when its condition is truthy. Add else if for additional conditions and else for the fallback. Conditions are tested in order.

```nox
score = 72
if score >= 90:
    display("excellent")
else if score >= 60:
    display("passed")
else:
    display("retry")
```
Use `and`, `or` and `not` to combine conditions. A conditional expression has the form `a if condition else b`.
