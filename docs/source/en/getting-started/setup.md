# Setup

Use the standalone Nox executable for normal development. Add its directory to PATH so the command is available from any terminal.

## Verify installation
```bash
nox --version
nox info
```
## Run code
```bash
nox hello.nox
nox hello.nox
nox repl
```
Nox accepts a file or project directory as its argument.
## Project tools
```bash
nox init my-project
nox fmt my-project
nox lint my-project
nox test my-project
```
Formatting changes files in place. Review changes before committing them.
