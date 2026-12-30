# Декораторы

Декоратор получает функцию и возвращает замену. Разместите @expression перед define. Несколько декораторов применяются от ближайшего к функции к внешнему.

```nox
define logged(fn):
    define wrapped(value):
        display("calling")
        result fn(value)
    result wrapped

@logged
define double(value):
    result value * 2

display(double(3))
```
