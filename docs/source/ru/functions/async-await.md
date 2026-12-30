# Async и await

Async define отмечает асинхронную функцию. Текущая среда выполняет тело при вызове, а await извлекает результат. Для работы в фоновом потоке используйте create_task, для получения результатов — gather.

```nox
async define double(value):
    result value * 2

async define main():
    value = await double(4)
    display(value)

main()
```
`sleep(ms)` принимает миллисекунды. При совместном доступе к изменяемым данным используйте `threads.Lock()`.
