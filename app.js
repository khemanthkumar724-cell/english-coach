
/* =========================================
   ELOQUIRA — APPLICATION ENGINE
   Version 1.0 | Local-first foundation
========================================= */

"use strict";

const Eloquira = (() => {
  const STORAGE_KEY = "eloquira_progress_v1";

  const modules = {
    speaking: {
      title: "Speaking",
      subtitle: "Build confidence through communication.",
      icon: "🎙️",
      level: "Beginner",
      lesson: "Introduce yourself",
      description:
        "Learn to introduce yourself naturally in American English.",
      example:
        "Hi! My name is Alex. I work in an office, and I'm learning English to communicate more confidently.",
      task:
        "Introduce yourself in 3–5 sentences. Include your name, what you do and why you are learning English."
    },

    grammar: {
      title: "Grammar",
      subtitle: "Build strong sentence foundations.",
      icon: "📘",
      level: "Beginner",
      lesson: "Understanding basic sentences",
      description:
        "A basic English sentence commonly follows Subject + Verb + Object.",
      example:
        "I read books. (I = Subject, read = Verb, books = Object.)",
      task:
        "Identify the correct sentence structure."
    },

    vocabulary: {
      title: "Vocabulary",
      subtitle: "Learn words you can actually use.",
      icon: "📚",
      level: "Beginner",
      lesson: "Everyday vocabulary",
      description:
        "Learn useful words through meanings and real-life examples.",
      example:
        "Confident — feeling sure about your abilities. Example: I feel confident when I speak English.",
      task:
        "Choose the correct meaning of the word confident."
    },

    listening: {
      title: "Listening",
      subtitle: "Understand natural English.",
      icon: "🎧",
      level: "Beginner",
      lesson: "Understanding a conversation",
      description:
        "Read this short American English conversation aloud, then answer the question.",
      example:
        "Alex: Hey, how's it going?\nSam: Pretty good! How about you?\nAlex: I'm doing well, thanks!",
      task:
        "How does Sam respond to Alex's greeting?"
    },

    reading: {
      title: "Reading",
      subtitle: "Understand English through stories.",
      icon: "📖",
      level: "Beginner",
      lesson: "A simple everyday story",
      description:
        "Read carefully and understand the meaning of each sentence.",
      example:
        "Every morning, Maya wakes up at seven. She makes breakfast, gets ready for work and takes the bus to her office.",
      task:
        "What does Maya take to get to her office?"
    },

    writing: {
      title: "Writing",
      subtitle: "Express your thoughts clearly.",
      icon: "✍️",
      level: "Beginner",
      lesson: "Write about your day",
      description:
        "Start with simple sentences. Focus on communicating your ideas clearly.",
      example:
        "Today, I woke up early. I had breakfast and went to work.",
      task:
        "Write three sentences about your daily routine."
    }
  };

  function loadProgress() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {
        completed: {},
        attempts: 0,
        writing: []
      };
    } catch {
      return {
        completed: {},
        attempts: 0,
        writing: []
      };
    }
  }

  let progress = loadProgress();

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(progress)
      );
    } catch {
      console.warn("Progress could not be saved locally.");
    }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  function getCompletedCount() {
    return Object.keys(progress.completed).filter(
      key => progress.completed[key]
    ).length;
  }

  function showHome() {
    document.querySelectorAll("[data-home-content]")
      .forEach(element => {
        element.hidden = false;
      });

    const view = document.getElementById("route-view");
    if (view) view.remove();

    document.querySelectorAll(".bottom-nav a")
      .forEach(link => {
        link.classList.toggle(
          "active",
          link.dataset.view === "home"
        );
      });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function createView() {
    let view = document.getElementById("route-view");

    if (!view) {
      view = document.createElement("section");
      view.id = "route-view";
      view.className = "lesson-container";
      view.setAttribute("aria-live", "polite");

      const nav = document.querySelector(".bottom-nav");
      nav.parentNode.insertBefore(view, nav);
    }

    return view;
  }

  function hideHome() {
    document.querySelectorAll(".main-content > *")
      .forEach(element => {
        if (
          !element.matches(".topbar, .bottom-nav") &&
          !element.matches("#route-view")
        ) {
          element.hidden = true;
          element.dataset.homeContent = "true";
        }
      });
  }

  function showModule(name) {
    const module = modules[name];
    if (!module) return;

    hideHome();

    const view = createView();

    document.querySelectorAll(".bottom-nav a")
      .forEach(link => {
        link.classList.toggle(
          "active",
          link.dataset.view === name
        );
      });

    view.innerHTML = `
      <button class="btn btn-outline" data-action="home">
        ← Back to home
      </button>

      <div class="section-heading">
        <div>
          <div class="eyebrow">
            ${module.level} • ELOQUIRA LEARNING
          </div>
          <h1>${module.icon} ${module.title}</h1>
          <p>${module.subtitle}</p>
        </div>
      </div>

      <article class="card">
        <span class="badge">${module.level}</span>
        <h2 style="margin-top:15px">
          ${module.lesson}
        </h2>
        <p style="margin-top:10px">
          ${module.description}
        </p>

        <div class="lesson-example">
          <strong>Learn through an example</strong>
          <p style="margin-top:10px;white-space:pre-line">
            ${module.example}
          </p>
        </div>

        ${getActivity(name)}
      </article>
    `;

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getActivity(name) {
    const questions = {
      grammar: {
        question: "Which sentence is grammatically correct?",
        options: [
          "She go to work.",
          "She goes to work.",
          "She going to work."
        ],
        answer: 1,
        explanation:
          "With he, she and it in the simple present, we usually add -s or -es to the main verb."
      },

      vocabulary: {
        question: "What does confident mean?",
        options: [
          "Feeling sure about your abilities.",
          "Feeling very tired.",
          "Feeling confused."
        ],
        answer: 0,
        explanation:
          "Confident means feeling sure about yourself or your abilities."
      },

      listening: {
        question: "How does Sam respond to Alex's greeting?",
        options: [
          "Pretty good!",
          "I am going home.",
          "See you tomorrow."
        ],
        answer: 0,
        explanation:
          "'Pretty good!' is a natural, casual response to 'How's it going?'"
      },

      reading: {
        question: "How does Maya get to her office?",
        options: [
          "By car.",
          "By bus.",
          "On foot."
        ],
        answer: 1,
        explanation:
          "The story says that Maya takes the bus to her office."
      }
    };

    if (questions[name]) {
      const q = questions[name];

      return `
        <div style="margin-top:24px">
          <div class="eyebrow">YOUR FIRST EXERCISE</div>
          <h3>${q.question}</h3>

          <div style="display:grid;gap:10px;margin-top:18px">
            ${q.options.map((option, index) => `
              <button
                type="button"
                class="btn btn-outline"
                style="justify-content:flex-start;text-align:left"
                data-answer="${index}"
                data-module="${name}"
              >
                ${String.fromCharCode(65 + index)}.
                ${option}
              </button>
            `).join("")}
          </div>

          <div id="exercise-feedback"
               aria-live="polite"
               style="margin-top:16px"></div>

          <div id="exercise-explanation"
               hidden
               class="lesson-example">
            ${q.explanation}
          </div>
        </div>
      `;
    }

    if (name === "speaking") {
      return `
        <div style="margin-top:24px">
          <div class="eyebrow">YOUR SPEAKING PRACTICE</div>
          <h3>${modules.speaking.task}</h3>

          <div class="form-group" style="margin-top:18px">
            <label for="practice-response">
              Your introduction
            </label>
            <textarea
              id="practice-response"
              class="form-control"
              rows="5"
              placeholder="Hi! My name is..."
            ></textarea>
          </div>

          <button class="btn btn-primary"
                  data-action="save-speaking">
            Save my practice
          </button>

          <p id="practice-feedback"
             aria-live="polite"
             style="margin-top:12px"></p>

          <p style="margin-top:12px;font-size:12px">
            Tip: Read your response aloud. Microphone-based
            speaking feedback will require a separate,
            deliberately activated feature.
          </p>
        </div>
      `;
    }

    if (name === "writing") {
      return `
        <div style="margin-top:24px">
          <div class="eyebrow">YOUR WRITING PRACTICE</div>
          <h3>${modules.writing.task}</h3>

          <div class="form-group" style="margin-top:18px">
            <label for="writing-response">
              Your writing
            </label>
            <textarea
              id="writing-response"
              class="form-control"
              rows="6"
              placeholder="Today, I..."
            ></textarea>
          </div>

          <button class="btn btn-primary"
                  data-action="save-writing">
            Save my writing
          </button>

          <p id="writing-feedback"
             aria-live="polite"
             style="margin-top:12px"></p>
        </div>
      `;
    }

    return "";
  }

  function answerQuestion(button) {
    const moduleName = button.dataset.module;
    const selected = Number(button.dataset.answer);

    const questions = {
      grammar: 1,
      vocabulary: 0,
      listening: 0,
      reading: 1
    };

    const correct = selected === questions[moduleName];

    progress.attempts++;

    if (correct) {
      progress.completed[moduleName] = true;
    }

    saveProgress();

    const feedback = document.getElementById(
      "exercise-feedback"
    );

    const explanation = document.getElementById(
      "exercise-explanation"
    );

    document.querySelectorAll("[data-answer]")
      .forEach(option => {
        option.disabled = true;
      });

    feedback.innerHTML = correct
      ? `<span class="badge badge-success">
           Correct! Well done.
         </span>`
      : `<span class="badge">
           Not quite. Review the explanation.
         </span>`;

    explanation.hidden = false;
  }

  function savePractice(type) {
    const input = document.getElementById(
      type === "writing"
        ? "writing-response"
        : "practice-response"
    );

    const feedback = document.getElementById(
      type === "writing"
        ? "writing-feedback"
        : "practice-feedback"
    );

    const value = input.value.trim();

    if (!value) {
      feedback.textContent =
        "Please write your response before saving.";
      return;
    }

    progress.writing.push({
      type,
      response: value,
      date: new Date().toISOString()
    });

    progress.completed[type === "writing"
      ? "writing"
      : "speaking"] = true;

    saveProgress();

    feedback.textContent =
      "Your practice has been saved on this device.";

    input.value = "";
  }

  function showProgress() {
    hideHome();

    const view = createView();
    const completed = getCompletedCount();

    view.innerHTML = `
      <button class="btn btn-outline" data-action="home">
        ← Back to home
      </button>

      <div class="section-heading">
        <div>
          <div class="eyebrow">YOUR JOURNEY</div>
          <h1>Your progress</h1>
          <p>Track your learning activity on this device.</p>
        </div>
      </div>

      <div class="card">
        <h3>Completed learning areas</h3>
        <h1 style="margin:15px 0">
          ${completed} / 6
        </h1>
        <div class="progress-track">
          <div class="progress-fill"
               style="width:${completed / 6 * 100}%">
          </div>
        </div>

        <p style="margin-top:15px">
          Exercise attempts: ${progress.attempts}
        </p>

        <p style="margin-top:8px">
          Saved practice entries: ${progress.writing.length}
        </p>
      </div>

      <div class="card">
        <h3>Privacy</h3>
        <p style="margin-top:8px">
          Your progress is stored locally in this browser.
          It is not synced between different devices or users.
        </p>
        <button class="btn btn-outline"
                style="margin-top:16px"
                data-action="reset-progress">
          Reset my progress
        </button>
      </div>
    `;
  }

  function resetProgress() {
    const confirmed = window.confirm(
      "Are you sure you want to erase your ELOQUIRA progress on this device?"
    );

    if (!confirmed) return;

    progress = {
      completed: {},
      attempts: 0,
      writing: []
    };

    saveProgress();
    showProgress();
  }

  function handleClick(event) {
    const answer = event.target.closest("[data-answer]");

    if (answer) {
      answerQuestion(answer);
      return;
    }

    const action = event.target.closest("[data-action]");

    if (action) {
      const name = action.dataset.action;

      if (name === "home") showHome();
      if (name === "start-learning") showModule("speaking");
      if (name === "save-speaking") savePractice("speaking");
      if (name === "save-writing") savePractice("writing");
      if (name === "reset-progress") resetProgress();

      return;
    }

    const navigation = event.target.closest("[data-view]");

    if (navigation) {
      event.preventDefault();

      const name = navigation.dataset.view;

      if (name === "home") showHome();
      else if (name === "progress") showProgress();
      else showModule(name);
    }
  }

  function init() {
    document.addEventListener("click", handleClick);
  }

  return { init };
})();

document.addEventListener("DOMContentLoaded", () => {
  Eloquira.init();
});
