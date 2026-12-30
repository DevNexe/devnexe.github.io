# Async and Await

Async define marks an asynchronous function. The current runtime executes its body when called and await unwraps the result. Use create_task for work on a background thread and gather to collect task results.

```nox
async define double(value):
    result value * 2

async define main():
    value = await double(4)
    display(value)

main()
```
`sleep(ms)` uses milliseconds. Tasks and threads require care when sharing mutable state; use `threads.Lock()` for synchronization.
