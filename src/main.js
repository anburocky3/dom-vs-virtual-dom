import "./global.css";

const myApp = document.querySelector("#root");

const parentEl = document.createElement("div");
parentEl.classList.add("bg-white", "rounded", "text-black", "p-5");

// creating child element
const headingEl = document.createElement("h1");
headingEl.textContent = "Learning React!";
headingEl.classList.add("text-4xl", "text-center");

const commentEl = document.createComment("My tech skills");

// creating ul element
const ulEl = document.createElement("ul");
ulEl.classList.add("flex", "items-center", "justify-center", "gap-5", "mt-5");

// creating li element
const techSkills = ["HTML", "CSS", "JavaScript", "React"];

techSkills.forEach((skill) => {
  const liEl = document.createElement("li");
  liEl.textContent = skill;
  liEl.classList.add("px-4", "py-1", "text-white", "rounded");

  switch (skill) {
    case "HTML":
      liEl.classList.add("bg-purple-500");
      break;
    case "CSS":
      liEl.classList.add("bg-blue-500");
      break;
    case "JavaScript":
      liEl.classList.add("bg-green-500");
      break;
    case "React":
      liEl.classList.add("bg-yellow-500");
      break;
  }

  ulEl.appendChild(liEl);
});

// appending child to parent
parentEl.appendChild(headingEl);
parentEl.appendChild(commentEl);
parentEl.appendChild(ulEl);
{
  /* 
<div class="bg-white rounded text-black p-5">
    <h1 class="text-4xl text-center">Learning React!</h1>
    <!-- My tech skills -->
    <ul class="flex items-center justify-center gap-5 mt-5">
        <li class="bg-purple-500 px-4 py-1 text-white rounded">HTML</li>
        <li class="bg-blue-500 px-4 py-1 text-white rounded">CSS</li>
        <li class="bg-green-500 px-4 py-1 text-white rounded">JavaScript</li>
        <li class="bg-yellow-500 px-4 py-1 text-white rounded">React</li>
    </ul>
</div> */
}

myApp.appendChild(parentEl);
