# Coming from jQuery

jQuery and `marwajs-dom` share one idea: pick elements once, then chain
single-word methods on them. This guide maps the common jQuery idioms to
their `marwajs-dom` equivalents.

```js
// jQuery
$(".card").addClass("open").find("h2").text("Hello");

// marwajs-dom
dom(".card").class("open").find("h2").text("Hello");
```

Install with `npm i marwajs-dom` (or the script tag, see the README), then
`import dom, { make } from "marwajs-dom"`.

## Selection and creation

| jQuery                 | marwajs-dom                          |
| ---------------------- | ------------------------------------ |
| `$("selector")`        | `dom("selector")`                    |
| `$(element)`           | `dom(element)`                       |
| `$(nodeList)`          | `dom(nodeList)`                      |
| `$("<p>hi</p>")`        | `make("<p>hi</p>")`                   |
| `$("<div>", { id: "x" })` | `make("div", { id: "x" })`          |
| `$(document)`          | `dom(document)` / `dom.root()`       |
| `$(window)`            | `dom(window)`                        |

## Traversal

| jQuery                  | marwajs-dom                                    |
| ----------------------- | ---------------------------------------------- |
| `.find(sel)`            | `.find(sel)`                                   |
| `.closest(sel)`         | `.up(sel)`                                     |
| `.parent()`             | `.up("*")`                                     |
| `.siblings(sel)`        | `.near(sel)`                                   |
| `.eq(i)` / `.first()` / `.last()` | `.at(i)` / `.at(0)` / `.at(-1)`      |
| `.each(fn)`             | `.each((el, i) => ...)`                         |
| `.map(fn)`              | `.map((el) => ...)`                            |
| `.length`               | `.length`                                      |

## Classes and styles

| jQuery                   | marwajs-dom                     |
| ------------------------ | ------------------------------- |
| `.addClass("x")`         | `.class("x")`                   |
| `.removeClass("x")`      | `.class("!x")`                  |
| `.toggleClass("x")`      | `.class("?x")`                  |
| `.css("color")`          | `.css("color")`                 |
| `.css("color", "red")`   | `.css("color", "red")`           |
| `.css({ padding: 8 })`   | `.css({ padding: 8 })`           |
| `.show()` / `.hide()`    | `.show()` / `.hide()`           |
| `.toggle()`              | `.flip()`                       |

## Attributes, data, content

| jQuery                    | marwajs-dom                         |
| ------------------------- | ----------------------------------- |
| `.attr("href")`           | `.attr("href")`                     |
| `.attr("href", "/x")`     | `.attr("href", "/x")`                |
| `.attr({ title: "t" })`   | `.attr({ title: "t" })`              |
| `.removeAttr("href")`     | `.attr("href", null)`               |
| `.data("userId")`         | `.data("userId")`                   |
| `.data("userId", 42)`     | `.data("userId", 42)`               |
| `.text()` / `.text("hi")` | `.text()` / `.text("hi")`           |
| `.html()` / `.html(s)`    | `.html()` / `.html(s)` (sanitized)   |
| `.val()` / `.val("x")`    | `.val()` / `.val("x")`              |

## DOM manipulation

| jQuery                 | marwajs-dom            |
| ---------------------- | ---------------------- |
| `.append(x)`           | `.add(x)`              |
| `.prepend(x)`          | `.pre(x)`              |
| `.before(x)`           | `.before(x)`           |
| `.after(x)`            | `.after(x)`            |
| `.remove()`            | `.rm()`                |
| `.empty()`             | `.empty()`             |
| `.clone()`             | `.clone()`             |
| `.replaceWith(x)`      | `.replace(x)`          |
| `.wrap(x)`             | `.wrap(x)`             |
| `.unwrap()`            | `.unwrap()`            |

## Events

| jQuery                              | marwajs-dom                          |
| ----------------------------------- | ------------------------------------ |
| `.on("click", fn)`                  | `.on("click", fn)`                   |
| `.off("click", fn)`                 | `.off("click", fn)`                  |
| `.one("click", fn)`                 | `.once("click", fn)`                 |
| `.on("click", "li", fn)` (delegated) | `.onD("click", "li", fn)`             |

## AJAX and scrolling

| jQuery                     | marwajs-dom                          |
| -------------------------- | ------------------------------------ |
| `$.get("/users")`          | `await (await net().get("/users")).json()` |
| `$.post("/users", data)`   | `await (await net().post("/users", data)).json()` |
| `$.ajax({ url, timeout })` | `net(url, { timeout })`               |
| `.scrollTop()` / `.scrollTop(0)` | `.top()` / `.top(0)`           |

## Entry point

`$(function () { ... })` has no equivalent because it isn't needed: ES
module scripts (and the IIFE loaded with `defer`) run after the DOM is
parsed. If you load the script in `<head>` without `defer`, wrap your code
in `document.addEventListener("DOMContentLoaded", ...)`.

## Animations

jQuery's `.animate()` maps to the `fx` add-on:

```js
import { enableFx, ease } from "marwajs-dom/fx";
enableFx();

dom("#box").to({ opacity: 0.5, scale: 1.1 }, 400);
dom("#box").move(50, 100, 500, ease.out);
dom("#box").fade(300);
```

## What marwajs-dom doesn't have (yet)

- `.children()`, `.hasClass()`, `.is()`, `.index()` - use `.find(":scope > *")`,
  `el.classList.contains(...)` through `.each()`, or plain element APIs.
- `.prop()` - read the property off the element (`dom(el).first`).
- `.trigger()` - `dom(el).first.dispatchEvent(new Event("click"))`.
- `.serialize()` and `$.extend` - use `FormData` and object spread.
