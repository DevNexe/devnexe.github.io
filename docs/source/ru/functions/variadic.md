# Переменное число аргументов

Параметр с * собирает дополнительные позиционные аргументы, с ** — именованные. Отдельная * отмечает последующие параметры как доступные только по имени.

```nox
define total(*values):
    result sum(values)

define describe(name, **options):
    result (name, options)

numbers = [1, 2, 3]
display(total(*numbers))
display(describe("Ada", active=true))
```
При вызове `*values` раскрывает позиционные значения, а `**options` — словарь именованных аргументов.
