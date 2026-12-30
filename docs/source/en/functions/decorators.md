# Decorators

A decorator receives a function and returns its replacement. Place @expression above define. Multiple decorators are applied from the closest one outward.

```nox
define logged(fn):
    define wrapped(value):
        display("calling")
        result fn(value)
    result wrapped

@logged
define double(value):
    result value * 2

display(double(3))
```
