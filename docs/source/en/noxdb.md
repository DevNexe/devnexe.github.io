# NoxDB

NoxDB exposes SQLite through a native bridge loaded with clib. The bundled native runtime targets Windows x64. Open a file database or use :memory: for a temporary in-memory database.

## Connections and queries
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
`open(path, timeout=5)` resolves relative paths from the directory containing the running code. Timeout is the SQLite busy timeout in seconds. Pass a list for `?` placeholders or a dictionary for named placeholders. SQLite binds the values.
## Cursors and rows
Connections provide `cursor`, `execute`, `executemany`, `executescript`, `commit`, `rollback` and `close`. Cursors provide `execute`, `executemany`, `fetchone`, `fetchmany`, `fetchall` and `close`. Inspect `description`, `rowcount`, `lastrowid` and `arraysize`. `fetchone()` returns none at the end.
Rows are tuples by default. Set `db.row_factory = NoxDB.Row` for index and column-name access or `NoxDB.dict_row` for dictionaries before creating cursors.
## Transactions and errors
```nox
db = NoxDB.open(":memory:")
with db as connection:
    connection.execute("CREATE TABLE items (id INTEGER)")
    connection.executemany("INSERT INTO items VALUES (?)", [(1,), (2,)])
db.close()
```
The connection context commits on success and rolls back on error. Close it separately. Executemany starts a transaction if none is active. `in_transaction` and `total_changes` expose connection state. Errors include `Error`, `DatabaseError`, `InterfaceError`, `IntegrityError`, `OperationalError`, `ProgrammingError`, `DataError`, `InternalError` and `NotSupportedError`.
Metadata is available as `apilevel`, `threadsafety`, `paramstyle`, `sqlite_version` and `sqlite_version_info`.
