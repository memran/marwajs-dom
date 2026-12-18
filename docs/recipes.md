# Recipes

Common UI patterns, built with `marwajs-dom` and nothing else. Each recipe is
standalone: markup plus one module script. They assume
`npm i marwajs-dom` (or the script tag - see the README).

The [API reference](../README.md) has every method; the
[live demo](https://memran.github.io/marwajs-dom/examples/) lets you poke them
interactively.

## Tabs

```html
<div class="tabs" role="tablist">
  <button role="tab" data-tab="one" aria-selected="true">One</button>
  <button role="tab" data-tab="two" aria-selected="false">Two</button>
</div>

<section id="panel-one" class="panel">First panel</section>
<section id="panel-two" class="panel" style="display: none">Second panel</section>
```

```js
import dom from "marwajs-dom";

dom(".tabs").onD("click", "[role=tab]", (_, tab) => {
  const id = tab.dataset.tab;

  dom("[role=tab]").class("!active").attr("aria-selected", "false");
  dom(tab).class("active").attr("aria-selected", "true");

  dom(".panel").hide();
  dom(`#panel-${id}`).show();
});
```

`onD` is the delegated form of `on`: the listener lives on `.tabs`, so tabs
added later keep working.

## Modal dialog

```html
<button data-open>Open dialog</button>

<div
  id="dialog"
  role="dialog"
  aria-modal="true"
  aria-hidden="true"
  style="display: none"
>
  <div class="dialog-body">
    <h2>Delete project?</h2>
    <p>This cannot be undone.</p>
    <button data-close>Cancel</button>
    <button data-confirm>Delete</button>
  </div>
</div>
```

```js
import dom from "marwajs-dom";

const dialog = dom("#dialog");

function open() {
  dialog.show().attr("aria-hidden", "false");
  dialog.find("[data-close]").first?.focus();
}

function close() {
  dialog.hide().attr("aria-hidden", "true");
}

dom("[data-open]").on("click", open);

// click on the backdrop or a [data-close] button closes
dialog.on("click", (e) => {
  if (e.target === dialog.first || e.target.closest("[data-close]")) close();
});

dialog.find("[data-confirm]").on("click", () => {
  // do the destructive thing, then
  close();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") close();
});
```

This covers the basics. A production dialog should also trap focus while open
and restore it on close.

## Form validation

```html
<form id="signup" novalidate>
  <label>Email <input name="email" type="email" required /></label>
  <label>
    Password
    <input name="password" type="password" required minlength="8" />
  </label>
  <p class="error" style="display: none"></p>
  <button>Create account</button>
</form>
```

```js
import dom from "marwajs-dom";
import { net } from "marwajs-dom/net";

const form = dom("#signup");
const fields = form.find("input");
const error = form.find(".error");

function check(el) {
  const ok = el.checkValidity();
  dom(el)
    .class(ok ? "!invalid" : "invalid")
    .attr("aria-invalid", String(!ok));
  return ok;
}

fields.on("input", (e) => check(e.target));

form.on("submit", async (e) => {
  e.preventDefault();

  if (!fields.map(check).every(Boolean)) {
    error.text("Fix the highlighted fields").show();
    return;
  }

  error.hide();
  try {
    const res = await net().post("/api/users", {
      email: dom("[name=email]").val(),
      password: dom("[name=password]").val(),
    });
    await res.ok(); // throws on non-2xx
    form.find("button").text("Saved").attr("disabled", "");
  } catch {
    error.text("Could not save, try again").show();
  }
});
```

`checkValidity()` uses the browser's own rules, so the same code works for
`required`, `type=email`, `minlength`, `pattern` and friends. `fields.map(check)`
runs it over every input and returns `boolean[]`.

## Infinite scroll

```html
<ul id="feed"></ul>
<div id="sentinel"></div>
```

```js
import dom, { make } from "marwajs-dom";
import { net } from "marwajs-dom/net";

const api = net("https://jsonplaceholder.typicode.com", { timeout: 8000 });
const feed = dom("#feed");
let page = 0;
let loading = false;

async function load() {
  if (loading) return;
  loading = true;
  try {
    const res = await api.get("/posts", { _page: page + 1, _limit: 10 });
    const { data } = await res.json();
    if (!data.length) {
      observer.disconnect();
      return;
    }
    page += 1;
    data.forEach((post) => feed.add(make("<li>").text(post.title)));
  } finally {
    loading = false;
  }
}

const observer = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) load();
});

observer.observe(dom("#sentinel").first);
load();
```

The sentinel div sits at the end of the list; whenever it scrolls into view,
the next page loads. `loading` keeps a fast scroll from firing two requests.

## Dropdown menu

```html
<nav class="menu">
  <button data-toggle aria-expanded="false">Actions</button>
  <ul class="items" style="display: none">
    <li><button data-action="rename">Rename</button></li>
    <li><button data-action="delete">Delete</button></li>
  </ul>
</nav>
```

```js
import dom from "marwajs-dom";

const menu = dom(".menu");
const items = menu.find(".items");
const toggle = menu.find("[data-toggle]");
let open = false;

function setOpen(v) {
  open = v;
  items[v ? "show" : "hide"]();
  toggle.attr("aria-expanded", String(v));
}

toggle.on("click", () => setOpen(!open));

items.onD("click", "[data-action]", (_, item) => {
  console.log("action:", item.dataset.action);
  setOpen(false);
});

document.addEventListener("click", (e) => {
  if (open && !e.target.closest(".menu")) setOpen(false);
});
```
