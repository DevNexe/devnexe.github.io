# Multiline Structures

Expressions inside parentheses, brackets and braces can span lines. Use commas between elements and a trailing comma where convenient.

```nox
config = {
    "host": "localhost",
    "ports": [
        8080,
        8081
    ]
}
display(config["host"], config["ports"])
```
Triple double quotes also allow multiline text.
```nox
message = """first line
second line"""
```

## String prefixes
An `f"..."` string evaluates expressions in braces. A `p"..."` string preserves backslash sequences, which is useful for paths. Use double quotes for string literals.
```nox
name = "Ada"
message = f"Hello, {name}"
folder = p"C:\data\projects"
display(message, folder)
```
The special display statement currently expects its arguments on one line. Ordinary function calls may span lines.
