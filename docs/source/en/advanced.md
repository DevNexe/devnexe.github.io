# Advanced Features

Nox provides constants, enums, comprehensions, closures, generators and native interoperability. These features build on ordinary expressions and functions.

## Constants and enums
```nox
const LIMIT = 5
enum Color:
    RED
    GREEN
    BLUE = 5
display(Color.RED, Color.GREEN, Color.BLUE)
```
Const prevents reassignment of the name. Enum values start at zero and increment after an explicit integer value.
## Comprehensions
```nox
squares = [n ** 2 for n in range(5) if n % 2 == 0]
lookup = {n: n ** 2 for n in range(3)}
unique = {n % 3 for n in range(5)}
values = (n + 1 for n in range(3))
display(squares, lookup, unique, list(values))
```
List, set and dictionary comprehensions support filters and multiple for clauses. Generator expressions currently collect values before returning an iterator.
## Scope and generators
```nox
define counter():
    count = 0
    define step():
        nonlocal count
        count += 1
        result count
    result step

next_count = counter()
display(next_count(), next_count())

define numbers():
    yield 1
    yield 2
display(list(numbers()))
```
Use `nonlocal` to rebind a name in an enclosing scope and `global` for a module-level name. Functions with `yield` collect their values during the call and return an iterator.
## Operators and expressions
Arithmetic supports `+`, `-`, `*`, `/`, `//`, `%` and `**`. Comparisons include `==`, `!=`, `<`, `<=`, `>`, `>=`, `in`, `not in`, `is` and `is not`. Bitwise operators are `&`, `|`, `^`, `<<` and `>>`.
```nox
value = none
fallback = 10 if value is none else value
label = "even" if fallback % 2 == 0 else "odd"
display(label)
```
Compound assignments update a named variable, for example `count += 1`. Assignment expressions use `:=`.
## Native interface
`clib.load(path)` loads a shared library or a header describing native functions. A loaded library exposes functions by name; `clib.call(lib, name, *args)` calls one explicitly. Header parsing maps C types to native types. `compiler.compile` can build a shared library from C or C++ when a compiler is available.
Use `clib.buffer`, `pointer`, `ref`, `cast`, `deref`, `set_ref`, typed arrays and C type constants to represent memory. `clib.callback` creates a callable native callback. Match the ABI, argument types and ownership rules of the library. Keep buffers and callbacks alive while native code uses them.

## Native buffers and callbacks
`clib.buffer(size_or_data)` owns mutable memory. Its `read(size=none, offset=0)` and `write(data, offset=0)` methods check bounds. `close()` releases the buffer; `address` exposes its address. `clib.bytes_buffer(data)` creates a buffer from bytes.
```nox
connect clib
with clib.buffer(8) as buf:
    buf.write("Hello")
    display(buf.read(5))
```
`clib.int_ref`, `uint_ref`, `float_ref` and `double_ref` create scalar references. Use `pointer`, `ref`, `cast`, `deref` and `set_ref` for pointer operations. Typed array helpers include `int_array`, `uint_array`, `float_array` and `byte_array`.
`c_string`, `c_string_array`, `string_buffer` and `buffer_text` help pass text. `copy_bytes(pointer, size)` copies native bytes. Type constants include `c_int`, `c_uint`, `c_float`, `c_double`, `c_char_p`, `c_void_p` and fixed-width integer types.
`clib.callback(fn, restype=none, argtypes=none)` creates a callback. Keep a reference until native code stops calling it. Callback errors are captured; inspect `last_error` or call `raise_error()`. `clib.handle(value, destructor, owner=none)` associates a resource with a destructor.
Loading a header named example.h looks for a matching shared library and reads function declarations to set signatures. Direct library loading does not infer signatures. Incorrect native signatures or expired pointers can crash the process.


## Command line
`nox --version` prints the version and `nox info` reports runtime, library and cache locations. `nox repl` opens the interactive prompt. `nox file.nox` runs a file.
```bash
nox init example --name example
nox example
nox fmt example
nox lint example
nox test example
```
`init` creates nox.toml and main.nox without overwriting existing files. `fmt` (alias `format`) reformats files in place. `lint` checks syntax and reports possibly undefined names. Both accept files or directories.
`test` runs test_*.nox and *_test.nox in the selected directory or explicitly named files. A test file passes when execution finishes without an error; use assert for checks.
## Bytecode and diagnostics
```bash
nox compile main.nox
nox dump main.noxc
nox profile main.nox
nox clean . --dry-run
nox clean .
```
Compile writes a .noxc file and accepts an optional output path. Dump writes a readable .dump file next to the bytecode. Profile runs code under the profiler. Clean removes __noxcache__ directories; use dry-run to preview them.
The runtime can fall back to AST execution for unsupported bytecode features when source is available. `--debug core` enables detailed runtime logs. `NOX_USE_BYTECODE=0` selects the AST path for source execution.
## Packages and maintenance
```bash
nox package install owner/repo
nox package list
nox package desc LibraryName
nox package update all
nox package certs update
nox upgrade --check
```
Package commands install, describe, update and remove libraries. Certificate update refreshes the trusted CA bundle. Standalone builds also provide `nox upgrade` and `nox uninstall`; review the confirmation before applying changes.
