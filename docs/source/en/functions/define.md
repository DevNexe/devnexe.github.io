# Defining Functions

Write define name(parameters): followed by a body. Result ends the call with a value. Parameter annotations and a return annotation can document intended types.

```nox
define power(base: int, exponent: int = 2) -> int:
    result base ** exponent

display(power(3), power(3, exponent=3))
```
Annotations are parsed as type names; they do not enforce runtime type checks. Functions can be nested and returned as values.
