# Variadic Arguments

A * parameter collects extra positional arguments. A ** parameter collects extra named arguments. A bare * marks subsequent parameters as keyword-only.

```nox
define total(*values):
    result sum(values)

define describe(name, **options):
    result (name, options)

numbers = [1, 2, 3]
display(total(*numbers))
display(describe("Ada", active=true))
```
At a call site, `*values` expands positional values and `**options` expands a dictionary of named arguments.
