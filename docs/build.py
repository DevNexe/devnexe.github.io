"""Build NoxDocs as static pages for GitHub Pages."""
from pathlib import Path
import html
import json
import os
import re
from markdown_it import MarkdownIt

ROOT = Path(__file__).resolve().parent
NAV = json.loads((ROOT / "navigation.json").read_text(encoding="utf-8"))
TEMPLATE = (ROOT / "templates/page.html").read_text(encoding="utf-8")
MARKDOWN = MarkdownIt("commonmark", {"html": False}).enable("table")

def esc(value):
    return html.escape(str(value), quote=True)

def relative(target, page):
    return os.path.relpath(target, page.parent).replace(os.sep, "/")

def output(lang, slug):
    return ROOT / lang / (slug + ".html")

def title_for(markdown):
    match = re.search(r"^#\s+(.+)", markdown, re.M)
    return match.group(1).strip() if match else "Nox"

def render(lang, entry, page, index, titles):
    slug = entry["slug"]
    entries = NAV[lang]
    markdown = (ROOT / "source" / lang / (slug + ".md")).read_text(encoding="utf-8")
    content = MARKDOWN.render(markdown)
    copy = "Копировать" if lang == "ru" else "Copy"
    content = content.replace("<pre><code", f'<div class="codeblock"><button class="copy" type="button">{copy}</button><pre><code').replace("</code></pre>", "</code></pre></div>")

    children = [e for e in entries if e["slug"].startswith(slug + "/") and "/" not in e["slug"][len(slug)+1:]]
    if slug == "overview":
        children = [e for e in entries if "/" not in e["slug"] and e["slug"] != "overview"]
        heading = "Разделы" if lang == "ru" else "Sections"
    else:
        heading = "Темы" if lang == "ru" else "Topics"
    if children:
        cards = "".join(f'<li><a href="{esc(relative(output(lang,e["slug"]),page))}">{esc(titles[e["slug"]])}</a></li>' for e in children)
        content += f'<h2>{heading}</h2><ul class="chapter-list">{cards}</ul>'

    nav = (ROOT / f"nav.{lang}.html").read_text(encoding="utf-8")
    def rewrite_link(match):
        route = match.group(1).strip("/")
        key = route or "overview"
        target = ROOT / "index.html" if key == "overview" and lang == "en" else output(lang, key)
        active = ' class="active" aria-current="page"' if key == slug else ""
        return f'<a href="{esc(relative(target,page))}"{active}>'
    nav = re.sub(r'<a href="([^"]+)">', rewrite_link, nav)
    nav = nav.replace('<span class="nav-toggle"></span>', '<span class="nav-toggle" role="button" tabindex="0" aria-expanded="false"></span>')

    other = "ru" if lang == "en" else "en"
    other_slug = slug if any(e["slug"] == slug for e in NAV[other]) else "overview"
    switch = esc(relative(output(other,other_slug),page))
    def pager(offset):
        pos = index + offset
        if not 0 <= pos < len(entries):
            return "", ""
        key = entries[pos]["slug"]
        return esc(relative(output(lang,key),page)), esc(titles[key])
    prev_href, prev_title = pager(-1)
    next_href, next_title = pager(1)
    if slug == "overview":
        prev_href, prev_title = "", ""
        next_href, next_title = esc(relative(output(lang,"getting-started"),page)), esc(titles["getting-started"])

    result = TEMPLATE.replace("<html>", f'<html lang="{lang}" data-root="{esc(relative(ROOT,page))}/">')
    result = result.replace('href="/icon.png"', f'href="{esc(relative(ROOT / "static/icon.png",page))}"')
    result = result.replace('src="/icon.png"', f'src="{esc(relative(ROOT / "static/icon.png",page))}"')
    docs_home = ROOT / "index.html" if lang == "en" else output("ru", "overview")
    result = result.replace('href="/"', f'href="{esc(relative(docs_home,page))}"')
    result = result.replace('href="/style.css"', f'href="{esc(relative(ROOT / "static/style.css",page))}"')
    result = result.replace('<script src="/wiki.js"></script>', f'<script src="{esc(relative(ROOT / ("static/search." + lang + ".js"),page))}"></script>\n    <script src="{esc(relative(ROOT / "static/docs.js",page))}"></script>')
    result = result.replace('aria-expanded="true"', 'aria-expanded="false"', 1)
    result = result.replace('id="lang-current">EN', f'id="lang-current">{lang.upper()}')
    result = result.replace('data-lang="en"', f'data-lang="en" data-href="{esc(relative(output("en",slug),page))}"')
    result = result.replace('data-lang="ru"', f'data-lang="ru" data-href="{esc(switch if lang == "en" else relative(output("ru",slug),page))}"')
    result = result.replace('class="lang-def-item lang-item"', 'class="lang-item"')
    if lang == "ru":
        result = result.replace('placeholder="Search in documentation..."', 'placeholder="Поиск в документации..."').replace('aria-label="Search in documentation"', 'aria-label="Поиск в документации"')
    values = {"title": esc(titles[slug]), "site_home": esc(relative(ROOT.parent / "index.html", page)),
              "docs_home": esc(relative(docs_home, page)),
              "doc_label": "Документация" if lang == "ru" else "Documentation",
              "nav": nav, "content": content, "prev_href": prev_href, "prev_title": prev_title,
              "next_href": next_href, "next_title": next_title, "search_index": "[]"}
    return re.sub(r"\{\{(\w+)\}\}", lambda m: values.get(m.group(1),m.group(0)), result)

def build():
    for lang in ("en", "ru"):
        entries = NAV[lang]
        titles = {e["slug"]: title_for((ROOT / "source" / lang / (e["slug"] + ".md")).read_text(encoding="utf-8")) for e in entries}
        search = []
        for i, entry in enumerate(entries):
            slug = entry["slug"]
            page = output(lang,slug)
            page.parent.mkdir(parents=True,exist_ok=True)
            page.write_text(render(lang,entry,page,i,titles),encoding="utf-8")
            search.append({"title": titles[slug], "path": f"{lang}/{slug}.html",
                           "content": (ROOT / "source" / lang / (slug + ".md")).read_text(encoding="utf-8")})
        data = json.dumps(search,ensure_ascii=True).replace("<","\\u003c")
        (ROOT / "static" / f"search.{lang}.js").write_text("window.NOX_SEARCH = " + data + ";\n",encoding="utf-8")
        if lang == "en":
            overview = next(e for e in entries if e["slug"] == "overview")
            (ROOT / "index.html").write_text(render(lang,overview,ROOT / "index.html",entries.index(overview),titles),encoding="utf-8")
    print("Built NoxDocs.")

if __name__ == "__main__":
    build()

