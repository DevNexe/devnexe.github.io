# First Program

Create hello.nox in a text editor. Nox executes top-level statements in order; display writes values to the terminal.

## A complete program
```nox
define greet(name):
    result "Hello, " + name

display(greet("Nox"))
```
## Run it
```bash
nox hello.nox
```
The colon starts the function body. Indentation groups its statements; `result` returns a value to the caller.
