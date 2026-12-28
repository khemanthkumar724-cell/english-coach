
"use strict";

const Eloquira = (() => {
  const STORAGE_KEY = "eloquira_progress_v1";

  const modules = {
    speaking: {
      title: "Speaking",
      icon: "🎙️",
      subtitle: "Build confidence through communication.",
      lesson: "Introduce yourself",
      description: "Learn to introduce yourself naturally in American English.",
      example: "Hi! My name is Alex. I work in an office, and I'm learning English to communicate more confidently.",
      task: "Introduce yourself in 3–5 sentences. Include your name, what you do and why you are learning English."
    },
    grammar: {
      title: "Grammar",
      icon: "📘",
      subtitle: "Build strong sentence foundations.",
      lesson: "Understanding basic sentences",
      description: "A basic English sentence commonly follows Subject + Verb + Object.",
      example: "I read books. (I = Subject, read = Verb, books = Object.)",
      task: "Identify the correct sentence structure."
    },
    vocabulary: {
      title: "Vocabulary",
      icon: "📚",
      subtitle: "Learn words you can actually use.",
      lesson: "Everyday vocabulary",
      description: "Learn useful words through meanings and real-life examples.",
      example: "Confident — feeling sure about your abilities. Example: I feel confident when I speak English.",
      task: "Choose the correct meaning of confident."
    },
    listening: {
      title: "Listening",
      icon: "🎧",
      subtitle: "Understand natural English.",
      lesson: "Understanding a conversation",
      description: "Listen to or read this short American English conversation.",
      example: "Alex: Hey, how's it going?\nSam: Pretty good! How about you?\nAlex: I'm doing well, thanks!",
      task: "How does Sam respond to Alex's greeting?"
    },
    reading: {
      title: "Reading",
      icon: "📖",
      subtitle: "Understand English through stories.",
      lesson: "A simple everyday story",
      description: "Read carefully and understand the meaning of each sentence.",
      example: "Every morning, Maya wakes up at seven. She makes breakfast, gets ready for work and takes the bus to her office.",
      task: "What does Maya take to get to her office?"
    },
    writing: {
      title: "Writing",
      icon: "✍️",
      subtitle: "Express your thoughts clearly.",
      lesson: "Write about your day",
      description: "Start with simple sentences. Focus on communicating your ideas clearly.",
      example: "Today, I woke up early. I had breakfast and went to work.",
      task: "Write three sentences about your daily routine."
    }
  };

  const exercises = {
    grammar: {
      question: "Which sentence is grammatically correct?",
      options: ["She go to work.", "She goes to work.", "She going to work."],
      answer: 1,
      explanation: "With he, she and it in the simple present, we usually add -s or -es to the verb."
    },
    vocabulary: {
      question: "What does confident mean?",
      options: ["Feeling sure about your abilities.", "Feeling very tired.", "Feeling confused."],
      answer: 0,
      explanation: "Confident means feeling sure about yourself or your abilities."
    },
    listening: {
      question: "How does Sam respond to Alex's greeting?",
      options: ["Pretty good!", "I am going home.", "See you tomorrow."],
      answer: 0,
      explanation: "'Pretty good!' is a natural, casual response to 'How's it going?'"
    },
    reading: {
      question: "How does Maya get to her office?",
      options: ["By car.", "By bus.", "On foot."],
      answer: 1,
      explanation: "The story says that Maya takes the bus to her office."
    }
  };

  function loadProgress() {
    const empty = { completed: {}, attempts: 0, entries: [] };

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved || typeof saved !== "object") return empty;

      return {
        completed: saved.completed || {},
        attempts: Number(saved.attempts) || 0,
        entries: Array.isArray(saved.entries)
          ? saved.entries
          : Array.isArray(saved.writing)
            ? saved.writing
            : []
      };
    } catch {
      return empty;
    }
  }

  let progress = loadProgress();

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.error("Could not save progress:", error);
    }
  }

  function createView() {
    let view = document.getElementById("route-view");

    if (!view) {
      view = document.createElement("section");
      view.id = "route-view";
      view.className = "lesson-container";
      view.setAttribute("aria-live", "polite");

      const main = document.querySelector(".main-content");
      const nav = document.querySelector(".bottom-nav");

      if (!main) {
        console.error("ELOQUIRA: Main content was not found.");
        return null;
      }

      if (nav && nav.parentNode === main) {
        main.insertBefore(view, nav);
      } else {
        main.appendChild(view);
      }
    }

    return view;
  }

  function updateNavigation(name) {
    document.querySelectorAll(".bottom-nav [data-view]").forEach(link => {
      link.classList.toggle("active", link.dataset.view === name);
    });
  }

  function hideHome() {
    document.querySelectorAll(".main-content > *").forEach(element => {
      if (!element.matches(".topbar, .bottom-nav, #route-view")) {
        element.hidden = true;
        element.dataset.homeContent = "true";
      }
    });
  }

  function showHome() {
    document.querySelectorAll("[data-home-content]").forEach(element => {
      element.hidden = false;
    });

    document.getElementById("route-view")?.remove();
    updateNavigation("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showModule(name) {
    const module = modules[name];
    if (!module) return;

    hideHome();

    const view = createView();
    if (!view) return;

    updateNavigation(name);

    view.innerHTML = `
      <button type="button" class="btn btn-outline" data-action="home">
        ← Back to home
      </button>

      <div class="section-heading">
        <div>
          <div class="eyebrow">ELOQUIRA LEARNING</div>
          <h1>${module.icon} ${module.title}</h1>
          <p>${module.subtitle}</p>
        </div>
      </div>

      <article class="card">
        <span class="badge">Beginner</span>
        <h2 style="margin-top:15px">${module.lesson}</h2>
        <p style="margin-top:10px">${module.description}</p>

        <div class="lesson-example">
          <strong>Learn through an example</strong>
          <p style="margin-top:10px;white-space:pre-line">${module.example}</p>
        </div>

        ${getActivity(name)}
      </article>
    `;

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getActivity(name) {
    if (exercises[name]) {
      const q = exercises[name];

      return `
        <div style="margin-top:24px">
          <div class="eyebrow">YOUR FIRST EXERCISE</div>
          <h3>${q.question}</h3>

          <div style="display:grid;gap:10px;margin-top:18px">
            ${q.options.map((option, index) => `
              <button type="button"
                class="btn btn-outline"
                style="justify-content:flex-start;text-align:left"
                data-answer="${index}"
                data-module="${name}">
                ${String.fromCharCode(65 + index)}. ${option}
              </button>
            `).join("")}
          </div>

          <div id="exercise-feedback" aria-live="polite" style="margin-top:16px"></div>
          <div id="exercise-explanation" hidden class="lesson-example">
            ${q.explanation}
          </div>

          <button type="button" class="btn btn-outline"
            data-action="retry-exercise" style="margin-top:14px" hidden>
            Try again
          </button>
        </div>
      `;
    }

    if (name === "speaking" || name === "writing") {
      const speaking = name === "speaking";
      const id = speaking ? "practice-response" : "writing-response";

      return `
        <div style="margin-top:24px">
          <div class="eyebrow">${speaking ? "SPEAKING PRACTICE" : "WRITING PRACTICE"}</div>
          <h3>${moduleTask(name)}</h3>

          <div class="form-group" style="margin-top:18px">
            <label for="${id}">${speaking ? "Your introduction" : "Your writing"}</label>
            <textarea id="${id}" class="form-control" rows="6"
              placeholder="${speaking ? "Hi! My name is..." : "Today, I..."}"></textarea>
          </div>

          <button type="button" class="btn btn-primary"
            data-action="${speaking ? "save-speaking" : "save-writing"}">
            Save my ${speaking ? "practice" : "writing"}
          </button>

          <p id="${speaking ? "practice" : "writing"}-feedback"
            aria-live="polite" style="margin-top:12px"></p>

          ${speaking ? `
            <div class="lesson-example" style="margin-top:18px">
              <strong>Speaking tutor preview</strong>
              <p style="margin-top:8px">Real-time AI voice tutoring will be added through a secure AI connection in a later upgrade.</p>
            </div>
          ` : ""}
        </div>
      `;
    }

    return "";
  }

  function moduleTask(name) {
    return modules[name].task;
  }

  function answerQuestion(button) {
    const name = button.dataset.module;
    const question = exercises[name];

    if (!question || button.disabled) return;

    const selected = Number(button.dataset.answer);
    const correct = selected === question.answer;

    progress.attempts++;

    if (correct) {
      progress.completed[name] = true;
    }

    saveProgress();

    document.querySelectorAll("[data-answer]").forEach(option => {
      option.disabled = true;
    });

    const feedback = document.getElementById("exercise-feedback");
    const explanation = document.getElementById("exercise-explanation");
    const retry = document.querySelector('[data-action="retry-exercise"]');

    feedback.textContent = correct
      ? "Correct! Well done. 🎉"
      : "Not quite. Review the explanation and try again.";

    explanation.hidden = false;
    retry.hidden = false;
  }

  function retryExercise() {
    document.querySelectorAll("[data-answer]").forEach(option => {
      option.disabled = false;
    });

    const feedback = document.getElementById("exercise-feedback");
    const explanation = document.getElementById("exercise-explanation");
    const retry = document.querySelector('[data-action="retry-exercise"]');

    if (feedback) feedback.textContent = "";
    if (explanation) explanation.hidden = true;
    if (retry) retry.hidden = true;
  }

  function savePractice(type) {
    const speaking = type === "speaking";
    const input = document.getElementById(
      speaking ? "practice-response" : "writing-response"
    );

    const feedback = document.getElementById(
      speaking ? "practice-feedback" : "writing-feedback"
    );

    if (!input || !feedback) return;

    const value = input.value.trim();

    if (!value) {
      feedback.textContent = "Please enter your response before saving.";
      return;
    }

    progress.entries.push({
      type,
      response: value,
      date: new Date().toISOString()
    });

    progress.completed[type] = true;
    saveProgress();

    feedback.textContent = "Your practice has been saved on this device.";
    input.value = "";
  }

  function showProgress() {
    hideHome();

    const view = createView();
    if (!view) return;

    updateNavigation("progress");

    const completed = Object.values(progress.completed)
      .filter(Boolean).length;

    view.innerHTML = `
      <button type="button" class="btn btn-outline" data-action="home">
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
        <h1 style="margin:15px 0">${completed} / 6</h1>

        <div class="progress-track">
          <div class="progress-fill" style="width:${completed / 6 * 100}%"></div>
        </div>

        <p style="margin-top:15px">Exercise attempts: ${progress.attempts}</p>
        <p style="margin-top:8px">Saved practice entries: ${progress.entries.length}</p>
      </div>

      <div class="card">
        <h3>Privacy</h3>
        <p style="margin-top:8px">
          Your progress is stored locally in this browser.
          It is not synced between different devices or users.
        </p>
        <button type="button" class="btn btn-outline"
          style="margin-top:16px" data-action="reset-progress">
          Reset my progress
        </button>
      </div>
    `;

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetProgress() {
    if (!window.confirm("Erase your ELOQUIRA progress on this device?")) return;

    progress = { completed: {}, attempts: 0, entries: [] };
    saveProgress();
    showProgress();
  }

  function handleClick(event) {
    const target = event.target instanceof Element
      ? event.target
      : event.target.parentElement;

    if (!target) return;

    const answer = target.closest("[data-answer]");
    if (answer) {
      answerQuestion(answer);
      return;
    }

    const action = target.closest("[data-action]");
    if (action) {
      const name = action.dataset.action;

      if (name === "home") showHome();
      else if (name === "start-learning") showModule("speaking");
      else if (name === "save-speaking") savePractice("speaking");
      else if (name === "save-writing") savePractice("writing");
      else if (name === "reset-progress") resetProgress();
      else if (name === "retry-exercise") retryExercise();

      return;
    }

    const navigation = target.closest("[data-view]");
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
    console.log("ELOQUIRA application loaded successfully.");
  }

  return { init };
})();

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", Eloquira.init);
} else {
  Eloquira.init();
}
