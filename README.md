# Nox Website

A static website for the Nox project, built with HTML, CSS, and JavaScript. It has no build step or server-side dependencies and can be published with GitHub Pages.

Maintained by [@DevNexe](https://github.com/DevNexe). See the [Nox project](https://github.com/DevNexe/Nox).

## Publish with GitHub Pages

1. Add the website files to the repository you want to use for the site.
2. Open **Settings → Pages** on GitHub.
3. Under **Build and deployment**, select **GitHub Actions**.
4. Push your changes to the `main` branch, or manually run **Deploy static site to GitHub Pages** from the **Actions** tab.

The workflow at `.github/workflows/pages.yml` publishes the repository root. After a successful run, the site address appears in **Settings → Pages**.

Styles, JavaScript files, the icon, and fonts are stored in `static/`. Their relative paths also work on GitHub Pages project URLs such as `username.github.io/repository/`.

## Nox documentation

Documentation is written in Markdown in `docs/source/en/` and `docs/source/ru/`. Edit the corresponding `.md` files to update a chapter. Page titles and navigation order are defined in `docs/navigation.json`. New pages need an entry there in each available language and a matching Markdown file.

GitHub Actions builds the static HTML during deployment. To preview locally, run

```powershell
python -m pip install -r docs/requirements.txt
python docs/build.py
python -m http.server 8000
```

Open http://localhost:8000/docs/. Generated HTML is stored in `docs/en/`, `docs/ru/` and `docs/index.html`. The search indexes are generated in `docs/static/`.
