import "./global.css";

// Import React 19 from esm.sh
import React from "https://esm.sh/react@19";
import ReactDOMClient from "https://esm.sh/react-dom@19/client";

const rootEl = document.getElementById("root");

const liBasicStyle = "px-4 py-1 text-white rounded";

const ulEl = React.createElement(
  "ul",
  { className: "flex items-center justify-center gap-5 mt-5" },
  React.createElement(
    "li",
    { className: `bg-purple-500 ${liBasicStyle}` },
    "HTML",
  ),
  React.createElement(
    "li",
    { className: `bg-blue-500 ${liBasicStyle}` },
    "CSS",
  ),
  React.createElement(
    "li",
    { className: `bg-green-500 ${liBasicStyle}` },
    "JavaScript",
  ),
  React.createElement(
    "li",
    { className: `bg-yellow-500 ${liBasicStyle}` },
    "React",
  ),
);

// React.createElement(type, props, children)
const parentEl = React.createElement(
  "div",
  { className: "bg-white rounded text-black p-5" },
  React.createElement(
    "h1",
    { className: "text-4xl text-center" },
    "Learning React!",
  ),
  ulEl,
);

const root = ReactDOMClient.createRoot(rootEl);
root.render(parentEl);

// JSX - JavaScript XML
// JSX is a syntax extension for JavaScript that looks similar to HTML. It is used in React to describe the UI structure and appearance. JSX allows developers to write HTML-like code within JavaScript, making it easier to create and manage UI components. Under the hood, JSX is transpiled into regular JavaScript function calls that create React elements. This makes it easier for developers to visualize the structure of their UI while still leveraging the power of JavaScript for dynamic content and interactivity.
{
  /* <div class="bg-white rounded text-black p-5">
  <h1 class="text-4xl text-center">Learning React!</h1>
  <ul class="flex items-center justify-center gap-5 mt-5">
    <li class="bg-purple-500 px-4 py-1 text-white rounded">HTML</li>
    <li class="bg-blue-500 px-4 py-1 text-white rounded">CSS</li>
    <li class="bg-green-500 px-4 py-1 text-white rounded">JavaScript</li>
    <li class="bg-yellow-500 px-4 py-1 text-white rounded">React</li>
  </ul>
</div>;  */
}
