# Numbers and Strings

Write decimal integers and decimal floating-point values directly. Double-quoted strings support escape sequences, and f-prefixed strings interpolate expressions in braces.

```nox
count = 12
price = 2.5
total = count * price
display(f"Total: {total}")
display("line one\nline two")
```
## Conversion
```nox
number = int("42")
text = str(number)
decimal = float("3.5")
```
Use `type(value)` to inspect a type and `istype(value, type_name)` to test membership.
