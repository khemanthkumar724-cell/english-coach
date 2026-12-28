
"use strict";

/* VOCALRISE — PART 1: DATA AND SECURITY */

const LANGS = [
  "English", "Telugu", "Hindi",
  "Tamil", "Kannada", "Malayalam"
];

const modules = [
  ["grammar","📚","Grammar Academy","Learn grammar from basics to advanced."],
  ["vocabulary","🧠","Vocabulary Builder","Build useful words and expressions."],
  ["dictionary","📖","Dictionary","Explore meanings and examples."],
  ["converter","🌐","Language Converter","Practise expressing ideas in English."],
  ["speaking","🎙️","Speaking Room","Practise speaking with prompts."],
  ["listening","🎧","Listening Room","Train your listening comprehension."],
  ["pronunciation","🗣️","Pronunciation","Practise clear English pronunciation."],
  ["accent","🇺🇸","Accent Academy","Explore American and Indian English."],
  ["story","✍️","Storytelling","Learn to tell stories in English."],
  ["sentence","✨","Sentence Improver","Improve everyday sentences."],
  ["email","✉️","Email Writing","Write professional emails."],
  ["presentation","📊","Presentation Academy","Build presentation skills."],
  ["roleplay","🎭","Role Play","Practise real-life conversations."],
  ["professional","💼","Professional English","Communicate confidently at work."],
  ["tax","🧾","US Tax English","Practise tax and accounting vocabulary."],
  ["mistakes","📝","Mistake Notebook","Save and review mistakes."],
  ["revision","🔁","Revision Room","Review what you have learned."],
  ["progress","📈","Progress Tracker","Track your learning journey."]
];

const vocab = [
 ["Accurate","Correct and free from mistakes.","Please provide accurate information.","Exact"],
 ["Clarify","Make something easier to understand.","Could you clarify this point?","Explain"],
 ["Deadline","The latest time something must be completed.","We must meet the deadline.","Due date"],
 ["Efficient","Working well without wasting time.","This is an efficient process.","Productive"],
 ["Evaluate","Judge or assess something.","We need to evaluate the results.","Assess"],
 ["Maintain","Keep something at the same level or condition.","Maintain a daily study routine.","Preserve"],
 ["Reliable","Able to be trusted.","We need reliable information.","Dependable"],
 ["Significant","Important or meaningful.","There is a significant difference.","Important"],
 ["Implement","Put a plan into action.","We will implement the new process.","Apply"],
 ["Clarification","An explanation that makes something clear.","Thank you for the clarification.","Explanation"],
 ["Comprehensive","Including all important details.","Please prepare a comprehensive report.","Complete"],
 ["Compliance","Following rules or requirements.","Tax compliance is important.","Adherence"]
];

const lessons = {
 grammar: [
  ["Parts of Speech","Nouns name people, places, things or ideas. Verbs show actions or states. Adjectives describe nouns. Adverbs describe verbs, adjectives or other adverbs."],
  ["Present Simple","Use the base verb for I/you/we/they. Add s or es for he/she/it. Example: She works every day."],
  ["Present Continuous","Use am/is/are + verb-ing for an action happening now. Example: I am learning English."],
  ["Present Perfect","Use have/has + past participle. Example: I have completed the task."],
  ["Past Simple","Use the past form for a completed past action. Example: I attended the meeting yesterday."],
  ["Past Continuous","Use was/were + verb-ing for an ongoing past action. Example: I was studying at 8 PM."],
  ["Future Forms","Use will + base verb or be going to + base verb. Example: I will call you tomorrow."],
  ["Articles","Use a/an for a nonspecific singular countable noun and the for a specific noun."],
  ["Prepositions","Examples: in the office, on Monday, at 9 AM."],
  ["Subject-Verb Agreement","The employee works. The employees work."],
  ["Active and Passive Voice","Active: The team prepared the report. Passive: The report was prepared by the team."],
  ["Direct and Indirect Speech","Direct: She said, 'I am busy.' Indirect: She said that she was busy."]
 ],
 tax: [
  ["Taxpayer","A person or entity responsible for tax obligations."],
  ["Deduction","An amount that may reduce taxable income when permitted by tax law."],
  ["Taxable Income","Income used to calculate tax after applicable adjustments and deductions."],
  ["Filing Status","A category used to determine applicable tax rules and rates for an individual."],
  ["Partnership","A business entity generally treated as a pass-through for US federal income tax purposes."],
  ["Form 1065","The US Return of Partnership Income, generally filed by partnerships."],
  ["Schedule K-1","A schedule reporting a partner's share of relevant partnership tax items."],
  ["Basis","A tax measurement used in determining gain, loss and other tax consequences."],
  ["Allocation","The assignment of income, deductions, credits or other items to partners."],
  ["Reconciliation","Comparing records and explaining differences."]
 ],
 professional: [
  ["Polite Requests","Could you please review this when you have a moment?"],
  ["Giving Updates","I have completed the initial review and am working on the remaining items."],
  ["Asking Questions","Could you help me understand the requirement?"],
  ["Following Up","I am following up on the information requested below."],
  ["Explaining Delays","The task is taking longer than expected because additional review is required."]
 ]
};

const questions = [
 ["Choose the correct sentence.",["She go to work every day.","She goes to work every day.","She going to work every day."],1],
 ["I ___ studying English now.",["am","is","are"],0],
 ["They have lived here ___ 2020.",["for","since","from"],1],
 ["He is interested ___ learning.",["on","at","in"],2],
 ["Choose the correct past tense.",["I see him yesterday.","I saw him yesterday.","I seen him yesterday."],1],
 ["If I had time, I ___ travel.",["will","would","am"],1],
 ["The report ___ by the manager.",["was prepared","prepared","is prepare"],0],
 ["She said that she ___ busy.",["is","was","be"],1],
 ["Neither of the answers ___ correct.",["are","were","is"],2],
 ["I look forward to ___ from you.",["hear","hearing","heard"],1]
];

const prompts = [
 "Introduce yourself and describe your daily routine.",
 "Talk about a goal you want to achieve this year.",
 "Describe a challenge you solved.",
 "Explain something you learned recently.",
 "Describe your work responsibilities.",
 "Talk about a person who inspires you."
];

const roleplays = [
 ["Manager","Your manager asks for an update on a pending task. Explain the status and next steps."],
 ["Colleague","A colleague needs help understanding a process. Explain it politely."],
 ["Client","A client asks why additional information is required. Explain clearly and professionally."],
 ["Interview","The interviewer asks: Tell me about yourself and your strengths."],
 ["Everyday","You meet someone new. Introduce yourself and continue a friendly conversation."]
];

/* Safe default data and local storage recovery */

function defaultData() {
  return {
    minutes: 0,
    words: [],
    mistakes: [],
    completed: [],
    practice: [],
    language: "English",
    accent: "American English"
  };
}

function loadData() {
  const defaults = defaultData();

  try {
    const raw = localStorage.getItem("vocalrise_data");
    if (!raw) return defaults;

    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
      throw new Error("Invalid saved data");
    }

    return {
      minutes: Number.isFinite(saved.minutes) && saved.minutes >= 0
        ? saved.minutes : 0,
      words: Array.isArray(saved.words)
        ? saved.words.filter(i => Number.isInteger(i) && i >= 0 && i < vocab.length) : [],
      mistakes: Array.isArray(saved.mistakes)
        ? saved.mistakes.filter(m => m && typeof m.w === "string" && typeof m.r === "string") : [],
      completed: Array.isArray(saved.completed)
        ? saved.completed.filter(x => typeof x === "string") : [],
      practice: Array.isArray(saved.practice)
        ? saved.practice.filter(x => x && typeof x.text === "string") : [],
      language: LANGS.includes(saved.language) ? saved.language : "English",
      accent: ["American English","Indian English"].includes(saved.accent)
        ? saved.accent : "American English"
    };
  } catch (error) {
    try {
      const oldData = localStorage.getItem("vocalrise_data");
      if (oldData) localStorage.setItem("vocalrise_data_recovery", oldData);
    } catch (storageError) {
      // Storage may be unavailable. Continue with safe defaults.
    }
    alert("VocalRise could not read saved progress. A recovery copy was attempted. Please check your exported backup if you had one.");
    return defaults;
  }
}

let data = loadData();
let current = "home";
let currentRecognition = null;

function save() {
  try {
    localStorage.setItem("vocalrise_data", JSON.stringify(data));
    return true;
  } catch (error) {
    alert("Your browser could not save progress. Check available device storage and browser settings.");
    return false;
  }
}

function el(id) {
  return document.getElementById(id);
}

function safe(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
  }[c]));
}

function heading(title, desc = "") {
  return `<h1>${title}</h1>${desc ? `<p class="muted">${desc}</p>` : ""}`;
}

function card(title, body) {
  return `<section class="card"><h3>${title}</h3>${body}</section>`;
}

function nav() {
  const items = [["home","🏠 Home"], ...modules.map(m => [m[0],m[2]])];
  el("nav").innerHTML = items.map(x =>
    `<button class="${current === x[0] ? "active" : ""}"
      onclick="go('${x[0]}')">${safe(x[1])}</button>`
  ).join("");
}

function go(id) {
  const allowed = ["home", ...modules.map(m => m[0])];
  if (!allowed.includes(id)) return;
  stopSpeech(false);
  current = id;
  nav();
  render();
}

/* VOCALRISE — PART 2: APPLICATION SCREENS AND LEARNING */

function addTime(minutes = 5) {
  data.minutes += minutes;
  save();
}

function complete(name) {
  if (!data.completed.includes(name)) {
    data.completed.push(name);
    save();
  }
}

function render() {
  const app = el("app");
  if (!app) {
    alert("VocalRise could not find the main app area. Please check index.html.");
    return;
  }

  const screens = {
    home: renderHome,
    grammar: () => renderLessons("grammar", "Grammar Academy", lessons.grammar),
    vocabulary: renderVocabulary,
    dictionary: renderDictionary,
    converter: renderConverter,
    speaking: renderSpeaking,
    listening: renderListening,
    pronunciation: renderPronunciation,
    accent: renderAccent,
    story: renderStory,
    sentence: renderSentence,
    email: renderEmail,
    presentation: renderPresentation,
    roleplay: renderRoleplay,
    professional: () => renderLessons("professional", "Professional English", lessons.professional),
    tax: () => renderLessons("tax", "US Tax English", lessons.tax),
    mistakes: renderMistakes,
    revision: renderRevision,
    progress: renderProgress
  };

  (screens[current] || renderHome)();
}

function renderHome() {
  const app = el("app");
  app.innerHTML = `
    ${heading("Welcome to VocalRise 👋","Learn. Speak. Grow.")}
    <div class="grid">
      ${card("Your learning time",`<h2>${data.minutes} minutes</h2>`)}
      ${card("Words saved",`<h2>${data.words.length}</h2>`)}
      ${card("Lessons completed",`<h2>${data.completed.length}</h2>`)}
      ${card("Mistakes saved",`<h2>${data.mistakes.length}</h2>`)}
    </div>
    ${card("Your daily mission",`
      <p>Learn something new, practise speaking and review your mistakes.</p>
      <button onclick="go('grammar')">Start learning</button>
      <button onclick="go('speaking')">Speaking practice</button>
      <button onclick="go('progress')">View progress</button>
    `)}
    ${card("Your preferences",`
      <label for="language">Explanation language</label>
      <select id="language" onchange="changeLanguage(this.value)">
        ${LANGS.map(x => `<option ${data.language === x ? "selected" : ""}>${safe(x)}</option>`).join("")}
      </select>
      <p class="muted">Your selected language is saved on this device.</p>
    `)}
    ${card("Placement test",`
      <p>Check your current English knowledge with 10 questions.</p>
      <button onclick="startTest()">Start placement test</button>
    `)}
  `;
}

function renderLessons(key, title, list) {
  const app = el("app");
  app.innerHTML = `
    ${heading(title,"Study each topic and mark it complete after learning.")}
    ${list.map((item,i) => `
      <section class="card">
        <h3>${i+1}. ${safe(item[0])}</h3>
        <p>${safe(item[1])}</p>
        <button onclick="markLesson('${safe(key + ":" + item[0])}')">
          ${data.completed.includes(key + ":" + item[0]) ? "Completed ✓" : "Mark as completed"}
        </button>
      </section>
    `).join("")}
  `;
}

function markLesson(name) {
  complete(name);
  render();
}

function renderVocabulary() {
  el("app").innerHTML = `
    ${heading("Vocabulary Builder","Learn useful words and practise using them.")}
    ${vocab.map((v,i) => `
      <section class="card">
        <h3>${i+1}. ${safe(v[0])}</h3>
        <p><b>Meaning:</b> ${safe(v[1])}</p>
        <p><b>Example:</b> ${safe(v[2])}</p>
        <p><b>Similar word:</b> ${safe(v[3])}</p>
        <button onclick="saveWord(${i})">
          ${data.words.includes(i) ? "Saved ✓" : "Save word"}
        </button>
      </section>
    `).join("")}
  `;
}

function renderDictionary() {
  el("app").innerHTML = `
    ${heading("Dictionary","Search the built-in learning vocabulary.")}
    ${card("Search a word",`
      <input id="dictionaryInput" placeholder="Enter an English word">
      <button onclick="dictionarySearch()">Search</button>
      <div id="dictionaryResult"></div>
    `)}
    <p class="muted">This starter dictionary contains the words in the Vocabulary Builder.</p>
  `;
}

function renderConverter() {
  el("app").innerHTML = `
    ${heading("Language Converter","Practise turning your thoughts into natural English.")}
    ${card("Your sentence",`
      <textarea id="convertInput" rows="4" placeholder="Write your sentence in your preferred language..."></textarea>
      <button onclick="convert()">Get practice guidance</button>
      <div id="convertResult"></div>
    `)}
    <p class="muted">This free version provides a practice space. It does not connect to an online translation or AI service.</p>
  `;
}

function renderSpeaking() {
  el("app").innerHTML = `
    ${heading("Speaking Room","Speak aloud and build confidence.")}
    ${card("Today's speaking prompt",`
      <p id="speakingPrompt">${safe(prompts[Math.floor(Math.random()*prompts.length)])}</p>
      <button onclick="newPrompt()">New prompt</button>
      <button onclick="speakPrompt()">Listen to prompt</button>
    `)}
    ${card("Your speaking practice",`
      <p>Think about your answer, then speak clearly.</p>
      <button onclick="startSpeech()">Start microphone practice</button>
      <button onclick="stopSpeech()">Stop microphone</button>
      <p id="speechStatus" class="muted">Microphone is not active.</p>
      <div id="speechResult"></div>
    `)}
    <p class="muted">Browser speech recognition may process audio through your browser provider. Use the microphone only when you choose to start.</p>
  `;
}

function renderListening() {
  el("app").innerHTML = `
    ${heading("Listening Room","Listen carefully and answer the question.")}
    ${card("Practice passage",`
      <p id="listeningPassage">Good communication requires patience, clear thinking and regular practice. Every day gives us an opportunity to learn something new and express our ideas more confidently.</p>
      <button onclick="readPassage()">Play passage</button>
      <button onclick="stopSpeech()">Stop audio</button>
    `)}
    ${card("Comprehension question",`
      <p>What does good communication require?</p>
      <input id="listeningAnswer" placeholder="Write your answer">
      <button onclick="listenAnswer()">Check answer</button>
      <div id="listeningResult"></div>
    `)}
  `;
}

function renderPronunciation() {
  el("app").innerHTML = `
    ${heading("Pronunciation Academy","Practise saying useful English words clearly.")}
    ${card("Practise these words",`
      <p>Communication · Opportunity · Professional · Comfortable · Responsibility</p>
      <input id="pronunciationWord" placeholder="Enter a word to hear">
      <button onclick="say(el('pronunciationWord').value)">Listen</button>
      <p class="muted">Listen, repeat slowly and compare your pronunciation.</p>
    `)}
  `;
}

function renderAccent() {
  el("app").innerHTML = `
    ${heading("Accent Academy","Explore American and Indian English pronunciation.")}
    ${card("Choose your practice accent",`
      <select id="accentSelect" onchange="changeAccent(this.value)">
        <option ${data.accent === "American English" ? "selected" : ""}>American English</option>
        <option ${data.accent === "Indian English" ? "selected" : ""}>Indian English</option>
      </select>
      <p>Practise clarity, rhythm, stress and natural speaking. Both accents are valid forms of English.</p>
      <button onclick="say('Good morning. How are you doing today?')">Listen to an example</button>
    `)}
  `;
}

function renderStory() {
  el("app").innerHTML = `
    ${heading("Storytelling Academy","Learn to organise ideas into a clear story.")}
    ${card("Story structure",`
      <ol>
        <li>Introduction: Who and where?</li>
        <li>Situation: What happened?</li>
        <li>Challenge: What was difficult?</li>
        <li>Action: What did you do?</li>
        <li>Conclusion: What did you learn?</li>
      </ol>
      <textarea id="storyInput" rows="6" placeholder="Write your short story here..."></textarea>
      <button onclick="saveNotes('Story', 'storyInput')">Save practice</button>
    `)}
  `;
}

function renderSentence() {
  el("app").innerHTML = `
    ${heading("Sentence Improver","Practise making sentences clearer and more professional.")}
    ${card("Improve your sentence",`
      <textarea id="sentenceInput" rows="3" placeholder="Enter your sentence..."></textarea>
      <button onclick="improve()">Review sentence</button>
      <div id="sentenceResult"></div>
    `)}
    <p class="muted">The free version gives you a place to practise and review your own writing. It does not use an AI service.</p>
  `;
}

function renderEmail() {
  el("app").innerHTML = `
    ${heading("Email Writing Academy","Practise professional email structure.")}
    ${card("Write an email",`
      <input id="emailSubject" placeholder="Email subject">
      <textarea id="emailInput" rows="7" placeholder="Dear ...&#10;&#10;Write your email here...&#10;&#10;Regards,"></textarea>
      <button onclick="emailPreview()">Preview email</button>
      <div id="emailResult"></div>
    `)}
    ${card("Useful phrases",`
      <p>Thank you for your email.</p>
      <p>Could you please provide the requested information?</p>
      <p>Please let me know if you need any clarification.</p>
      <p>I appreciate your assistance.</p>
    `)}
  `;
}

function renderPresentation() {
  el("app").innerHTML = `
    ${heading("Presentation Academy","Build confidence when presenting ideas.")}
    ${card("Presentation structure",`
      <ol>
        <li>Greet the audience.</li>
        <li>Introduce your topic.</li>
        <li>Explain three key points.</li>
        <li>Give an example.</li>
        <li>Summarise and invite questions.</li>
      </ol>
      <textarea id="presentationInput" rows="6" placeholder="Write your presentation notes..."></textarea>
      <button onclick="saveNotes('Presentation', 'presentationInput')">Save practice</button>
    `)}
  `;
}

function renderRoleplay() {
  el("app").innerHTML = `
    ${heading("Role Play","Practise conversations for real-life situations.")}
    ${roleplays.map((r,i) => `
      <section class="card">
        <h3>${safe(r[0])}</h3>
        <p>${safe(r[1])}</p>
        <button onclick="rolePrompt(${i})">Practise this situation</button>
      </section>
    `).join("")}
    <div id="roleplayArea"></div>
  `;
}

function renderMistakes() {
  el("app").innerHTML = `
    ${heading("Mistake Notebook","Record mistakes and learn from them.")}
    ${card("Add a mistake",`
      <input id="mistakeWrong" placeholder="Original sentence or mistake">
      <input id="mistakeRight" placeholder="Correct sentence">
      <button onclick="addMistake()">Save mistake</button>
    `)}
    ${data.mistakes.length ? data.mistakes.map((m,i) => `
      <section class="card">
        <p><b>Original:</b> ${safe(m.w)}</p>
        <p><b>Correction:</b> ${safe(m.r)}</p>
        <button onclick="deleteMistake(${i})">Delete</button>
      </section>
    `).join("") : "<p>No mistakes saved yet. Add one after your next practice.</p>"}
  `;
}

function renderRevision() {
  el("app").innerHTML = `
    ${heading("Revision Room","Review saved words, mistakes and completed lessons.")}
    ${card("Saved vocabulary",`
      ${data.words.length
        ? data.words.map(i => `<p><b>${safe(vocab[i][0])}</b> — ${safe(vocab[i][1])}</p>`).join("")
        : "<p>No saved words yet.</p>"}
    `)}
    ${card("Recent practice",`
      ${data.practice.length
        ? data.practice.slice(-10).reverse().map(p => `<p><b>${safe(p.type)}:</b> ${safe(p.text)}</p>`).join("")
        : "<p>No saved practice yet.</p>"}
    `)}
    ${card("Completed lessons",`
      <p>${data.completed.length} lessons or topics completed.</p>
      ${data.completed.map(x => `<p>✓ ${safe(x)}</p>`).join("")}
    `)}
  `;
}

function renderProgress() {
  el("app").innerHTML = `
    ${heading("Your Progress","Your learning progress is stored in this browser on this device.")}
    <div class="grid">
      ${card("Learning time",`<h2>${data.minutes} minutes</h2>`)}
      ${card("Vocabulary",`<h2>${data.words.length} words</h2>`)}
      ${card("Completed topics",`<h2>${data.completed.length}</h2>`)}
      ${card("Mistakes reviewed",`<h2>${data.mistakes.length}</h2>`)}
    </div>
    ${card("Your learning data",`
      <button onclick="exportData()">Export my progress</button>
      <button onclick="resetData()">Erase my progress</button>
      <p class="muted">Export a backup before erasing your progress. Clearing browser data may also remove saved progress.</p>
    `)}
  `;
}

/* VOCALRISE — PART 3: ACTIONS AND FINAL INITIALISATION */

function changeLanguage(value) {
  if (!LANGS.includes(value)) return;
  data.language = value;
  save();
  render();
}

function changeAccent(value) {
  if (!["American English","Indian English"].includes(value)) return;
  data.accent = value;
  save();
}

function saveWord(index) {
  if (!Number.isInteger(index) || !vocab[index]) return;

  if (!data.words.includes(index)) {
    data.words.push(index);
    save();
  }
  render();
}

function dictionarySearch() {
  const input = el("dictionaryInput");
  const result = el("dictionaryResult");
  if (!input || !result) return;

  const word = input.value.trim().toLowerCase();
  const found = vocab.find(v => v[0].toLowerCase() === word);

  result.innerHTML = found
    ? `<section class="card">
        <h3>${safe(found[0])}</h3>
        <p>${safe(found[1])}</p>
        <p><b>Example:</b> ${safe(found[2])}</p>
        <p><b>Similar word:</b> ${safe(found[3])}</p>
       </section>`
    : "<p>Word not found in the built-in dictionary. Try the Vocabulary Builder.</p>";
}

function convert() {
  const input = el("convertInput");
  const result = el("convertResult");
  if (!input || !result) return;

  const sentence = input.value.trim();
  if (!sentence) {
    result.textContent = "Please enter a sentence first.";
    return;
  }

  result.innerHTML = `
    <section class="card">
      <h3>Your practice sentence</h3>
      <p>${safe(sentence)}</p>
      <p>Try expressing the same idea in simple, clear English.</p>
      <p>Check your sentence for correct grammar, word order and polite expressions.</p>
    </section>
  `;
  addTime(2);
}

function say(text) {
  if (!text || !("speechSynthesis" in window)) {
    alert("Speech playback is not supported by this browser.");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(String(text));
  utterance.lang = data.accent === "American English" ? "en-US" : "en-IN";
  utterance.rate = 0.9;

  window.speechSynthesis.speak(utterance);
}

function speakPrompt() {
  const prompt = el("speakingPrompt");
  if (prompt) say(prompt.textContent);
}

function newPrompt() {
  const prompt = el("speakingPrompt");
  if (!prompt) return;

  const next = prompts[Math.floor(Math.random() * prompts.length)];
  prompt.textContent = next;
}

function readPassage() {
  const passage = el("listeningPassage");
  if (passage) say(passage.textContent);
}

function listenAnswer() {
  const input = el("listeningAnswer");
  const result = el("listeningResult");
  if (!input || !result) return;

  const answer = input.value.trim().toLowerCase();

  if (!answer) {
    result.textContent = "Please enter your answer.";
    return;
  }

  const correct = ["patience", "clear thinking", "regular practice"];
  const matches = correct.filter(x => answer.includes(x));

  result.innerHTML = matches.length
    ? "<p>Good work! Your answer includes an important idea. ✓</p>"
    : "<p>Review the passage. Good communication requires patience, clear thinking and regular practice.</p>";

  addTime(2);
}

function startSpeech() {
  const status = el("speechStatus");
  const output = el("speechResult");

  if (!status || !output) return;

  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!Recognition) {
    status.textContent = "Speech recognition is not supported in this browser. You can still practise by speaking aloud.";
    return;
  }

  stopSpeech(false);

  const recognition = new Recognition();
  currentRecognition = recognition;

  recognition.lang = data.accent === "American English" ? "en-US" : "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  status.textContent = "Microphone practice is starting. Speak now.";
  output.textContent = "";

  recognition.onresult = event => {
    const transcript = event.results?.[0]?.[0]?.transcript || "";
    output.textContent = transcript ? "You said: " + transcript : "No speech detected.";
    if (transcript) addTime(2);
  };

  recognition.onerror = event => {
    status.textContent = "Speech recognition issue: " + safe(event.error || "unknown error");
  };

  recognition.onend = () => {
    if (currentRecognition === recognition) {
      currentRecognition = null;
      status.textContent = "Microphone practice ended.";
    }
  };

  try {
    recognition.start();
  } catch (error) {
    currentRecognition = null;
    status.textContent = "Could not start microphone practice. Please try again.";
  }
}

function stopSpeech(updateStatus = true) {
  if (currentRecognition) {
    const recognition = currentRecognition;
    currentRecognition = null;

    try {
      recognition.stop();
    } catch (error) {
      // Recognition may already have stopped.
    }
  }

  if (updateStatus) {
    const status = el("speechStatus");
    if (status) status.textContent = "Microphone practice stopped.";
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function saveNotes(type, inputId) {
  const input = el(inputId);
  if (!input) return;

  const value = input.value.trim();
  if (!value) {
    alert("Please write something before saving.");
    return;
  }

  data.practice.push({
    type: String(type),
    text: value.slice(0, 5000),
    date: new Date().toISOString()
  });

  save();
  alert("Your practice has been saved on this device.");
  render();
}

function improve() {
  const input = el("sentenceInput");
  const result = el("sentenceResult");
  if (!input || !result) return;

  const sentence = input.value.trim();

  if (!sentence) {
    result.textContent = "Please enter a sentence first.";
    return;
  }

  result.innerHTML = `
    <section class="card">
      <h3>Your sentence</h3>
      <p>${safe(sentence)}</p>
      <h3>Self-review checklist</h3>
      <ul>
        <li>Does the sentence begin with a capital letter?</li>
        <li>Is the grammar correct?</li>
        <li>Is the message clear?</li>
        <li>Is the tone appropriate?</li>
        <li>Does it end with correct punctuation?</li>
      </ul>
      <button onclick="savePracticeText('Sentence', 'sentenceInput')">Save for revision</button>
    </section>
  `;
}

function savePracticeText(type, inputId) {
  const input = el(inputId);
  if (!input || !input.value.trim()) return;

  data.practice.push({
    type: String(type),
    text: input.value.trim().slice(0, 5000),
    date: new Date().toISOString()
  });

  save();
  alert("Saved for revision.");
}

function emailPreview() {
  const subject = el("emailSubject");
  const input = el("emailInput");
  const result = el("emailResult");

  if (!subject || !input || !result) return;

  if (!subject.value.trim() || !input.value.trim()) {
    result.textContent = "Please enter both the subject and email content.";
    return;
  }

  result.innerHTML = `
    <section class="card">
      <h3>Email preview</h3>
      <p><b>Subject:</b> ${safe(subject.value)}</p>
      <p>${safe(input.value).replace(/\n/g, "<br>")}</p>
      <button onclick="saveEmailPractice()">Save email practice</button>
    </section>
  `;
}

function saveEmailPractice() {
  const subject = el("emailSubject");
  const input = el("emailInput");
  if (!subject || !input) return;

  data.practice.push({
    type: "Email",
    text: "Subject: " + subject.value.trim() + "\n" + input.value.trim(),
    date: new Date().toISOString()
  });

  save();
  alert("Email practice saved.");
}

function rolePrompt(index) {
  if (!roleplays[index]) return;

  const role = roleplays[index];

  const area = el("roleplayArea");
  if (!area) return;

  area.innerHTML = `
    <section class="card">
      <h3>${safe(role[0])} practice</h3>
      <p>${safe(role[1])}</p>
      <textarea id="roleAnswer" rows="5" placeholder="Write your response..."></textarea>
      <button onclick="saveRole()">Save response</button>
    </section>
  `;

  area.scrollIntoView({ behavior: "smooth", block: "start" });
}

function saveRole() {
  const input = el("roleAnswer");
  if (!input || !input.value.trim()) {
    alert("Please write your response first.");
    return;
  }

  data.practice.push({
    type: "Role Play",
    text: input.value.trim().slice(0, 5000),
    date: new Date().toISOString()
  });

  save();
  alert("Your role-play response has been saved.");
}

function addMistake() {
  const wrong = el("mistakeWrong");
  const right = el("mistakeRight");

  if (!wrong || !right || !wrong.value.trim() || !right.value.trim()) {
    alert("Please enter both the original and corrected sentences.");
    return;
  }

  data.mistakes.push({
    w: wrong.value.trim().slice(0, 1000),
    r: right.value.trim().slice(0, 1000)
  });

  save();
  render();
}

function deleteMistake(index) {
  if (!Number.isInteger(index) || !data.mistakes[index]) return;

  if (!confirm("Delete this saved mistake?")) return;

  data.mistakes.splice(index, 1);
  save();
  render();
}

function startTest() {
  const app = el("app");

  let html = heading("English Placement Test", "Choose one answer for each question.");

  questions.forEach((q,i) => {
    html += `
      <section class="card">
        <h3>${i+1}. ${safe(q[0])}</h3>
        ${q[1].map((option,j) => `
          <label class="option">
            <input type="radio" name="question${i}" value="${j}">
            ${safe(option)}
          </label>
        `).join("")}
      </section>
    `;
  });

  html += `<button onclick="submitTest()">Submit test</button>`;
  app.innerHTML = html;
}

function submitTest() {
  let score = 0;
  let unanswered = 0;

  questions.forEach((q,i) => {
    const selected = document.querySelector(`input[name="question${i}"]:checked`);

    if (!selected) {
      unanswered++;
    } else if (Number(selected.value) === q[2]) {
      score++;
    }
  });

  if (unanswered) {
    alert("Please answer all " + questions.length + " questions before submitting.");
    return;
  }

  const level = score >= 8 ? "Advanced" : score >= 5 ? "Intermediate" : "Beginner";

  el("app").innerHTML = `
    ${heading("Your test result 🎉","Your starting point for learning English.")}
    <section class="card">
      <h2>${score} / ${questions.length}</h2>
      <h3>${level}</h3>
      <p>Use this result as a learning guide, not as an official English certification.</p>
      <button onclick="go('grammar')">Continue learning</button>
      <button onclick="go('home')">Return home</button>
    </section>
  `;

  addTime(5);
}

function exportData() {
  try {
    const blob = new Blob(
      [JSON.stringify(data, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "vocalrise-progress-backup.json";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (error) {
    alert("Could not export your progress. Please try again.");
  }
}

function resetData() {
  if (!confirm("Are you sure you want to erase all your VocalRise progress on this device? Export a backup first if you want to keep it.")) {
    return;
  }

  try {
    localStorage.removeItem("vocalrise_data");
    data = defaultData();
    stopSpeech();
    render();
    nav();
    alert("Your VocalRise progress has been erased from this browser.");
  } catch (error) {
    alert("The browser could not erase the saved data.");
  }
}

/* START VOCALRISE */

nav();
render();
