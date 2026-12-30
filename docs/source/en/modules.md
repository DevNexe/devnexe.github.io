# Modules

Use connect to load a module and from ... connect to bind selected names. An optional as gives an alias. Modules execute on first load and are cached during a run.

```nox
connect math
connect json as codec
from math connect sqrt
display(sqrt(9), codec.encode({"pi": math.pi}))
```
## Resolution
Nox first checks built-in modules, then the module cache. For files it checks the current module directory for `name.nox` or `name/__init__.nox`, then the installed Libraries directory. Library metadata can specify an entry file; otherwise Nox checks the library name and main.nox.
Relative imports use leading dots to select the current or parent directory.
## Package commands
```bash
nox package list
nox package install owner/repository
nox package description LibraryName
nox package update LibraryName
nox package remove LibraryName
```
Install accepts a GitHub repository name or URL. Without arguments, install reads dependencies from nox.toml. Update accepts `all` and an optional `--source owner/repository`.
