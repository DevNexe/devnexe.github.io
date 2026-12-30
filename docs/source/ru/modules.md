# Модули

Используйте connect для загрузки модуля, а from … connect для выбора имён. As задаёт псевдоним. При первом подключении модуль выполняется и кешируется на время запуска.

```nox
connect math
connect json as codec
from math connect sqrt
display(sqrt(9), codec.encode({"pi": math.pi}))
```
## Поиск модулей
Сначала Nox проверяет встроенные модули и кеш. Затем ищет `name.nox` или `name/__init__.nox` рядом с текущим модулем, после этого — в каталоге Libraries. Метаданные библиотеки могут задавать входной файл, иначе проверяются имя библиотеки и main.nox.
Относительные подключения используют точки для выбора текущего или родительского каталога.
## Команды пакетов
```bash
nox package list
nox package install owner/repository
nox package description LibraryName
nox package update LibraryName
nox package remove LibraryName
```
Установка принимает имя репозитория GitHub или URL. Без аргументов она читает зависимости из nox.toml. Для обновления доступны `all` и необязательный `--source owner/repository`.
