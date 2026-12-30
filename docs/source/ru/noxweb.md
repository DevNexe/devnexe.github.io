# NoxWeb

NoxWeb создаёт HTTP-приложения с маршрутами, blueprint, статическими файлами и шаблонами. Подключите установленную библиотеку через connect NoxWeb. Приложение использует HTTP-сервер среды.

## Приложение
```nox
connect NoxWeb
app = NoxWeb.web()

@app.get("/")
define home(req):
    result NoxWeb.html("<h1>Hello</h1>")

app.run(8080)
```
Маршрут можно зарегистрировать через `app.get(path, handler)`. Доступны `route`, `get`, `post`, `put`, `patch`, `delete`, `head` и `options`. Запрос содержит method, path, query, params, headers, body и json.
## Ответы и шаблоны
`NoxWeb.text(body, status=200)`, `html`, `json`, `response(body, status, headers)`, `not_found` и `redirect` создают ответы. `app.templates(path)` задаёт каталог шаблонов. `render_template(name, data)` заменяет {{key}} переданными строками; экранируйте недоверенный HTML.
```nox
app.static("static")
app.templates("templates")
@app.get("/about")
define about(req):
    result NoxWeb.render_template("about.html", {"name": "Nox"})
```
## Группы маршрутов и сервер
```nox
bp = NoxWeb.blueprint()
@bp.get("/ping")
define ping(req):
    result "pong"
app.register(bp, "/api")
```
Регистрируйте blueprint с необязательным префиксом. `app.log(false)` отключает журнал запросов. `app.run(port=8080, https=false, certfile=none, keyfile=none)` запускает сервер. Для HTTPS нужны сертификат и ключ. Относительные пути статических файлов и шаблонов считаются от каталога программы или корня, переданного в `web(root)`.

## Маршрутизация запросов
Используйте угловые скобки для параметра сегмента пути. Сервер сопоставляет HTTP-метод и число сегментов, затем помещает значения в `req.params`. Параметры запроса находятся в `req.query`, повторяющиеся значения возвращаются списком. `req.body` содержит текст, а `req.json` — разобранный JSON или none.
```nox
connect NoxWeb
app = NoxWeb.web()

@app.get("/users/<id>")
define user(req):
    return_id = req.params["id"]
    result NoxWeb.json({"id": return_id})

@app.post("/items")
define create_item(req):
    result NoxWeb.json(req.json, 201)

app.run(8080)
```
HTTP-сервер обрабатывает запросы в потоках. Текущая среда разделяет состояние интерпретатора между обработчиками, поэтому одновременные запросы могут мешать друг другу. Не полагайтесь на параллельное выполнение обработчиков до появления изоляции в среде.
