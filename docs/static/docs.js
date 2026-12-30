(() => {
  const sidebar = document.querySelector('#docs-sidebar');
  const burger = document.querySelector('#topbar-burger');
  const mobile = matchMedia('(max-width: 767px)');
  let open = false;
  try { open = !mobile.matches && localStorage.getItem('sidebar-card-open') === '1'; } catch {}
  function setOpen(value, persist = true) {
    open = value;
    sidebar.classList.toggle('open', open);
    sidebar.inert = !open;
    document.documentElement.classList.toggle('sidebar-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close sidebar' : 'Open sidebar');
    if (persist && !mobile.matches) {
      try { localStorage.setItem('sidebar-card-open', open ? '1' : '0'); } catch {}
    }
  }
  setOpen(open, false);
  burger.addEventListener('click', () => setOpen(!open));
  document.querySelector('#sidebar-toggle')?.addEventListener('click', () => setOpen(!open));
  document.addEventListener('click', e => {
    if (open && !sidebar.contains(e.target) && !burger.contains(e.target)) setOpen(false);
  });
  mobile.addEventListener('change', () => setOpen(false, false));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && open) { setOpen(false); burger.focus(); }
  });
  function toggleGroup(toggle) {
    const group = toggle.closest('.nav-section-group');
    const items = group?.querySelector('.nav-items');
    if (!items) return;
    const next = !items.classList.contains('open');
    document.querySelectorAll('.nav-items.open').forEach(el => el.classList.remove('open'));
    document.querySelectorAll('.nav-toggle.is-open').forEach(el => {
      el.classList.remove('is-open'); el.setAttribute('aria-expanded', 'false');
    });
    items.classList.toggle('open', next);
    toggle.classList.toggle('is-open', next);
    toggle.setAttribute('aria-expanded', String(next));
  }
  document.querySelectorAll('.nav-section-group').forEach(group => {
    if (group.querySelector('.nav-items .active')) {
      group.querySelector('.nav-items').classList.add('open');
      const toggle = group.querySelector('.nav-toggle');
      toggle?.classList.add('is-open');
      toggle?.setAttribute('aria-expanded', 'true');
    }
  });
  document.addEventListener('click', e => {
    const toggle = e.target.closest('.nav-toggle');
    if (toggle) toggleGroup(toggle);
  });
  document.addEventListener('keydown', e => {
    const toggle = e.target.closest('.nav-toggle');
    if (toggle && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault(); toggleGroup(toggle);
    }
  });
  const lang = document.querySelector('#lang-switch');
  const trigger = document.querySelector('#lang-trigger');
  lang.querySelector('[data-lang="' + document.documentElement.lang + '"]')?.classList.add('active');
  trigger.addEventListener('click', e => {
    e.stopPropagation();
    const next = lang.classList.toggle('open');
    trigger.setAttribute('aria-expanded', String(next));
  });
  lang.querySelectorAll('[data-href]').forEach(item => {
    item.addEventListener('click', () => {
      try { localStorage.setItem('nox_lang', item.dataset.lang); } catch {}
      location.href = item.dataset.href;
    });
  });
  document.addEventListener('click', () => {
    lang.classList.remove('open'); trigger.setAttribute('aria-expanded', 'false');
  });
  document.querySelector('#theme-toggle').addEventListener('click', () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    if (next === 'light') root.dataset.theme = 'light'; else delete root.dataset.theme;
    try { localStorage.setItem('nox_theme', next); } catch {}
  });
  const input = document.querySelector('#docs-search-top');
  const popup = document.querySelector('#search-popup');
  const russian = document.documentElement.lang === 'ru';
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    popup.replaceChildren();
    popup.hidden = q.length < 2;
    if (popup.hidden) return;
    const matches = (window.NOX_SEARCH || []).map(entry => ({
      entry, score: (entry.title.toLowerCase().includes(q) ? 30 : 0) +
        (entry.content.toLowerCase().includes(q) ? 20 : 0)
    })).filter(m => m.score).sort((a,b) => b.score-a.score).slice(0,20);
    for (const {entry} of matches) {
      const link = document.createElement('a');
      link.className = 'search-item';
      link.href = new URL(document.documentElement.dataset.root + entry.path, location.href).href;
      const title = document.createElement('div');
      title.className = 'search-title'; title.textContent = entry.title;
      link.append(title);
      const pos = entry.content.toLowerCase().indexOf(q);
      if (pos >= 0) {
        const snippet = document.createElement('div');
        snippet.className = 'search-snippet';
        snippet.textContent = '…' + entry.content.slice(Math.max(0,pos-50),pos+110) + '…';
        link.append(snippet);
      }
      popup.append(link);
    }
    if (!matches.length) {
      const empty = document.createElement('div');
      empty.className = 'search-none'; empty.textContent = russian ? 'Нет результатов' : 'No results';
      popup.append(empty);
    }
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.topbar-search')) popup.hidden = true;
    const button = e.target.closest('.copy');
    if (!button) return;
    const code = button.closest('.codeblock')?.querySelector('code');
    if (!code || !navigator.clipboard) return;
    navigator.clipboard.writeText(code.textContent).then(() => {
      const old = button.textContent;
      button.textContent = russian ? 'Скопировано' : 'Copied';
      setTimeout(() => { button.textContent = old; }, 800);
    }).catch(() => {});
  });
  input.addEventListener('keydown', e => { if (e.key === 'Escape') popup.hidden = true; });
})();


function highlightCode(root) {
  const tokens = /"""[\s\S]*?"""|"(?:\\.|[^"\\])*"|#[^\n]*|\b(?:define|result|if|else|for|in|repeat|times|match|case|class|struct|trait|implement|connect|from|as|async|await|try|except|finally|raise|yield|const|enum|global|nonlocal|and|or|not|true|false|none|pass|break|continue)\b|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*(?=\s*\()/g;
  root.querySelectorAll(".codeblock pre code").forEach((code) => {
    const source = code.textContent;
    const fragment = document.createDocumentFragment();
    let end = 0;
    for (const match of source.matchAll(tokens)) {
      fragment.append(document.createTextNode(source.slice(end, match.index)));
      const span = document.createElement("span");
      const value = match[0];
      const kind = value.startsWith("#") ? "comment"
        : value.startsWith('"') ? "string"
        : /^\d/.test(value) ? "number"
        : /^(define|result|if|else|for|in|repeat|times|match|case|class|struct|trait|implement|connect|from|as|async|await|try|except|finally|raise|yield|const|enum|global|nonlocal|and|or|not|true|false|none|pass|break|continue)$/.test(value) ? "keyword"
        : "function";
      span.className = "syntax-" + kind;
      span.textContent = value;
      fragment.append(span);
      end = match.index + value.length;
    }
    fragment.append(document.createTextNode(source.slice(end)));
    code.replaceChildren(fragment);
  });
}


function decorateNavigation(root) {
  const ns = "http://www.w3.org/2000/svg";
  function arrow(direction) {
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "navigation-arrow");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", direction === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.7");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.append(path);
    return svg;
  }
  root.querySelectorAll(".chapter-list a").forEach(link => {
    if (!link.querySelector(".navigation-arrow")) link.append(arrow("right"));
  });
  root.querySelectorAll(".pager-btn").forEach(link => {
    if (!link.getAttribute("href") || !link.textContent.trim() || link.querySelector(".navigation-arrow")) return;
    if (link === link.parentElement.firstElementChild) link.prepend(arrow("left"));
    else link.append(arrow("right"));
  });
}


highlightCode(document);
decorateNavigation(document);

/* Load documentation pages with the same transition as the original wiki. */
(() => {
  let pending = 0;
  const language = document.documentElement.lang;
  const root = new URL(document.documentElement.dataset.root, location.href);
  function docsURL(url) {
    return url.origin === root.origin && url.pathname.startsWith(root.pathname) &&
      (url.pathname.endsWith('.html') || url.pathname.endsWith('/'));
  }
  async function navigate(url, push) {
    const id = ++pending;
    const content = document.querySelector('#page-content');
    content.classList.add('is-loading');
    try {
      const response = await fetch(url.href, {credentials:'same-origin'});
      if (!response.ok) throw new Error('Page unavailable');
      const next = new DOMParser().parseFromString(await response.text(), 'text/html');
      const nextContent = next.querySelector('#page-content');
      const nextNav = next.querySelector('#sidebar-nav');
      if (!nextContent || !nextNav || next.documentElement.lang !== language) throw new Error('Different page');
      await new Promise(resolve => setTimeout(resolve, 200));
      if (id !== pending) return;
      if (push) history.pushState({}, '', url.href);
      document.title = next.title;
      document.documentElement.dataset.root = next.documentElement.dataset.root;
      content.innerHTML = nextContent.innerHTML;
      document.querySelector('#sidebar-nav').innerHTML = nextNav.innerHTML;
      const brand = document.querySelector('.topbar-brand');
      const nextBrand = next.querySelector('.topbar-brand');
      brand.setAttribute('href', nextBrand.getAttribute('href'));
      document.querySelector('.topbar-sub').setAttribute('href', next.querySelector('.topbar-sub').getAttribute('href'));
      brand.querySelector('img').setAttribute('src', nextBrand.querySelector('img').getAttribute('src'));
      document.querySelectorAll('#lang-menu [data-lang]').forEach(item => {
        item.dataset.href = next.querySelector('#lang-menu [data-lang="' + item.dataset.lang + '"]').dataset.href;
      });
      document.querySelectorAll('.nav-section-group').forEach(group => {
        if (!group.querySelector('.nav-items .active')) return;
        group.querySelector('.nav-items').classList.add('open');
        const toggle = group.querySelector('.nav-toggle');
        toggle?.classList.add('is-open');
        toggle?.setAttribute('aria-expanded', 'true');
      });
      highlightCode(content);
      decorateNavigation(content);
      document.querySelector('#search-popup').hidden = true;
      document.querySelector('#docs-search-top').value = '';
      window.scrollTo({top:0,left:0,behavior:'instant'});
      requestAnimationFrame(() => content.classList.remove('is-loading'));
    } catch {
      if (id === pending) location.href = url.href;
    }
  }
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href]');
    if (!link || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey ||
        link.target || link.hasAttribute('download') || link.getAttribute('href').startsWith('#')) return;
    const url = new URL(link.href, location.href);
    if (location.protocol === 'file:' || !docsURL(url) || url.hash || url.href === location.href) return;
    e.preventDefault();
    navigate(url, true);
  });
  window.addEventListener('popstate', () => {
    const url = new URL(location.href);
    if (docsURL(url)) navigate(url, false); else location.reload();
  });
})();

