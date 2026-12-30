# NoxGram

NoxGram предоставляет Telegram-бота с длительным опросом, обработчиками команд и сообщений, фильтрами, middleware и состоянием чатов в памяти. Храните токен бота в переменной окружения.

## Запуск бота
```nox
connect NoxGram
connect dotenv
token = dotenv.get("BOT_TOKEN")
bot = NoxGram.bot(token)

define start(ctx):
    ctx["bot"].send_message(ctx["chat_id"], "Hello!")

bot.command("start", start)
bot.poll()
```
`bot.poll(interval_ms=700, timeout=20, max_batch=100)` опрашивает обновления. Интервал задаётся в миллисекундах, таймаут Telegram — в секундах. `send_message(chat_id, text)` возвращает HTTP-ответ.
## Обработчики и фильтры
```nox
define echo(ctx):
    if ctx["text"] != none:
        ctx["bot"].send_message(ctx["chat_id"], ctx["text"])

bot.on_filter(NoxGram.filter_text_contains("hello"), echo)
bot.on_filter(NoxGram.filter_command("help"), echo)
```
`on_message(handler)` регистрирует общий обработчик. Контекст содержит `bot`, `update`, `message`, `text`, `chat_id`, `state`, `command` и `args`. Имя команды передаётся без слеша и суффикса @bot. Middleware через `use(fn)` выполняется до обработки.
## Состояние и ошибки
`state_set(chat_id, state)`, `state_get(chat_id)` и `state_clear(chat_id)` управляют состоянием в памяти. Через `on_error(handler)` зарегистрируйте обработчик контекста с полями `bot`, `error` и `update`. При завершении процесса состояние теряется.

## Порядок обработки
Сначала middleware получает контекст. Затем выполняются обработчики подходящих команд со слешем, подходящие фильтры и общие обработчики сообщений. Middleware вызывается до заполнения command и args. Сообщения от ботов пропускаются.
Исключения обработчиков фильтров сейчас перехватываются внутри цикла фильтров. Ошибки, вышедшие из обработки, и ошибки опроса передаются зарегистрированным обработчикам ошибок. Для сохранения состояния чатов после перезапуска используйте постоянное хранилище.
