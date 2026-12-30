# Functions

Functions are first-class values defined with define. Parameters can have defaults, annotations, positional or keyword arguments. Functions can return values with result, capture outer variables and be passed to other functions.

Use `lambda` for a single expression and `define` for a block. A function may return another function to retain its enclosing scope. Decorators use @ above a definition; asynchronous definitions use `async define`.
