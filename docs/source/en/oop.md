# Classes and Types

Classes group methods and instance fields. Construct an instance by calling its class; init or __init__ initializes it. A method receives the instance as its first parameter. Classes may inherit from other classes and implement traits.

## Classes and inheritance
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
Methods such as `__getitem__`, `__iter__`, `__len__`, `__add__` and `__eq__` customize supported operations. Use `parent().method()` inside a method to access the first parent implementation.
## Traits
```nox
trait Printable:
    define label(self):
        pass

class Item:
    implement Printable
    define label(self):
        result "item"
```
Trait validation checks required method names when the class is created.
## Structs
```nox
struct User:
    name: str
    age: int

user = User{name: "Ada", age: 20}
display(user.name)
```
Structs declare named fields. Field type names are parsed in declarations; the runtime stores the declared field names.

## Special methods
Implement `__len__` for len, `__getitem__` and `__setitem__` for indexing, `__iter__` for iteration and `__contains__` for membership. Arithmetic hooks include `__add__`, `__sub__`, `__mul__`, `__truediv__`, `__floordiv__`, `__mod__` and `__pow__`. Comparison hooks include `__eq__`, `__ne__`, `__lt__`, `__le__`, `__gt__` and `__ge__`.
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
Classes can list multiple parents. Method lookup walks parents in declaration order. Traits validate required method names at class creation. Struct declarations create fixed sets of named fields and use `Name{field: value}` to construct values.
