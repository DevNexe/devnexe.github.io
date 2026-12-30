# For Loops

For visits values from an iterable. Lists and tuples yield elements, strings yield characters and dictionaries yield keys. Use range for integer sequences.

```nox
for i in range(3):
    display(i)
for key, value in {"a": 1, "b": 2}.items():
    display(key, value)
```
Use `break` to exit and `continue` to skip the remainder of an iteration. A loop may have an `else` block that runs if the loop ends without a break.
