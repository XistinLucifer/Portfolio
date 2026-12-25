const output = document.getElementById("terminalOutput");
const form = document.getElementById("terminalForm");
const input = document.getElementById("commandInput");
const screen = document.getElementById("terminalScreen");

const history = [];
let historyIndex = 0;

const projects = [
  {
    name: "Midnight Study Planner",
    description: "A smart study planner with AI-guided sprints and focus timers.",
    stack: "TypeScript · Node.js · Data Viz",
    url: "https://github.com/XistinLucifer/Midnight-Study-Planner"
  },
  {
    name: "Pulse Campus Map",
    description: "A campus map concept for classroom availability and student navigation.",
    stack: "Flutter · Maps · Realtime"
  },
  {
    name: "Code Symphony",
    description: "A creative coding playground for ambient soundscapes and animated light trails.",
    stack: "JavaScript · Web Audio · Canvas",
    url: "https://github.com/XistinLucifer/Code-Symphony"
  },
  {
    name: "Guardian Debugger",
    description: "A debugging companion concept for safer C/C++ code.",
    stack: "C++ · Static Analysis · CLI"
  },
  {
    name: "Lantern Learning",
    description: "A mobile learning companion with flashcards and progress tracking.",
    stack: "Kotlin · Android · UX"
  },
  {
    name: "Darkwave Portfolio Engine",
    description: "A template system for cinematic portfolios and interactive storytelling.",
    stack: "HTML · CSS · Motion",
    url: "https://xistinlucifer.github.io/Portfolio-Engine/"
  },
  {
    name: "Algorithm Atelier",
    description: "A visual workspace for step-by-step algorithm exploration.",
    stack: "Algorithms · Visualization · Learning",
    url: "https://github.com/XistinLucifer/Algorithm-Atelier"
  }
];

function addParagraph(text, className = "output-line") {
  const p = document.createElement("p");
  p.className = className;
  p.textContent = text;
  output.appendChild(p);
  return p;
}

function addHeading(text) {
  addParagraph(text, "output-heading");
}

function addLink(label, url) {
  const p = document.createElement("p");
  p.className = "output-line";
  const a = document.createElement("a");
  a.className = "output-link";
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.textContent = label;
  p.appendChild(a);
  output.appendChild(p);
}

function echoCommand(command) {
  const p = document.createElement("p");
  p.className = "command-echo";
  const prompt = document.createElement("span");
  prompt.className = "echo-prompt";
  prompt.textContent = "xistinlucifer@Mac ~ % ";
  p.append(prompt, document.createTextNode(command));
  output.appendChild(p);
}

function showHelp() {
  addHeading("AVAILABLE COMMANDS");
  addParagraph("help              Show this command list");
  addParagraph("whoami            Display the user profile");
  addParagraph("about             Learn a little about me");
  addParagraph("skills            List my skills and tech stack");
  addParagraph("projects          Browse selected projects");
  addParagraph("open <project>    Open a project link");
  addParagraph("contact           Show contact information");
  addParagraph("github            Open my GitHub profile");
  addParagraph("ls                List portfolio sections");
  addParagraph("cat profile.sh    Print my profile variables");
  addParagraph("clear             Clear the terminal");
  addParagraph("date              Show today's date");
  addParagraph("");
  addParagraph("Try: open code-symphony");
}

function showProjects() {
  addHeading("SELECTED PROJECTS");
  projects.forEach((project, index) => {
    const p = document.createElement("p");
    p.className = "output-line";
    const title = document.createElement("span");
    title.className = "output-key";
    title.textContent = String(index + 1).padStart(2, "0") + "  " + project.name;
    p.appendChild(title);
    output.appendChild(p);
    addParagraph("    " + project.description);
    addParagraph("    " + project.stack);
    if (project.url) {
      addLink("    ↳ " + project.url.replace("https://", ""), project.url);
    } else {
      addParagraph("    ↳ Link not published yet");
    }
  });
}

function showSkills() {
  addHeading("SKILLS & STACK");
  addParagraph("Languages   Python · Java · C · C++ · C#");
  addParagraph("            JavaScript · TypeScript · Kotlin");
  addParagraph("Mobile      Flutter");
  addParagraph("Web         HTML · CSS · JavaScript");
  addParagraph("Currently   Advanced TypeScript · Flutter animations · API architecture");
}

function showContact() {
  addHeading("LET'S CONNECT");
  addParagraph("Email     xistin.tanvir@gmail.com");
  addLink("Send me an email", "mailto:xistin.tanvir@gmail.com");
  addParagraph("Location  Dhaka, Bangladesh");
  addParagraph("Status    Open to internships & collaborations");
  addLink("GitHub    github.com/XistinLucifer", "https://github.com/XistinLucifer");
}

function openProject(query) {
  const normalized = query.toLowerCase().replace(/[_\s]+/g, "-");
  const match = projects.find((project) => {
    const slug = project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return slug === normalized || project.name.toLowerCase() === query.toLowerCase();
  });

  if (!match) {
    addParagraph("Project not found. Run 'projects' to see available names.");
  } else if (!match.url) {
    addParagraph(match.name + " does not have a public link yet.");
  } else {
    addParagraph("Opening " + match.name + " ...");
    window.open(match.url, "_blank", "noopener,noreferrer");
  }
}

function runCommand(rawCommand) {
  const command = rawCommand.trim();
  if (!command) return;

  echoCommand(command);
  const [verb, ...args] = command.split(/\s+/);
  const rest = args.join(" ");

  switch (verb.toLowerCase()) {
    case "help":
    case "man":
      showHelp();
      break;
    case "whoami":
      addParagraph("XistinLucifer");
      addParagraph("Developer | Creator | Tech Enthusiast");
      break;
    case "about":
      addHeading("ABOUT");
      addParagraph("I'm Tanvir Hossain, a BRAC University student exploring software, systems, and creative coding.");
      addParagraph("I enjoy turning ideas into useful tools and thoughtful digital experiences.");
      addParagraph('Mindset: "Build. Break. Learn. Repeat."');
      break;
    case "skills":
      showSkills();
      break;
    case "projects":
      showProjects();
      break;
    case "open":
      if (!rest) addParagraph("Usage: open <project-name>");
      else openProject(rest);
      break;
    case "contact":
      showContact();
      break;
    case "github":
      addParagraph("Opening GitHub profile ...");
      window.open("https://github.com/XistinLucifer", "_blank", "noopener,noreferrer");
      break;
    case "ls":
      addParagraph("about/   skills/   projects/   contact/   profile.sh");
      break;
    case "cat":
      if (rest === "profile.sh") {
        addParagraph('NAME="XistinLucifer"');
        addParagraph('ROLE="Developer"');
        addParagraph('STATUS="Always learning"');
        addParagraph('MINDSET="Build. Break. Learn. Repeat."');
      } else {
        addParagraph("cat: file not found. Try 'cat profile.sh'.");
      }
      break;
    case "date":
      addParagraph(new Date().toLocaleString(undefined, { dateStyle: "full", timeStyle: "short" }));
      break;
    case "clear":
      output.replaceChildren();
      break;
    case "sudo":
      addParagraph("Nice try. This account runs on curiosity, not root privileges. 🙂");
      break;
    case "exit":
      addParagraph("You can close this tab whenever you're ready. Thanks for visiting!");
      break;
    default:
      addParagraph("zsh: command not found: " + verb + ". Type 'help' to see available commands.");
  }

  screen.scrollTop = screen.scrollHeight;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const command = input.value;
  if (command.trim()) {
    history.push(command);
    historyIndex = history.length;
    runCommand(command);
  }
  input.value = "";
  input.focus();
  screen.scrollTop = screen.scrollHeight;
});

input.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp") {
    event.preventDefault();
    if (historyIndex > 0) historyIndex -= 1;
    input.value = history[historyIndex] || "";
  } else if (event.key === "ArrowDown") {
    event.preventDefault();
    if (historyIndex < history.length) historyIndex += 1;
    input.value = history[historyIndex] || "";
  }
});

output.addEventListener("click", (event) => {
  const button = event.target.closest("[data-command]");
  if (!button) return;
  input.value = button.dataset.command;
  form.requestSubmit();
});

screen.addEventListener("click", (event) => {
  if (!event.target.closest("a, button")) input.focus();
});

window.addEventListener("load", () => input.focus());
