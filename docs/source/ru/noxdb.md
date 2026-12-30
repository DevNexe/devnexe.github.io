# NoxDB

NoxDB предоставляет SQLite через нативный мост, загружаемый с помощью clib. В комплекте находится нативная среда для Windows x64. Откройте файл базы или используйте :memory: для временной базы в памяти.

## Соединения и запросы
```nox
connect NoxDB
db = NoxDB.open(":memory:")
db.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)")
db.execute("INSERT INTO users (name) VALUES (?)", ["Ada"])
db.commit()
cursor = db.execute("SELECT id, name FROM users WHERE name = :name", {"name": "Ada"})
display(cursor.fetchone())
cursor.close()
db.close()
```
`open(path, timeout=5)` разрешает относительные пути от каталога программы. Таймаут ожидания SQLite задаётся в секундах. Передавайте список для `?` или словарь для именованных параметров. Значения связывает SQLite.
## Курсоры и строки
Соединение имеет `cursor`, `execute`, `executemany`, `executescript`, `commit`, `rollback` и `close`. Курсоры имеют `execute`, `executemany`, `fetchone`, `fetchmany`, `fetchall` и `close`. Доступны `description`, `rowcount`, `lastrowid` и `arraysize`. В конце `fetchone()` возвращает none.
По умолчанию строки являются кортежами. Перед созданием курсоров задайте `db.row_factory = NoxDB.Row` для доступа по индексу и имени или `NoxDB.dict_row` для словарей.
## Транзакции и ошибки
```nox
db = NoxDB.open(":memory:")
with db as connection:
    connection.execute("CREATE TABLE items (id INTEGER)")
    connection.executemany("INSERT INTO items VALUES (?)", [(1,), (2,)])
db.close()
```
Контекст соединения фиксирует изменения при успехе и откатывает при ошибке. Закройте соединение отдельно. Executemany начинает транзакцию, если активной нет. `in_transaction` и `total_changes` показывают состояние. Ошибки включают `Error`, `DatabaseError`, `InterfaceError`, `IntegrityError`, `OperationalError`, `ProgrammingError`, `DataError`, `InternalError` и `NotSupportedError`.
Метаданные доступны через `apilevel`, `threadsafety`, `paramstyle`, `sqlite_version` и `sqlite_version_info`.
