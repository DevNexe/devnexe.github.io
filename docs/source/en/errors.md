# Errors

Syntax errors are reported while parsing; runtime errors arise during execution. Handle expected failures with try and except, and use finally for cleanup. The CLI displays the location and call stack when available.

```nox
try:
    number = int("not a number")
except ValueError as error:
    display(str(error))
finally:
    display("done")
```
## Custom exceptions
```nox
class AppError(Exception):
    define init(self, message):
        self.message = message

try:
    raise AppError("invalid state")
except AppError as error:
    display(error.message)
```
Built-in exception names include `Exception`, `ValueError`, `TypeError`, `RuntimeError`, `IndexError`, `KeyError`, `ZeroDivisionError`, `FileNotFoundError` and `StopIteration`. Use `raise error from cause` to express a cause.
