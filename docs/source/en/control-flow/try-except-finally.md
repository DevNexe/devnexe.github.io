# Try, Except and Finally

Wrap operations that may fail in try. Except can name an exception type and bind it with as. Finally runs after the protected block and its handler, including when an exception propagates.

```nox
try:
    value = int("bad")
except ValueError as error:
    display(str(error))
finally:
    display("finished")
```
Use `raise ValueError("message")` to signal an error. A bare `raise` rethrows the active exception. `assert condition, "message"` checks an internal assumption.
