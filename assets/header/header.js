(function () {
  'use strict';
  if (window.TedTTheme) return;
  var root = document.documentElement;
  var key = 'tedt-appearance';
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  function normalize(value) {
    return value === 'system' || value === 'light dark' ? 'auto' :
      ['light', 'auto', 'dark'].indexOf(value) !== -1 ? value : null;
  }
  function cookie() {
    try {
      var match = document.cookie.match(/(?:^|;\s*)tedt-appearance=([^;]*)/);
      return match ? normalize(decodeURIComponent(match[1])) : null;
    } catch (_) { return null; }
  }
  function stored() {
    var keys = ['color-scheme', 'ai-tedt-theme', 'tools-theme', 'yia-theme', 'theme'];
    for (var i = 0; i < keys.length; i++) {
      try { var value = normalize(localStorage.getItem(keys[i])); if (value) return value; }
      catch (_) { /* Storage is optional. */ }
    }
    return 'auto';
  }
  var preference = cookie() || stored();
  function persist() {
    try {
      var domain = /(^|\.)tedt\.org$/.test(location.hostname) ? '; Domain=tedt.org' : '';
      document.cookie = key + '=' + preference + domain + '; Path=/; Max-Age=31536000; Secure; SameSite=Lax';
      localStorage.setItem('color-scheme', preference);
    } catch (_) { /* Keep the in-memory preference when persistence is blocked. */ }
  }
  function apply() {
    var resolved = preference === 'auto' ? (media.matches ? 'dark' : 'light') : preference;
    root.dataset.theme = resolved;
    root.dataset.bsTheme = resolved;
    root.dataset.colorScheme = preference;
    root.dataset.themePreference = preference === 'auto' ? 'system' : preference;
    root.style.colorScheme = resolved;
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = preference === 'auto' ? 'light dark' : resolved;
    window.dispatchEvent(new CustomEvent('tedt:theme-change', {
      detail: { preference: preference, resolved: resolved }
    }));
    return preference;
  }
  function set(value) { preference = normalize(value) || 'auto'; persist(); return apply(); }
  function refresh() { preference = cookie() || preference; return apply(); }
  window.TedTTheme = { get: function () { return preference; }, set: set, refresh: refresh,
    resolved: function () { return root.dataset.theme; } };
  // Preserve the public site's existing theme API for local controls and tools.
  window.__TedColorScheme = { STORAGE_KEY: 'color-scheme', get: window.TedTTheme.get,
    set: set, refreshAuto: refresh };
  if (media.addEventListener) media.addEventListener('change', apply);
  else media.addListener(apply);
  window.addEventListener('pageshow', refresh);
  window.addEventListener('focus', refresh);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) refresh(); });
  window.addEventListener('storage', function (event) { if (event.key === 'color-scheme') refresh(); });
  persist();
  apply();
}());

(function () {
  'use strict';
  if (customElements.get('tedt-global-header')) return;
  var navigation = [{"key": "essays", "title": "Essays", "url": "https://tedt.org/essays/", "description": "Ideas about technology, work, faith, and everyday life.", "image": "/img/landing/swiss-v1/essays-hero.webp", "image_alt": "An open book unfolds into pages connected by fine lines and circular markers.", "image_focus": "50% 50%", "categories": ["ai", "enterprise-architecture", "business", "leadership", "communications", "computers", "mobile", "science", "religion", "philosophy", "opinion", "books", "movies", "music", "quotes", "reprint", "blog"], "children": [{"title": "AI & Enterprise Architecture", "url": "https://tedt.org/essays/#ai-architecture"}, {"title": "Work & Leadership", "url": "https://tedt.org/essays/#work-leadership"}, {"title": "Technology & Science", "url": "https://tedt.org/essays/#technology-science"}, {"title": "Faith & Philosophy", "url": "https://tedt.org/essays/#faith-philosophy"}, {"title": "Life & Culture", "url": "https://tedt.org/essays/#life-culture"}, {"title": "Yesterday in AI", "url": "https://yesterdai.tedt.org/"}], "image_width": 2172, "image_height": 724, "image_dark": "/img/landing/swiss-v1/essays-hero-dark.webp"}, {"key": "stories", "title": "Stories & Folklore", "url": "https://tedt.org/stories/", "description": "Swiss folklore, original writing, and the stories we carry with us.", "image": "/img/landing/swiss-v1/stories-hero.webp", "image_alt": "A village and arched doorway rise from an open book, with a winding path through its pages.", "image_focus": "50% 50%", "categories": ["personal-writing", "fandom", "middle-earth", "theonering-com-legacy-archive"], "children": [{"title": "Swiss Folklore", "url": "https://folklore.tschopp.org/"}, {"title": "Original Writing", "url": "https://tedt.org/stories/#original-writing"}, {"title": "Poetry & Lyrics", "url": "https://tedt.org/stories/#poetry-lyrics"}, {"title": "Tolkien & Fandom", "url": "https://tedt.org/stories/#tolkien-fandom"}, {"title": "Writing Tools", "url": "https://tedt.org/stories/#writing-tools"}, {"title": "Plotto", "url": "https://plotto.tedt.org/"}, {"title": "Swiss Music Box", "url": "https://spieldose.tedt.org/"}], "image_width": 2172, "image_height": 724, "image_dark": "/img/landing/swiss-v1/stories-hero-dark.webp"}, {"key": "games", "title": "Games & Worlds", "url": "https://tedt.org/games/", "description": "Campaigns, creatures, imagined worlds, and tools for the table.", "image": "/img/landing/swiss-v1/games-hero.webp", "image_alt": "An unnumbered polyhedral die sits between islands on a fine cartographic grid.", "image_focus": "50% 50%", "categories": ["bestiary", "dcc", "dnd", "gamma-world", "gurps", "maps", "marchen-engine", "monsters", "mutant-crawl-classics", "role-playing-games", "shadowrun"], "children": [{"title": "The M\u00e4rchen Engine", "url": "https://tedt.org/games/#marchen-engine"}, {"title": "Campaigns & Systems", "url": "https://tedt.org/games/#campaigns-systems"}, {"title": "Bestiary & Reference", "url": "https://tedt.org/games/#bestiary-reference"}, {"title": "Worldbuilding & Maps", "url": "https://tedt.org/games/#worldbuilding-maps"}, {"title": "GM Tools", "url": "https://tedt.org/games/#gm-tools"}, {"title": "Procedural Islands", "url": "https://islands.tedt.org/"}, {"title": "Random Constellations", "url": "https://random-constellations.tedt.org/"}, {"title": "Random Tables", "url": "https://randomtables.tedt.org/"}, {"title": "TTRPG GM Tools", "url": "https://ttrpg-mcp.tedt.org/"}], "image_width": 2172, "image_height": 724, "image_dark": "/img/landing/swiss-v1/games-hero-dark.webp"}, {"key": "tools", "title": "Tools", "url": "https://tools.tedt.org/", "description": "Practical browser tools, plot generators, and reusable AI resources.", "image": "/img/landing/swiss-v1/tools-hero.webp", "image_alt": "An open tool case holds a caliper, transforming blocks, and a adjustment dial.", "image_focus": "50% 50%", "categories": ["prompts", "projects"], "children": [{"title": "AI-UX Design Patterns", "url": "__local__index.html"}, {"title": "AI Library", "url": "__local__agents/index.html"}, {"title": "BUSY Apps", "url": "https://busy.tedt.org/"}, {"title": "RSS Feed Hub", "url": "https://rss.tedt.org/"}], "image_width": 2172, "image_height": 724, "image_dark": "/img/landing/swiss-v1/tools-hero-dark.webp"}, {"key": "learn", "title": "Learn", "url": "https://tedt.org/learn/", "description": "Explore ideas through interactive lessons, reading paths, and talks.", "image": "/img/landing/swiss-v1/learn-hero.webp", "image_alt": "steps rise through a rectangular frame, crossed by a circular arc and grid lines.", "image_focus": "50% 50%", "children": [{"title": "UI/UX Design", "url": "__local__learn/index.html"}, {"title": "Inside AI", "url": "https://tedt.org/learn/#inside-ai"}, {"title": "Game Theory Playground", "url": "https://tedt.org/learn/#game-theory"}, {"title": "Math in Plain English", "url": "https://tedt.org/learn/#math"}, {"title": "Talks & Presentations", "url": "https://tedt.org/learn/#presentations"}, {"title": "Assessments", "url": "https://tedt.org/assessments/"}], "image_width": 2172, "image_height": 724, "image_dark": "/img/landing/swiss-v1/learn-hero-dark.webp"}, {"key": "about", "title": "About", "url": "https://tedt.org/about-ted/", "description": "Who I am, the work I do, and how to get in touch.", "image": "/img/landing/swiss-v1/about-hero.webp", "image_alt": "An architectural plan, blank notebook, and small die share a workbench beneath a window.", "image_width": 2172, "image_height": 724, "image_focus": "50% 50%", "categories": ["home", "draft"], "children": [{"title": "About Ted", "url": "https://tedt.org/profile/"}, {"title": "Career & Resume", "url": "https://tedt.org/career/"}, {"title": "Selected Work & Projects", "url": "https://tedt.org/about-ted/#projects"}, {"title": "Contact", "url": "https://tedt.org/about-ted/#contact"}, {"title": "Editorial Standards", "url": "https://tedt.org/about-ted/#editorial-standards"}, {"title": "Members", "url": "https://member.tedt.org/"}], "image_dark": "/img/landing/swiss-v1/about-hero-dark.webp"}];
  var sites = [{"key": "tedt", "host": "tedt.org", "section": ""}, {"key": "busy", "host": "busy.tedt.org", "section": "tools"}, {"key": "tools", "host": "tools.tedt.org", "section": "tools"}, {"key": "member", "host": "member.tedt.org", "section": "about"}, {"key": "ai-ux", "host": "ai-ux.tedt.org", "section": "tools"}, {"key": "ai", "host": "ai.tedt.org", "section": "tools"}, {"key": "yesterdai", "host": "yesterdai.tedt.org", "section": "essays"}, {"key": "rss", "host": "rss.tedt.org", "section": "tools"}, {"key": "spieldose", "host": "spieldose.tedt.org", "section": "stories"}, {"key": "ttrpg-mcp", "host": "ttrpg-mcp.tedt.org", "section": "games"}, {"key": "islands", "host": "islands.tedt.org", "section": "games"}, {"key": "plotto", "host": "plotto.tedt.org", "section": "stories"}, {"key": "random-constellations", "host": "random-constellations.tedt.org", "section": "games"}, {"key": "randomtables", "host": "randomtables.tedt.org", "section": "games"}, {"key": "folklore", "host": "folklore.tschopp.org", "section": "stories"}];
  var assetRoot = new URL('.', document.currentScript.src).href;
  var root = new URL('../../',assetRoot);
  navigation.forEach(function(s) { s.children.forEach(function(c) { if (c.url.startsWith('__local__')) c.url=new URL(c.url.slice(9),root).href }) });
  function element(tag, attributes, text) {
    var node = document.createElement(tag);
    Object.keys(attributes || {}).forEach(function (key) { node.setAttribute(key, attributes[key]); });
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function isCurrent(href) {
    var url = new URL(href, location.href);
    return url.origin === location.origin && url.pathname === location.pathname && (!url.hash || url.hash === location.hash);
  }
  class TedTGlobalHeader extends HTMLElement {
    connectedCallback() {
      if (this._initialized || window.top !== window.self) {
        if (window.top !== window.self) this.hidden = true;
        return;
      }
      this._initialized = true;
      document.documentElement.dataset.tedtGlobalHeader = 'true';
      var shadow = this.attachShadow({ mode: 'open' });
      shadow.append(element('slot'));
      var stylesheet = element('link', { rel: 'stylesheet', href: assetRoot + 'header.css' });
      stylesheet.addEventListener('load', () => this.render());
      shadow.append(stylesheet);
      // Keep the light-DOM fallback until the stylesheet loads successfully.
    }
    render() {
      var shadow = this.shadowRoot;
      var site = sites.find(item => item.host === location.hostname || item.key === this.getAttribute('site'));
      var active = this.getAttribute('section') || (site && site.section) || '';
      var bar = element('nav', { class: 'bar', 'aria-label': 'Primary' });
      var brand = element('a', { class: 'brand', href: 'https://tedt.org/', rel: 'me' });
      brand.append(element('img', { src: assetRoot + 'logo.svg', width: '48', height: '48', alt: 'Ted Tschopp home' }));
      bar.append(brand);
      var toggle = element('button', { type: 'button', class: 'toggle', 'aria-label': 'Toggle navigation', 'aria-controls': 'global-navigation', 'aria-expanded': 'false' }, '☰');
      bar.append(toggle);
      var panel = element('div', { id: 'global-navigation', class: 'panel' });
      var list = element('ul', { class: 'sections' });
      navigation.forEach(section => {
        var item = element('li', { class: 'section' });
        var link = element('a', { class: 'section-link', href: section.url }, section.title);
        if (active === section.key) link.dataset.active = 'true';
        if (isCurrent(section.url)) link.setAttribute('aria-current', 'page');
        item.append(link);
        var disclosure = element('button', { type: 'button', class: 'disclosure', 'aria-label': 'Show ' + section.title + ' menu', 'aria-expanded': 'false', 'aria-controls': section.key + '-links' });
        disclosure.append(element('span', { 'aria-hidden': 'true' }, '▾'));
        item.append(disclosure);
        var children = element('ul', { class: 'children', id: section.key + '-links', hidden: '' });
        [{ title: section.title + ' Overview', url: section.url }].concat(section.children || []).forEach(child => {
          var row = element('li');
          var anchor = element('a', { href: child.url }, child.title);
          if (isCurrent(child.url)) anchor.setAttribute('aria-current', 'page');
          row.append(anchor); children.append(row);
        });
        disclosure.addEventListener('click', () => {
          var open = disclosure.getAttribute('aria-expanded') !== 'true';
          this.closeMenus(); disclosure.setAttribute('aria-expanded', String(open)); children.hidden = !open;
        });
        item.append(children); list.append(item);
      });
      panel.append(list);
      var theme = element('div', { class: 'theme', role: 'group', 'aria-label': 'Color scheme' });
      [['light', 'Light', '☀'], ['auto', 'System', '◐'], ['dark', 'Dark', '☾']].forEach(choice => {
        var button = element('button', { type: 'button', 'aria-label': choice[1], title: choice[1], 'data-preference': choice[0], 'aria-pressed': 'false' }, choice[2]);
        button.addEventListener('click', () => window.TedTTheme.set(choice[0])); theme.append(button);
      });
      panel.append(theme); bar.append(panel); shadow.querySelector('slot').replaceWith(bar);
      this.dataset.ready = 'true';
      var desktop = matchMedia('(min-width: 1200px)');
      var closePanel = () => { panel.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); this.closeMenus(); };
      toggle.addEventListener('click', () => {
        var open = toggle.getAttribute('aria-expanded') !== 'true';
        closePanel(); panel.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open));
      });
      shadow.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        var expanded = shadow.querySelector('.disclosure[aria-expanded="true"]');
        if (expanded) { this.closeMenus(); expanded.focus(); }
        else if (!desktop.matches && toggle.getAttribute('aria-expanded') === 'true') { closePanel(); toggle.focus(); }
      });
      shadow.addEventListener('click', event => { if (event.target.closest('a')) closePanel(); });
      this._outside = event => { if (!event.composedPath().includes(this)) closePanel(); };
      document.addEventListener('click', this._outside);
      shadow.addEventListener('focusout', event => {
        // A pointer can move focus from the disclosure to its link before
        // shadow.activeElement has updated. Do not hide that target.
        if (event.relatedTarget && shadow.contains(event.relatedTarget)) return;
        queueMicrotask(() => { if (!shadow.activeElement) this.closeMenus(); });
      });
      this._viewport = closePanel; desktop.addEventListener('change', this._viewport); this._desktop = desktop;
      this._theme = () => theme.querySelectorAll('button').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.preference === window.TedTTheme.get()));
      });
      window.addEventListener('tedt:theme-change', this._theme); this._theme();
    }
    closeMenus() {
      this.shadowRoot.querySelectorAll('.disclosure').forEach(button => button.setAttribute('aria-expanded', 'false'));
      this.shadowRoot.querySelectorAll('.children').forEach(menu => { menu.hidden = true; });
    }
    disconnectedCallback() {
      document.removeEventListener('click', this._outside); window.removeEventListener('tedt:theme-change', this._theme);
      if (this._desktop) this._desktop.removeEventListener('change', this._viewport);
    }
  }
  customElements.define('tedt-global-header', TedTGlobalHeader);
}());
