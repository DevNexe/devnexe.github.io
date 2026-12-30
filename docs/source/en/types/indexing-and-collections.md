# Indexing and Collections

Lists are mutable sequences, tuples are fixed sequences, dictionaries map keys to values and sets hold distinct elements. Empty braces create a dictionary; use set() for an empty set.

```nox
items = [10, 20]
items.append(30)
items[0] = 5
point = (2, 4)
x, y = point
record = {"name": "Ada"}
record["name"] = "Ann"
unique = {1, 2, 2}
display(items[0], record["name"], x, y, unique)
```
Indexing starts at zero. Iterate over a dictionary to visit its keys. Use `in` to test membership and `len` to count elements.
