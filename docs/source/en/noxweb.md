# NoxWeb

NoxWeb builds HTTP applications with routes, blueprints, static files and templates. Connect the installed library with connect NoxWeb. The app uses the runtime HTTP server.

## Application
```nox
connect NoxWeb
app = NoxWeb.web()

@app.get("/")
define home(req):
    result NoxWeb.html("<h1>Hello</h1>")

app.run(8080)
```
Routes can also be registered with `app.get(path, handler)`. The app supports `route`, `get`, `post`, `put`, `patch`, `delete`, `head` and `options`. The request provides method, path, query, params, headers, body and json.
## Responses and templates
`NoxWeb.text(body, status=200)`, `html`, `json`, `response(body, status, headers)`, `not_found` and `redirect` construct responses. `app.templates(path)` sets the template directory. `render_template(name, data)` replaces {{key}} placeholders with supplied strings; escape untrusted HTML before insertion.
```nox
app.static("static")
app.templates("templates")
@app.get("/about")
define about(req):
    result NoxWeb.render_template("about.html", {"name": "Nox"})
```
## Blueprints and server
```nox
bp = NoxWeb.blueprint()
@bp.get("/ping")
define ping(req):
    result "pong"
app.register(bp, "/api")
```
Register a blueprint with an optional prefix. `app.log(false)` disables request logging. `app.run(port=8080, https=false, certfile=none, keyfile=none)` starts the server. HTTPS requires both certificate and key files. Relative static and template paths resolve from the directory containing the running code or the root passed to `web(root)`.

## Request routing
Use angle brackets for a path segment parameter. The server matches the HTTP method and number of path segments, then puts captured values in `req.params`. Query parameters are in `req.query`; repeated values are returned as a list. `req.body` is decoded text and `req.json` is the parsed JSON body or none.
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
The HTTP server dispatches requests on threads. The current runtime shares interpreter state across handlers, so simultaneous requests can interfere with one another. Avoid relying on concurrent handler execution until the runtime provides isolation.
