# Context Managers

With enters a context manager and binds its entered value using as. The exit hook runs when the block ends, including on exceptions. Each expression requires an as name.

```nox
with open("notes.txt", "w") as file:
    file.write("Hello")
```
Classes can define `__enter__` and `__exit__(self, error_type, error, traceback)`. A truthy exit result suppresses the exception.
