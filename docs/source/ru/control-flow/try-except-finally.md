# Try, except и finally

Помещайте операции с возможной ошибкой в try. Except может указывать тип исключения и связывать его через as. Finally выполняется после защищённого блока и обработчика, в том числе при передаче исключения дальше.

```nox
try:
    value = int("bad")
except ValueError as error:
    display(str(error))
finally:
    display("finished")
```
Используйте `raise ValueError("message")` для ошибки. Пустой `raise` повторно вызывает активное исключение. `assert condition, "message"` проверяет внутреннее предположение.
