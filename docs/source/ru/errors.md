# Ошибки

Синтаксические ошибки обнаруживаются при разборе, ошибки выполнения — при запуске. Обрабатывайте ожидаемые сбои через try и except, освобождайте ресурсы в finally. CLI показывает расположение и стек вызовов, когда они доступны.

```nox
try:
    number = int("not a number")
except ValueError as error:
    display(str(error))
finally:
    display("done")
```
## Свои исключения
```nox
class AppError(Exception):
    define init(self, message):
        self.message = message

try:
    raise AppError("invalid state")
except AppError as error:
    display(error.message)
```
Среди встроенных исключений есть `Exception`, `ValueError`, `TypeError`, `RuntimeError`, `IndexError`, `KeyError`, `ZeroDivisionError`, `FileNotFoundError` и `StopIteration`. Запись `raise error from cause` указывает причину.
