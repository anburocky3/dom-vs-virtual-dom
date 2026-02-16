import "./global.css";

// Import React 19 from esm.sh
import React from "https://esm.sh/react@19";
import ReactDOMClient from "https://esm.sh/react-dom@19/client";

const rootEl = document.getElementById("root");

function App() {
  return (
    <div className="bg-white rounded text-black p-5">
      <h1 className="text-4xl text-center">Learning React!</h1>
      <ul className="flex items-center justify-center gap-5 mt-5">
        <li className="bg-purple-500 px-4 py-1 text-white rounded">HTML</li>
        <li className="bg-blue-500 px-4 py-1 text-white rounded">CSS</li>
        <li className="bg-green-500 px-4 py-1 text-white rounded">
          JavaScript
        </li>
        <li className="bg-yellow-500 px-4 py-1 text-white rounded">React</li>
      </ul>
    </div>
  );
}

const root = ReactDOMClient.createRoot(rootEl);
root.render(App());
