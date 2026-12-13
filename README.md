# Nox Website

A static website for the Nox project, built with HTML, CSS, and JavaScript. It has no build step or server-side dependencies and can be published with GitHub Pages.

Maintained by [@DevNexe](https://github.com/DevNexe). See the [Nox project](https://github.com/DevNexe/Nox).

## Publish with GitHub Pages

1. Add the website files to the repository you want to use for the site.
2. Open **Settings → Pages** on GitHub.
3. Under **Build and deployment**, select **GitHub Actions**.
4. Push your changes to the `main` branch, or manually run **Deploy static site to GitHub Pages** from the **Actions** tab.

The workflow at `.github/workflows/pages.yml` publishes the repository root. After a successful run, the site address appears in **Settings → Pages**.

Styles, scripts, the icon, and fonts are stored in `static/`. Their relative paths also work on GitHub Pages project URLs such as `username.github.io/repository/`.
