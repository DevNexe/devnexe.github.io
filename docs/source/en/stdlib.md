# Standard Library

The runtime supplies built-in functions and modules for common tasks. Connect a module with connect; fs, string, network, regex and collections are also available directly. File and network operations may raise errors, so handle failures at the boundary of your program.

## Built-ins
`display(...)` prints values and `input(prompt)` reads a line. `len` and `length` count elements. `range`, `enumerate`, `zip`, `iter` and `next` support iteration. `sort`, `sum`, `min`, `max`, `any` and `all` operate on collections.
`int`, `float`, `str`, `bool`, `list`, `tuple`, `dict`, `set`, `bytes`, `bytearray` and `memoryview` construct or convert values. `type` and `istype` inspect them. `argv` contains arguments passed to the code.
## Files and paths
```nox
fs.write("hello.txt", "Hello")
display(fs.read("hello.txt"))
display(fs.exists("hello.txt"), fs.script_dir())
```
`fs.read` and `fs.write` use UTF-8. `read_bytes` and `write_bytes` handle binary data. `mkdir(path, parents=true, exist_ok=true)`, `remove(path)` and `listdir(path=".")` manage files and directories. `fs.path` returns a path object. Relative fs paths are resolved by the runtime; use `fs.script_dir()` to locate the directory containing the running code.
`os.cwd()` and `os.listdir(path=".")` use the process working directory. `path.join(*parts)`, `basename`, `dirname` and `exists` provide path helpers.
## Text, data and patterns
`string.split(text, sep)`, `join(items, sep="")`, `lower`, `upper`, `replace` and `startswith` operate on text. `json.encode` serializes values and `json.decode` parses JSON. `regex` provides `findall`, `search`, `match`, `sub`, `split` and `compile`.
```nox
connect json
display(json.decode(json.encode({"count": 3})))
display(regex.findall("[0-9]+", "a12 b34"))
```
## Numbers and time
`math` exports `abs`, `min`, `max`, `floor`, `ceil`, `sqrt`, `pow`, `sin`, `cos`, `tan` and `pi`. `random` exports `random`, `randint`, `choice` and in-place `shuffle`. `datetime.now()` and `today()` return ISO strings. `time.now()` returns epoch milliseconds and `time.sleep(ms)` returns an awaitable result.
## HTTP
`network.request(method, url, ...)` accepts `params`, `headers`, `cookies`, `data`, `json_data`, `timeout` in seconds, `allow_redirects` and `verify`. Convenience methods are `get`, `post`, `put`, `patch`, `delete`, `head` and `options`. HTTP error responses retain their status; transport failures may raise exceptions.
```nox
resp = network.get("https://example.com", timeout=10)
if resp.ok:
    display(resp.text)
```
Responses expose `status_code`, `status`, `ok`, `text`, `content`, `headers`, `url`, `reason`, `json()` and `raise_for_status()`. `network.Session()` retains cookies across requests; close it when finished. `network.serve` is the HTTP server primitive used by NoxWeb.
## Environment and processes
`dotenv.load_dotenv` loads variables from a file, `dotenv_values` returns a mapping, and `get`, `set`, `has` access the environment. `collections.count` counts values; `Counter` and the Mapping, MutableMapping, Sequence and MutableSequence traits are available.
```nox
connect process
p = process.run("nox", "--version")
code = p.wait()
display(code, p.output())
```
`process.run(executable, *args)` passes arguments directly. `process.shell(command)` invokes the system shell; never concatenate untrusted input into a shell command. Process objects provide `output()`, `alive()`, `stop()`, `kill()` and `wait()`.
## Terminal and concurrency
`richtext` provides `style`, `color`, `bold`, `dim`, `italic`, `underline`, `strip` and `colors` for ANSI text. `threads.Thread(fn, *args)` creates a thread wrapper; call `start()` and `join()`. `threads.Lock()` provides `acquire()` and `release()`. Async aliases include `asyncio`, `Async` and `asyncIO` with `create_task`, `gather`, `run` and `sleep`.
## Native code
`compiler.compile(source_path, output_path=none, is_cpp=false)` builds a shared library using an available C or C++ compiler. `clib.load` loads a library or header description. `clib.call` invokes a named function. See the native interface section in Advanced for memory considerations.

## Collection operations
Lists provide methods such as `append`, `extend`, `insert`, `pop`, `remove`, `reverse` and `sort`. Dictionaries provide `get`, `keys`, `values`, `items`, `update` and `pop`. Sets support `add`, `discard`, `union` and `intersection`. String methods include `split`, `join`, `replace`, `lower`, `upper`, `strip` and `find`; Nox also provides `trim`, `contains`, `starts_with` and `ends_with`.
```nox
items = [3, 1, 2]
items.sort()
record = {"name": "Ada"}
display(record.get("missing", none), items)
```
## File handles and environment
`open(path, mode="r")` returns a UTF-8 text file object. Use `with open(...) as file` to close it automatically. Modes `r`, `w` and `a` select reading, writing and appending. Use `fs.read_bytes` and `fs.write_bytes` for binary data. `dotenv.load_dotenv(path=".env", override=false)` loads environment values; `dotenv.get(key, default=none)` reads them.
## HTTP example
```nox
session = network.Session()
try:
    response = session.post("https://example.com/api", json_data={"name": "Ada"}, timeout=10)
    display(response.status_code)
finally:
    session.close()
```
Use `json_data` for JSON bodies and `data` for raw text, bytes or form dictionaries. Check `ok` or call `raise_for_status()` before consuming a response. Disabling TLS verification weakens connection security.
## Tasks and threads
```nox
define work(n):
    result n * n

task = create_task(work, 5)
results = run_async(gather([task]))
display(results)
```
`create_task` starts a callable on a background thread. A task provides `done()` and `result(timeout_ms=none)`. A thread created by `threads.Thread` provides `start()`, `join(timeout_ms=none)` and `is_alive()`. Protect shared mutable state with a lock and release it in finally.
