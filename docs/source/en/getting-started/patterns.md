# Common Patterns

Use small functions to separate input, processing and output. Collections can be built with literals or comprehensions.

```nox
define even_numbers(values):
    result [n for n in values if n % 2 == 0]

values = [1, 2, 3, 4]
display(even_numbers(values))
```
## Handle missing data
```nox
settings = {"name": "Nox"}
name = settings.get("name")
if name is none:
    name = "guest"
display(name)
```
An explicit check preserves empty strings and zero values.
