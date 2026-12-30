# Syntax

Nox uses line-oriented statements and indentation to group blocks. Identifiers may contain letters, digits and underscores and cannot begin with a digit. Keywords are case-sensitive. A # begins a comment outside a string.

Assign values with `=`. Named variables also support compound assignments such as `+=`, `-=`, `*=`, `/=`, `//=`, `%=` and `**=`. Use `const name = value` to prevent rebinding. A comma-separated assignment can unpack a sequence.

## Expressions
Arithmetic includes `+`, `-`, `*`, `/`, `//`, `%` and `**`. Comparisons use `==`, `!=`, `<`, `<=`, `>`, `>=`, `in`, `not in`, `is` and `is not`. Combine conditions with `and`, `or` and `not`. Bitwise operators are `&`, `|`, `^`, `<<` and `>>`.
```nox
first, *rest = [1, 2, 3]
count = 0
count += 1
label = "positive" if count > 0 else "other"
display(first, rest, label)
```
Use parentheses to make precedence explicit. `??` is parsed as coalescing, but the current bytecode execution path can reject it. Prefer an explicit conditional expression for portable code. `:=` assigns a name within an expression.
