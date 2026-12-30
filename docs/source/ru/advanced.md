# Расширенные возможности

Nox предоставляет константы, перечисления, включения, замыкания, генераторы и взаимодействие с нативным кодом. Эти возможности дополняют обычные выражения и функции.

## Константы и перечисления
```nox
const LIMIT = 5
enum Color:
    RED
    GREEN
    BLUE = 5
display(Color.RED, Color.GREEN, Color.BLUE)
```
Const запрещает повторное присваивание имени. Значения enum начинаются с нуля и увеличиваются после явно заданного целого значения.
## Включения
```nox
squares = [n ** 2 for n in range(5) if n % 2 == 0]
lookup = {n: n ** 2 for n in range(3)}
unique = {n % 3 for n in range(5)}
values = (n + 1 for n in range(3))
display(squares, lookup, unique, list(values))
```
Включения списков, множеств и словарей поддерживают фильтры и несколько for. Выражения-генераторы сейчас собирают значения перед возвратом итератора.
## Область видимости и генераторы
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
Используйте `nonlocal` для изменения имени во внешней функции, а `global` — на уровне модуля. Функции с `yield` собирают значения при вызове и возвращают итератор.
## Операторы и выражения
Арифметика поддерживает `+`, `-`, `*`, `/`, `//`, `%` и `**`. Сравнения включают `==`, `!=`, `<`, `<=`, `>`, `>=`, `in`, `not in`, `is` и `is not`. Побитовые операторы — `&`, `|`, `^`, `<<` и `>>`.
```nox
value = none
fallback = 10 if value is none else value
label = "even" if fallback % 2 == 0 else "odd"
display(label)
```
Составное присваивание обновляет именованную переменную, например `count += 1`. В выражениях присваивания используется `:=`.
## Нативный интерфейс
`clib.load(path)` загружает разделяемую библиотеку или заголовок с описанием функций. Функции доступны по имени; `clib.call(lib, name, *args)` вызывает функцию явно. При разборе заголовка типы C сопоставляются нативным типам. `compiler.compile` собирает библиотеку из C или C++ при наличии компилятора.
Для памяти доступны `clib.buffer`, `pointer`, `ref`, `cast`, `deref`, `set_ref`, типизированные массивы и константы типов C. `clib.callback` создаёт нативный обратный вызов. Соблюдайте ABI, типы аргументов и правила владения памятью. Храните буферы и callbacks, пока нативный код ими пользуется.

## Нативные буферы и callbacks
`clib.buffer(size_or_data)` владеет изменяемой памятью. Методы `read(size=none, offset=0)` и `write(data, offset=0)` проверяют границы. `close()` освобождает буфер, `address` возвращает адрес. `clib.bytes_buffer(data)` создаёт буфер из байтов.
```nox
connect clib
with clib.buffer(8) as buf:
    buf.write("Hello")
    display(buf.read(5))
```
`clib.int_ref`, `uint_ref`, `float_ref` и `double_ref` создают ссылки на скалярные значения. Для указателей доступны `pointer`, `ref`, `cast`, `deref` и `set_ref`. Массивы создают `int_array`, `uint_array`, `float_array` и `byte_array`.
`c_string`, `c_string_array`, `string_buffer` и `buffer_text` помогают передавать текст. `copy_bytes(pointer, size)` копирует нативные байты. Среди констант типов есть `c_int`, `c_uint`, `c_float`, `c_double`, `c_char_p`, `c_void_p` и целочисленные типы фиксированной ширины.
`clib.callback(fn, restype=none, argtypes=none)` создаёт обратный вызов. Храните ссылку, пока нативный код может его вызывать. Ошибки сохраняются в `last_error` и доступны через `raise_error()`. `clib.handle(value, destructor, owner=none)` связывает ресурс с функцией освобождения.
При загрузке заголовка example.h ищется одноимённая библиотека, а объявления функций задают сигнатуры. Прямая загрузка библиотеки не определяет сигнатуры. Неверные нативные сигнатуры или указатели на освобождённую память могут аварийно завершить процесс.


## Командная строка
`nox --version` выводит версию, а `nox info` показывает расположение среды, библиотек и кеша. `nox repl` открывает интерактивный режим. `nox file.nox` запускает файл.
```bash
nox init example --name example
nox example
nox fmt example
nox lint example
nox test example
```
`init` создаёт nox.toml и main.nox без перезаписи существующих файлов. `fmt` (псевдоним `format`) форматирует файлы на месте. `lint` проверяет синтаксис и возможные неопределённые имена. Обе команды принимают файлы или каталоги.
`test` запускает test_*.nox и *_test.nox в выбранном каталоге или явно указанные файлы. Тест проходит, если выполнение завершилось без ошибки; используйте assert для проверок.
## Байткод и диагностика
```bash
nox compile main.nox
nox dump main.noxc
nox profile main.nox
nox clean . --dry-run
nox clean .
```
Compile записывает .noxc и принимает необязательный путь результата. Dump создаёт читаемый .dump рядом с байткодом. Profile запускает код с профилировщиком. Clean удаляет каталоги __noxcache__; dry-run показывает их заранее.
При доступном исходном файле среда может перейти к исполнению AST для неподдерживаемого байткода. `--debug core` включает подробный журнал. `NOX_USE_BYTECODE=0` выбирает AST при запуске исходного кода.
## Пакеты и обслуживание
```bash
nox package install owner/repo
nox package list
nox package desc LibraryName
nox package update all
nox package certs update
nox upgrade --check
```
Команды package устанавливают, описывают, обновляют и удаляют библиотеки. Обновление сертификатов обновляет доверенный набор CA. Автономная сборка также предоставляет `nox upgrade` и `nox uninstall`; проверяйте подтверждение перед изменениями.
