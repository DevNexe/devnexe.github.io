# Blocks

A colon introduces a block. Indent its statements consistently; returning to a previous indentation level closes the block. Some constructs also accept a single inline statement.

```nox
if true:
    if 3 > 2:
        display("nested")
display("outside")
```
Use spaces consistently. The lexer expands tabs to four-column stops when measuring indentation.
