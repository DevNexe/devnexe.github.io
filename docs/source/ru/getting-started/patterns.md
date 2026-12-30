# Типовые приёмы

Разделяйте ввод, обработку и вывод небольшими функциями. Коллекции можно создавать литералами или включениями.

```nox
define even_numbers(values):
    result [n for n in values if n % 2 == 0]

values = [1, 2, 3, 4]
display(even_numbers(values))
```
## Обработка отсутствующих данных
```nox
settings = {"name": "Nox"}
name = settings.get("name")
if name is none:
    name = "guest"
display(name)
```
Явная проверка сохраняет пустые строки и нулевые значения.
