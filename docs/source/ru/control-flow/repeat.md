# Цикл repeat

Repeat с условием проверяет его перед каждой итерацией. Repeat times вычисляет число повторений тела.

```nox
count = 0
repeat count < 3:
    display(count)
    count += 1
repeat times 2:
    display("again")
```
Обе формы поддерживают `break`, `continue` и блок `else` цикла.
