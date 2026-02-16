# DOM vs Virtual DOM (with Practical Examples)

This document explains:

- What **DOM** and **Virtual DOM** are
- Their **advantages & disadvantages**
- The **same UI** implemented using:
  1. JavaScript DOM
  2. React (`React.createElement`)
  3. React JSX

---

## 1. What is the DOM?

**DOM (Document Object Model)** is the browser’s internal representation of an HTML document.

- Every HTML element becomes a **node**
- JavaScript directly **creates, updates, and removes** these nodes
- Any change directly affects the browser UI

### Example

```js
const h1 = document.createElement("h1");
h1.textContent = "Hello";
document.body.appendChild(h1);
```

Here, JavaScript directly manipulates the browser DOM.

---

## 2. What is the Virtual DOM?

The **Virtual DOM** is an **in-memory JavaScript representation** of the real DOM, used by libraries like React.

- React does **not** touch the real DOM immediately
- It first updates a **Virtual DOM tree**
- Then compares (diffs) it with the previous version
- Finally updates **only the changed parts** in the real DOM

> The browser never sees the Virtual DOM — only the final optimized updates.

---

## 3. DOM vs Virtual DOM – Comparison

### Core Difference

| Aspect      | DOM                         | Virtual DOM           |
| ----------- | --------------------------- | --------------------- |
| Nature      | Real browser structure      | JavaScript object     |
| Updates     | Immediate                   | Batched & optimized   |
| Control     | Developer controls          | React controls        |
| Performance | Slower for frequent updates | Faster for dynamic UI |
| Abstraction | Low-level                   | High-level            |

---

### Advantages & Disadvantages

#### DOM (JavaScript)

**Advantages**

- Full control over elements
- No framework required
- Good for small scripts and simple pages
- Can create real HTML comments

**Disadvantages**

- Verbose and repetitive
- Hard to manage large UI
- Performance issues with frequent updates
- Manual state management

---

#### Virtual DOM (React)

**Advantages**

- Declarative UI
- Efficient updates
- Component-based structure
- Easy to scale
- Clean separation of data & UI

**Disadvantages**

- Learning curve
- Requires tooling
- Cannot render HTML comments
- Extra abstraction

---

## 4. The UI We Are Building

Target HTML output:

```html
<div class="bg-white rounded text-black p-5">
  <h1 class="text-4xl text-center">Learning React!</h1>
  <!-- My tech skills -->
  <ul class="flex items-center justify-center gap-5 mt-5">
    <li class="bg-purple-500 px-4 py-1 text-white rounded">HTML</li>
    <li class="bg-blue-500 px-4 py-1 text-white rounded">CSS</li>
    <li class="bg-green-500 px-4 py-1 text-white rounded">JavaScript</li>
    <li class="bg-yellow-500 px-4 py-1 text-white rounded">React</li>
  </ul>
</div>
```

---

## 5. Version 1: JavaScript DOM (Imperative)

### Key Characteristics

- Step-by-step DOM creation
- Direct DOM manipulation
- HTML comments are real DOM nodes

### Code

```js
import "./global.css";

const myApp = document.querySelector("#root");

const parentEl = document.createElement("div");
parentEl.classList.add("bg-white", "rounded", "text-black", "p-5");

const headingEl = document.createElement("h1");
headingEl.textContent = "Learning React!";
headingEl.classList.add("text-4xl", "text-center");

const commentEl = document.createComment("My tech skills");

const ulEl = document.createElement("ul");
ulEl.classList.add("flex", "items-center", "justify-center", "gap-5", "mt-5");

const techSkills = ["HTML", "CSS", "JavaScript", "React"];

techSkills.forEach((skill) => {
  const liEl = document.createElement("li");
  liEl.textContent = skill;
  liEl.classList.add("px-4", "py-1", "text-white", "rounded");

  if (skill === "HTML") liEl.classList.add("bg-purple-500");
  if (skill === "CSS") liEl.classList.add("bg-blue-500");
  if (skill === "JavaScript") liEl.classList.add("bg-green-500");
  if (skill === "React") liEl.classList.add("bg-yellow-500");

  ulEl.appendChild(liEl);
});

parentEl.appendChild(headingEl);
parentEl.appendChild(commentEl);
parentEl.appendChild(ulEl);

myApp.appendChild(parentEl);
```

### What to Notice

- Very explicit
- Easy to break
- Hard to scale
- Comments are supported

---

## 6. Version 2: React using `React.createElement` (Virtual DOM)

### Key Characteristics

- Declarative
- No direct DOM access
- React manages updates
- No HTML comments allowed

### Code

```js
import "./global.css";
import React from "https://esm.sh/react@19";
import { createRoot } from "https://esm.sh/react-dom@19/client";

const skills = [
  { name: "HTML", color: "bg-purple-500" },
  { name: "CSS", color: "bg-blue-500" },
  { name: "JavaScript", color: "bg-green-500" },
  { name: "React", color: "bg-yellow-500" },
];

const liBase = "px-4 py-1 text-white rounded";

const App = () =>
  React.createElement(
    "div",
    { className: "bg-white rounded text-black p-5" },

    React.createElement(
      "h1",
      { className: "text-4xl text-center" },
      "Learning React!",
    ),

    React.createElement(
      "ul",
      { className: "flex items-center justify-center gap-5 mt-5" },
      skills.map((skill) =>
        React.createElement(
          "li",
          {
            key: skill.name,
            className: `${skill.color} ${liBase}`,
          },
          skill.name,
        ),
      ),
    ),
  );

createRoot(document.getElementById("root")).render(React.createElement(App));
```

### What to Notice

- No DOM APIs
- UI described as data
- React handles updates
- No HTML comments in DOM

---

## 7. Version 3: React JSX (Same Virtual DOM, Better DX)

### Key Characteristics

- Same logic as `createElement`
- More readable
- Easier to maintain
- Industry standard

### Code

```jsx
import "./global.css";
import React from "react";
import { createRoot } from "react-dom/client";

const skills = [
  { name: "HTML", color: "bg-purple-500" },
  { name: "CSS", color: "bg-blue-500" },
  { name: "JavaScript", color: "bg-green-500" },
  { name: "React", color: "bg-yellow-500" },
];

const liBase = "px-4 py-1 text-white rounded";

function App() {
  return (
    <div className="bg-white rounded text-black p-5">
      <h1 className="text-4xl text-center">Learning React!</h1>

      <ul className="flex items-center justify-center gap-5 mt-5">
        {skills.map((skill) => (
          <li key={skill.name} className={`${skill.color} ${liBase}`}>
            {skill.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
```

### What to Notice

- Clean structure
- HTML-like readability
- Same Virtual DOM underneath
- JSX compiles to `React.createElement`

---

## 8. Final Takeaway

> **DOM tells the browser how to update UI.**
> **React tells the browser what the UI should look like.**

JSX doesn’t change React —
it changes **how humans read and write UI code**.

---

If you want next:

- Add **state updates comparison**
- Add **performance explanation with diagrams**
- Turn this into **slides / teaching notes**
- Add **DOM vs React DevTools screenshots**
