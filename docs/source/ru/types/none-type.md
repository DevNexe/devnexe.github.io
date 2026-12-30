# Значение none

Литерал none означает отсутствие значения. Функция возвращает его при достижении конца тела или при result без выражения.

```nox
value = none
if value is none:
    display("missing")
fallback = "default" if value is none else value
```
Проверяйте отсутствие через `is none` или `is not none`. Ноль, false и пустые коллекции являются отдельными значениями.
