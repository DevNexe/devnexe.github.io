# If и else

Блок if выполняется при истинном условии. Добавьте else if для следующих условий и else для запасной ветви. Условия проверяются по порядку.

```nox
score = 72
if score >= 90:
    display("excellent")
else if score >= 60:
    display("passed")
else:
    display("retry")
```
Объединяйте условия через `and`, `or` и `not`. Условное выражение имеет вид `a if condition else b`.
