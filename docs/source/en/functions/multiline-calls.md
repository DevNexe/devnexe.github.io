# Multiline Calls

Calls can span lines inside parentheses. Separate arguments with commas; positional and named arguments follow the same rules as on one line.

```nox
define greet(name, prefix="Hello"):
    result prefix + ", " + name

message = greet(
    "Ada",
    prefix="Hi"
)
display(message)
```
