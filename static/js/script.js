// SMOOTH SCROLL

const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }
  });
});


// BUTTON HOVER EFFECT

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
  button.addEventListener("mouseenter", () => {
    button.style.boxShadow = "0 0 25px #00f7ff";
  });

  button.addEventListener("mouseleave", () => {
    button.style.boxShadow = "none";
  });
});


// OUTPUT HELPERS

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value;
  return div.innerHTML;
}

function formatOutputLine(line) {
  return `<div class="output-line">${escapeHtml(line)}</div>`;
}

function showLoading(outputElement) {
  outputElement.classList.add("output-loading");
  outputElement.innerHTML = `
    <div class="output-status">
      <span class="output-dot"></span>
      Running code...
    </div>
  `;
}

function clearOutput(outputElement) {
  outputElement.classList.remove("output-loading");
  outputElement.innerHTML = "";
}

function setOutputLines(outputElement, lines) {
  outputElement.classList.remove("output-loading");
  const html = lines.map(formatOutputLine).join("");
  outputElement.innerHTML = html || formatOutputLine("No output produced.");
}

function setErrorOutput(outputElement, errorMessage) {
  outputElement.classList.remove("output-loading");
  outputElement.innerHTML = `
    <div class="output-error">Error: ${escapeHtml(errorMessage)}</div>
  `;
}

function simulateLanguageOutput(language, code) {
  const normalized = code.trim().toLowerCase();
  const lines = [];

  switch (language) {
    case "c":
      lines.push("Compiling C code...");
      if (normalized.includes("printf(")) {
        lines.push("Program executed successfully.");
        lines.push("Hello from C program!");
      } else {
        lines.push("Compilation successful.");
        lines.push("No output detected from printf().");
      }
      break;

    case "cpp":
      lines.push("Building C++ program...");
      if (normalized.includes("cout")) {
        lines.push("Program executed successfully.");
        lines.push("Hello from C++ program!");
      } else {
        lines.push("Compilation successful.");
        lines.push("No output detected from cout.");
      }
      break;

    case "python":
      lines.push("Running Python script...");
      if (normalized.includes("print(")) {
        lines.push("Python program executed successfully.");
        lines.push("Hello from Python script!");
      } else {
        lines.push("Script executed.");
        lines.push("No print() output detected.");
      }
      break;

    default:
      lines.push("Unsupported language selected.");
      break;
  }

  return lines;
}

function collectConsoleArguments(args) {
  return Array.from(args).map(value => {
    if (typeof value === "object") {
      try {
        return JSON.stringify(value, null, 2);
      } catch {
        return String(value);
      }
    }
    return String(value);
  }).join(" ");
}


// RUN CODE FUNCTION

function runArenaCode() {
  const codeEditor = document.getElementById("codeEditor");
  const languageSelect = document.getElementById("languageSelect");
  const output = document.getElementById("codeOutput");

  if (!codeEditor || !languageSelect || !output) {
    return;
  }

  const code = codeEditor.value || "";
  const language = languageSelect.value || "javascript";

  clearOutput(output);
  showLoading(output);

  setTimeout(() => {
    if (language === "javascript") {
      const logs = [];
      const originalConsoleLog = console.log;

      console.log = function() {
        logs.push(collectConsoleArguments(arguments));
        originalConsoleLog.apply(console, arguments);
      };

      try {
        eval(code);
        if (logs.length === 0) {
          setOutputLines(output, ["JavaScript code executed successfully."]);
        } else {
          setOutputLines(output, ["JavaScript output:", ...logs]);
        }
      } catch (error) {
        setErrorOutput(output, error.message || String(error));
      } finally {
        console.log = originalConsoleLog;
      }
    } else {
      const lines = simulateLanguageOutput(language, code);
      setOutputLines(output, lines);
    }
  }, 200);
}


// INTERVIEW QUESTIONS

const interviewQuestions = [

  "Tell me about yourself.",

  "What are your strengths?",

  "Explain polymorphism in OOP.",

  "Difference between stack and queue?",

  "Explain time complexity.",

  "Why should we hire you?",

  "Tell me about your favorite project.",

  "Explain database normalization.",

  "What are your career goals?",

  "Explain recursion."

];

let currentQuestion = 0;


// NEXT QUESTION

function nextQuestion(){

  currentQuestion++;

  if(currentQuestion >= interviewQuestions.length){

    currentQuestion = 0;

  }

  document.getElementById("questionText").innerText =

    interviewQuestions[currentQuestion];

}


// START INTERVIEW ANALYSIS

function startInterview(){

  startCamera();

  simulateAIAnalysis();

}


// CAMERA + MICROPHONE ACCESS

async function startCamera(){

  try{

    const stream = await navigator.mediaDevices.getUserMedia({

      video:true,

      audio:true

    });

    const video = document.getElementById("video");

    video.srcObject = stream;

  }

  catch(error){

    alert("Camera/Microphone access denied.");

  }

}


// SIMULATED AI ANALYSIS

function simulateAIAnalysis(){

  setInterval(() => {

    // RANDOM SCORES

    const confidence =
      Math.floor(Math.random() * 30) + 70;

    const eyeContact =
      Math.floor(Math.random() * 25) + 75;

    const communication =
      Math.floor(Math.random() * 20) + 80;

    // EMOTIONS

    const emotions = [

      "Confident",

      "Focused",

      "Neutral",

      "Slightly Nervous",

      "Professional"

    ];

    const randomEmotion =

      emotions[
        Math.floor(Math.random() * emotions.length)
      ];

    // FILLER WORDS

    const fillers = [

      "um",

      "uh",

      "like",

      "basically",

      "actually"

    ];

    const randomFiller =

      fillers[
        Math.floor(Math.random() * fillers.length)
      ];

    // UPDATE UI

    document.getElementById("confidenceScore")
      .innerText = confidence + "%";

    document.getElementById("eyeScore")
      .innerText = eyeContact + "%";

    document.getElementById("communicationScore")
      .innerText = communication + "%";

    document.getElementById("emotionState")
      .innerText = randomEmotion;

    document.getElementById("fillerWords")
      .innerText = randomFiller;

  }, 3000);

}

// SCROLL TO MOCK INTERVIEW

function scrollToMockInterview(){

  document.getElementById("mockInterview")
    .scrollIntoView({

      behavior: "smooth"

    });
}
function scrollToArena(){

  const arenaSection =
    document.getElementById("arena");

  if(arenaSection){

    arenaSection.scrollIntoView({

      behavior: "smooth"

    });

  }
}
