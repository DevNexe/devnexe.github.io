# Repeat

Repeat condition tests a condition before each iteration. Repeat times evaluates a count and repeats the body that many times.

```nox
count = 0
repeat count < 3:
    display(count)
    count += 1
repeat times 2:
    display("again")
```
Both forms support `break`, `continue` and a loop `else` block.
