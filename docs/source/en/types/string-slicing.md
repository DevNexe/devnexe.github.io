# String Slicing

A slice uses start:stop:step. The stop position is excluded. Omitted bounds use the ends of the string; negative indices count from the end.

```nox
text = "abcdef"
display(text[1:4])
display(text[:3], text[3:])
display(text[::2], text[::-1])
```
The same slice syntax works on lists and tuples. A zero step is invalid.
