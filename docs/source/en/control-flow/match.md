# Match

Match evaluates a value and compares it with case expressions in order. A case may list several expressions separated by commas. An optional else handles unmatched values.

```nox
status = 201
match status:
    case 200, 201:
        display("success")
    case 404:
        display("missing")
    else:
        display("other")
```
Cases compare values; use ordinary conditions for more complex tests.
