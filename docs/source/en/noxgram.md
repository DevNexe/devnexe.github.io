# NoxGram

NoxGram provides a Telegram bot with long polling, command and message handlers, filters, middleware and in-memory chat state. Keep the bot token in an environment variable.

## Start a bot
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
`bot.poll(interval_ms=700, timeout=20, max_batch=100)` repeatedly requests updates. The interval is in milliseconds and the Telegram long-poll timeout is in seconds. `send_message(chat_id, text)` returns the HTTP response.
## Handlers and filters
```nox
define echo(ctx):
    if ctx["text"] != none:
        ctx["bot"].send_message(ctx["chat_id"], ctx["text"])

bot.on_filter(NoxGram.filter_text_contains("hello"), echo)
bot.on_filter(NoxGram.filter_command("help"), echo)
```
`on_message(handler)` registers a general handler. Context contains `bot`, `update`, `message`, `text`, `chat_id`, `state`, `command` and `args`. Command names omit the slash and optional @bot suffix. Middleware registered with `use(fn)` runs before dispatch.
## State and errors
`state_set(chat_id, state)`, `state_get(chat_id)` and `state_clear(chat_id)` manage state in memory. Register `on_error(handler)` to receive a context with `bot`, `error` and `update`. State is lost when the process exits.

## Dispatch order
Middleware runs first with the context. Command handlers then run for matching slash commands, followed by matching filters and general message handlers. Middleware runs before command and args are populated. Messages identified as coming from bots are skipped.
Filter handler exceptions are currently caught by the filter loop. Errors that escape dispatch or occur during polling are sent to registered error handlers. Use a persistent store if chat state must survive a restart.
