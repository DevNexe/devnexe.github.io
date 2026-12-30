# Классы и типы

Классы объединяют методы и поля экземпляра. Вызов класса создаёт экземпляр, который инициализирует init или __init__. Первый параметр метода получает экземпляр. Классы могут наследоваться и реализовывать трейты.

## Классы и наследование
```nox
class Point:
    define init(self, x, y):
        self.x = x
        self.y = y

    define length_squared(self):
        result self.x ** 2 + self.y ** 2

class NamedPoint(Point):
    define label(self):
        result "point"

p = Point(3, 4)
display(p.length_squared())
```
Методы `__getitem__`, `__iter__`, `__len__`, `__add__` и `__eq__` задают поведение операций. Используйте `parent().method()` внутри метода для доступа к реализации первого родителя.
## Трейты
```nox
trait Printable:
    define label(self):
        pass

class Item:
    implement Printable
    define label(self):
        result "item"
```
При создании класса проверяется наличие методов, требуемых трейтом.
## Структуры
```nox
struct User:
    name: str
    age: int

user = User{name: "Ada", age: 20}
display(user.name)
```
Структуры объявляют именованные поля. В объявлении указываются имена типов; среда хранит имена объявленных полей.

## Специальные методы
Реализуйте `__len__` для len, `__getitem__` и `__setitem__` для индексов, `__iter__` для перебора и `__contains__` для проверки наличия. Арифметические методы включают `__add__`, `__sub__`, `__mul__`, `__truediv__`, `__floordiv__`, `__mod__` и `__pow__`. Для сравнений доступны `__eq__`, `__ne__`, `__lt__`, `__le__`, `__gt__` и `__ge__`.
```nox
class Basket:
    define init(self):
        self.items = []
    define add(self, value):
        self.items.append(value)
    define __len__(self):
        result len(self.items)
    define __getitem__(self, index):
        result self.items[index]

basket = Basket()
basket.add("apple")
display(len(basket), basket[0])
```
Класс может перечислять несколько родителей. Поиск методов идёт по родителям в порядке объявления. При создании класса проверяются имена методов трейта. Структуры задают фиксированный набор полей и создаются через `Name{field: value}`.
