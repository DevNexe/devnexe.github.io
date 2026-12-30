# Числа и строки

Записывайте целые и десятичные вещественные числа напрямую. Строки в двойных кавычках поддерживают экранирование, а строки с префиксом f подставляют выражения в фигурных скобках.

```nox
count = 12
price = 2.5
total = count * price
display(f"Total: {total}")
display("line one\nline two")
```
## Преобразование
```nox
number = int("42")
text = str(number)
decimal = float("3.5")
```
Используйте `type(value)` для получения типа и `istype(value, type_name)` для проверки.
