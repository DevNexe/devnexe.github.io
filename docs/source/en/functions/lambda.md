# Lambda

A lambda creates an anonymous function with a single expression body. Its expression value is returned when called. A single parameter can also use arrow syntax.

```nox
double = lambda x: x * 2
square = x => x * x
display(double(4), square(5))
```
For multiple parameters use `lambda x, y: x + y`. Use define for a body containing statements.
