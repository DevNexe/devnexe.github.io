# Возврат none

Result немедленно возвращает управление вызывающему коду. Без выражения или при достижении конца функции возвращается none.

```nox
define first_or_none(items):
    if len(items) == 0:
        result none
    result items[0]

display(first_or_none([]))
```
Проверяйте через `is none`, если ноль или пустая коллекция являются допустимым результатом.
