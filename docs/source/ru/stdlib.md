# Стандартная библиотека

Среда предоставляет встроенные функции и модули для типовых задач. Подключайте модуль через connect; fs, string, network, regex и collections также доступны напрямую. Операции с файлами и сетью могут вызывать исключения.

## Встроенные функции
`display(...)` выводит значения, `input(prompt)` читает строку. `len` и `length` считают элементы. `range`, `enumerate`, `zip`, `iter` и `next` помогают при переборе. `sort`, `sum`, `min`, `max`, `any` и `all` работают с коллекциями.
`int`, `float`, `str`, `bool`, `list`, `tuple`, `dict`, `set`, `bytes`, `bytearray` и `memoryview` создают или преобразуют значения. `type` и `istype` проверяют типы. `argv` содержит аргументы программы.
## Файлы и пути
```nox
fs.write("hello.txt", "Hello")
display(fs.read("hello.txt"))
display(fs.exists("hello.txt"), fs.script_dir())
```
`fs.read` и `fs.write` используют UTF-8. `read_bytes` и `write_bytes` работают с байтами. `mkdir(path, parents=true, exist_ok=true)`, `remove(path)` и `listdir(path=".")` управляют файлами и каталогами. `fs.path` возвращает объект пути. Для каталога программы используйте `fs.script_dir()`.
`os.cwd()` и `os.listdir(path=".")` используют рабочий каталог процесса. `path.join(*parts)`, `basename`, `dirname` и `exists` помогают работать с путями.
## Текст, данные и шаблоны
`string.split(text, sep)`, `join(items, sep="")`, `lower`, `upper`, `replace` и `startswith` работают со строками. `json.encode` сериализует значения, `json.decode` разбирает JSON. В `regex` доступны `findall`, `search`, `match`, `sub`, `split` и `compile`.
```nox
connect json
display(json.decode(json.encode({"count": 3})))
display(regex.findall("[0-9]+", "a12 b34"))
```
## Числа и время
`math` содержит `abs`, `min`, `max`, `floor`, `ceil`, `sqrt`, `pow`, `sin`, `cos`, `tan` и `pi`. В `random` есть `random`, `randint`, `choice` и изменяющий список `shuffle`. `datetime.now()` и `today()` возвращают строки ISO. `time.now()` выдаёт миллисекунды от эпохи, `time.sleep(ms)` — асинхронный результат.
## HTTP-запросы
`network.request(method, url, ...)` принимает `params`, `headers`, `cookies`, `data`, `json_data`, `timeout` в секундах, `allow_redirects` и `verify`. Доступны сокращения `get`, `post`, `put`, `patch`, `delete`, `head` и `options`. HTTP-ошибки возвращаются в ответе, сетевые сбои могут вызывать исключения.
```nox
resp = network.get("https://example.com", timeout=10)
if resp.ok:
    display(resp.text)
```
Ответ содержит `status_code`, `status`, `ok`, `text`, `content`, `headers`, `url`, `reason`, `json()` и `raise_for_status()`. `network.Session()` сохраняет cookies между запросами; завершите работу через close. `network.serve` используется библиотекой NoxWeb.
## Окружение и процессы
`dotenv.load_dotenv` загружает переменные из файла, `dotenv_values` возвращает словарь, а `get`, `set`, `has` работают с окружением. `collections.count` считает элементы; доступны `Counter` и трейты Mapping, MutableMapping, Sequence, MutableSequence.
```nox
connect process
p = process.run("nox", "--version")
code = p.wait()
display(code, p.output())
```
`process.run(executable, *args)` передаёт аргументы напрямую. `process.shell(command)` запускает системную оболочку; не подставляйте в команду непроверенный ввод. Объект процесса имеет `output()`, `alive()`, `stop()`, `kill()` и `wait()`.
## Терминал и параллельность
`richtext` предоставляет `style`, `color`, `bold`, `dim`, `italic`, `underline`, `strip` и `colors` для ANSI-текста. `threads.Thread(fn, *args)` создаёт обёртку потока; вызовите `start()` и `join()`. `threads.Lock()` имеет `acquire()` и `release()`. Псевдонимы async-модуля — `asyncio`, `Async`, `asyncIO` с функциями `create_task`, `gather`, `run` и `sleep`.
## Нативный код
`compiler.compile(source_path, output_path=none, is_cpp=false)` собирает разделяемую библиотеку доступным компилятором C или C++. `clib.load` загружает библиотеку или описание в заголовке. `clib.call` вызывает функцию по имени. Особенности памяти описаны в разделе «Расширенные возможности».

## Операции с коллекциями
У списков есть `append`, `extend`, `insert`, `pop`, `remove`, `reverse` и `sort`. У словарей — `get`, `keys`, `values`, `items`, `update` и `pop`. Множества поддерживают `add`, `discard`, `union` и `intersection`. Строки имеют `split`, `join`, `replace`, `lower`, `upper`, `strip` и `find`; Nox также предоставляет `trim`, `contains`, `starts_with` и `ends_with`.
```nox
items = [3, 1, 2]
items.sort()
record = {"name": "Ada"}
display(record.get("missing", none), items)
```
## Файловые дескрипторы и окружение
`open(path, mode="r")` возвращает текстовый файловый объект UTF-8. Используйте `with open(...) as file` для автоматического закрытия. Режимы `r`, `w` и `a` задают чтение, запись, добавление. Для байтов используйте `fs.read_bytes` и `fs.write_bytes`. `dotenv.load_dotenv(path=".env", override=false)` загружает переменные окружения, `dotenv.get(key, default=none)` читает их.
## Пример HTTP
```nox
session = network.Session()
try:
    response = session.post("https://example.com/api", json_data={"name": "Ada"}, timeout=10)
    display(response.status_code)
finally:
    session.close()
```
Используйте `json_data` для JSON и `data` для текста, байтов или словаря формы. Проверьте `ok` или вызовите `raise_for_status()` перед обработкой ответа. Отключение проверки TLS ослабляет безопасность соединения.
## Задачи и потоки
```nox
define work(n):
    result n * n

task = create_task(work, 5)
results = run_async(gather([task]))
display(results)
```
`create_task` запускает функцию в фоновом потоке. Задача имеет `done()` и `result(timeout_ms=none)`. Поток из `threads.Thread` имеет `start()`, `join(timeout_ms=none)` и `is_alive()`. Защищайте общие изменяемые данные блокировкой и освобождайте её в finally.
