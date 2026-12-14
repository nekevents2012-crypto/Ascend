/* =========================================================
   ASCEND Frontend Prototype — Application Logic
   All progress lives in session memory (no permanent saving)
   ========================================================= */

// 1. COURSE CATALOGUE DATA
const COURSE_DATA = {
  biology: {
    id: "biology",
    title: "Biology — Foundations of Life",
    shortTitle: "Biology",
    tag: "Life Sciences",
    description: "Explore cellular structures, biomolecules, energy pathways, genetics, and ecosystems.",
    methodLabel: "Concept Mastery + Diagnostic Quiz",
    topics: [
      {
        id: "bio-1",
        title: "Cell Structure & Microscopy",
        description: "Prokaryotes vs. eukaryotes, organelle functions, and membrane transport.",
        skills: ["Organelles", "Osmosis", "Cell Theory"],
        status: "completed"
      },
      {
        id: "bio-2",
        title: "Biomolecules & Enzymes",
        description: "Carbohydrates, lipids, proteins, nucleic acids, and enzyme catalysis.",
        skills: ["Active Site", "Amino Acids", "ATP"],
        status: "completed"
      },
      {
        id: "bio-3",
        title: "Cellular Respiration & Photosynthesis",
        description: "How organisms convert light and glucose into usable cellular energy.",
        skills: ["Glycolysis", "Chloroplast", "Mitochondria"],
        status: "in-progress"
      },
      {
        id: "bio-4",
        title: "Genetics & DNA Replication",
        description: "DNA base pairing, transcription, translation, and Mendelian inheritance.",
        skills: ["DNA Polymerase", "mRNA", "Punnett Squares"],
        status: "not-started"
      },
      {
        id: "bio-5",
        title: "Ecology & Evolution",
        description: "Natural selection, trophic energy flow, and population dynamics.",
        skills: ["Adaptation", "Food Webs", "Speciation"],
        status: "not-started"
      }
    ],
    quiz: [
      {
        question: "Which organelle is primarily responsible for producing ATP through aerobic cellular respiration?",
        options: ["Golgi apparatus", "Mitochondrion", "Lysosome", "Ribosome"],
        correctIndex: 1,
        explanation: "Mitochondria carry out the citric acid cycle and oxidative phosphorylation to generate most of a eukaryotic cell's ATP."
      },
      {
        question: "During DNA replication, which base pairs with Adenine (A)?",
        options: ["Cytosine (C)", "Guanine (G)", "Thymine (T)", "Uracil (U)"],
        correctIndex: 2,
        explanation: "In DNA, Adenine pairs with Thymine via two hydrogen bonds (Uracil replaces Thymine only in RNA)."
      },
      {
        question: "What happens to the rate of an enzyme-catalyzed reaction if temperature rises far above its optimum?",
        options: [
          "The enzyme denatures and loses its active site shape",
          "The enzyme turns into a carbohydrate",
          "Reaction speed increases infinitely",
          "Substrate molecules disappear"
        ],
        correctIndex: 0,
        explanation: "Excess heat breaks weak hydrogen and ionic bonds holding the protein's 3D shape, denaturing the active site."
      },
      {
        question: "Which process moves water across a semipermeable membrane from lower to higher solute concentration?",
        options: ["Active transport", "Osmosis", "Endocytosis", "Translation"],
        correctIndex: 1,
        explanation: "Osmosis is the passive diffusion of water across a selectively permeable membrane down its water potential gradient."
      }
    ]
  },

  programming: {
    id: "programming",
    title: "Programming — Zero to Developer",
    shortTitle: "Programming",
    tag: "Software Engineering",
    description: "Build coding fluency from Python basics and web foundations to JavaScript debugging and mini projects.",
    methodLabel: "Coding Challenges + Live Evaluation",
    topics: [
      {
        id: "prog-1",
        title: "Python Fundamentals",
        description: "Variables, loops, functions, lists, dictionaries, and clean problem decomposition.",
        skills: ["Variables", "Loops", "Functions"],
        status: "completed"
      },
      {
        id: "prog-2",
        title: "HTML and CSS",
        description: "Semantic markup, Flexbox/Grid responsive layouts, and accessible styling.",
        skills: ["Semantic HTML", "Flexbox", "Responsive CSS"],
        status: "in-progress"
      },
      {
        id: "prog-3",
        title: "JavaScript Essentials",
        description: "DOM manipulation, arrays, objects, events, and asynchronous logic.",
        skills: ["DOM Events", "Array Methods", "ES6+"],
        status: "not-started"
      },
      {
        id: "prog-4",
        title: "Coding Exercises",
        description: "Algorithmic drills covering string processing, filtering, and aggregation.",
        skills: ["Problem Solving", "Edge Cases"],
        status: "not-started"
      },
      {
        id: "prog-5",
        title: "Debugging Challenges",
        description: "Identify off-by-one errors, scope issues, and broken conditional logic.",
        skills: ["Trace Logic", "Unit Checks"],
        status: "not-started"
      },
      {
        id: "prog-6",
        title: "Small Practical Projects",
        description: "Combine HTML, CSS, and JS to build interactive mini web apps.",
        skills: ["Task Tracker", "Calculator", "Portfolio Card"],
        status: "not-started"
      }
    ],
    challenges: [
      {
        id: "js-coding",
        type: "js",
        badge: "JavaScript • Coding Exercise",
        title: "Sum Even Numbers",
        prompt: "Write a function named sumEven(numbers) that returns the sum of all even integers in an array.",
        starterCode: `function sumEven(numbers) {\n  // Write your solution below\n  let total = 0;\n  for (const n of numbers) {\n    if (n % 2 === 0) {\n      total += n;\n    }\n  }\n  return total;\n}`,
        functionName: "sumEven",
        tests: [
          { input: [[1, 2, 3, 4, 6]], expected: 12, label: "sumEven([1, 2, 3, 4, 6]) === 12" },
          { input: [[1, 3, 5]], expected: 0, label: "sumEven([1, 3, 5]) === 0" },
          { input: [[-2, 4, 7]], expected: 2, label: "sumEven([-2, 4, 7]) === 2" }
        ]
      },
      {
        id: "js-debug",
        type: "js",
        badge: "JavaScript • Debugging Challenge",
        title: "Fix the Buggy Factorial Function",
        prompt: "This factorial(n) function has two bugs (wrong initial total and off-by-one loop limit). Fix it so factorial(5) returns 120 and factorial(0) returns 1.",
        starterCode: `function factorial(n) {\n  let result = 0; // Bug 1\n  for (let i = 1; i < n; i++) { // Bug 2\n    result *= i;\n  }\n  return result;\n}`,
        functionName: "factorial",
        tests: [
          { input: [5], expected: 120, label: "factorial(5) === 120" },
          { input: [1], expected: 1, label: "factorial(1) === 1" },
          { input: [0], expected: 1, label: "factorial(0) === 1" }
        ]
      },
      {
        id: "html-css",
        type: "html",
        badge: "HTML & CSS • Practical Mini-Project",
        title: "Build a Styled Profile Card",
        prompt: "Create an HTML snippet containing an <h2> heading and a <button> inside a container, styled with CSS.",
        starterCode: `<style>\n  .mini-card {\n    font-family: sans-serif;\n    background: #0f172a;\n    color: #f8fafc;\n    padding: 16px;\n    border-radius: 10px;\n  }\n  .mini-btn {\n    background: #3b82f6;\n    color: white;\n    border: none;\n    padding: 8px 14px;\n    border-radius: 6px;\n  }\n</style>\n<div class="mini-card">\n  <h2>Alex Rivera</h2>\n  <p>Aspiring Full-Stack Developer</p>\n  <button class="mini-btn">Follow</button>\n</div>`
      },
      {
        id: "python-basics",
        type: "python-check",
        badge: "Python Fundamentals • Structure Check",
        title: "Filter Passing Scores",
        prompt: "Define a Python function count_passing(scores) that loops through scores and counts values >= 60. (Evaluated via local syntax/structure checks—no Python server is connected in this prototype.)",
        starterCode: `def count_passing(scores):\n    passed = 0\n    for score in scores:\n        if score >= 60:\n            passed += 1\n    return passed`
      }
    ]
  },

  guitar: {
    id: "guitar",
    title: "Guitar — Beginner to Performer",
    shortTitle: "Guitar",
    tag: "Music & Performance",
    description: "Master posture, open chords, rhythm strumming, smooth transitions, theory basics, and full songs.",
    methodLabel: "Rhythm Drills + Media Self-Review",
    topics: [
      {
        id: "gtr-1",
        title: "Guitar Fundamentals",
        description: "Parts of the guitar, tuning (EADGBE), posture, pick grip, and fretting hand ergonomics.",
        skills: ["Standard Tuning", "Fret Placement", "Posture"],
        status: "completed"
      },
      {
        id: "gtr-2",
        title: "Basic Open Chords",
        description: "Clean fretting for Em, Am, C, G, and D without string buzz.",
        skills: ["Em & Am", "G & C", "D Major"],
        status: "in-progress"
      },
      {
        id: "gtr-3",
        title: "Strumming Patterns",
        description: "Keep steady wrist motion using downstrokes and upstrokes in 4/4 time.",
        skills: ["D-D-U-U-D-U", "Subdivision", "Timing"],
        status: "not-started"
      },
      {
        id: "gtr-4",
        title: "Chord Transitions",
        description: "Anchor-finger techniques and 1-minute chord change drills.",
        skills: ["Anchor Fingers", "G to C", "D to Em"],
        status: "not-started"
      },
      {
        id: "gtr-5",
        title: "Music Theory Basics",
        description: "Major scale intervals, chord construction (1-3-5), and common I–V–vi–IV progressions.",
        skills: ["Intervals", "Triads", "Key of G"],
        status: "not-started"
      },
      {
        id: "gtr-6",
        title: "Song Practice",
        description: "Play along with full 4-chord acoustic arrangements at performance tempo.",
        skills: ["Backing Rhythm", "Dynamics", "Performance"],
        status: "not-started"
      }
    ],
    chords: [
      { name: "Em", fullName: "E Minor", frets: [0, 2, 2, 0, 0, 0], fingers: ["", "2", "3", "", "", ""], tip: "Use fingers 2 and 3 on the A and D strings, 2nd fret." },
      { name: "G", fullName: "G Major", frets: [3, 2, 0, 0, 0, 3], fingers: ["2", "1", "", "", "", "3"], tip: "Curve your fingers so the open D, G, and B strings ring clearly." },
      { name: "C", fullName: "C Major", frets: [-1, 3, 2, 0, 1, 0], fingers: ["", "3", "2", "", "1", ""], tip: "Mute or skip the low E string (6th string) when strumming." },
      { name: "D", fullName: "D Major", frets: [-1, -1, 0, 2, 3, 2], fingers: ["", "", "", "1", "3", "2"], tip: "Strum only the top 4 strings (D, G, B, high E)." },
      { name: "Am", fullName: "A Minor", frets: [-1, 0, 2, 2, 1, 0], fingers: ["", "", "2", "3", "1", ""], tip: "Keep your thumb behind the neck to avoid touching the high E string." }
    ],
    strummingPatterns: [
      { name: "Pop Standard (4/4)", steps: ["D", "-", "D", "U", "-", "U", "D", "U"] },
      { name: "Steady Folk", steps: ["D", "-", "D", "U", "D", "-", "D", "U"] },
      { name: "Driving Rock Eighth", steps: ["D", "U", "D", "U", "D", "U", "D", "U"] }
    ]
  }
};

// 2. SESSION APPLICATION STATE (In-memory only)
function createInitialState() {
  return {
    activePage: "dashboard",
    activeCourse: "biology",
    profile: {
      name: "Alex Morgan",
      focus: "biology",
      level: "Beginner",
      goal: "Build strong foundations across cell biology, JavaScript problem-solving, and clean open-chord guitar transitions.",
      weeklyHours: 6
    },
        roadmapState: {
      biology: COURSE_DATA.biology.topics.map(t => ({ ...t, status: "not-started" })),
      programming: COURSE_DATA.programming.topics.map(t => ({ ...t, status: "not-started" })),
      guitar: COURSE_DATA.guitar.topics.map(t => ({ ...t, status: "not-started" }))
    },
    bioQuiz: {
      questions: [],
      currentIndex: 0,
      selectedOption: null,
      score: 0,
      answeredCount: 0
    },
    programmingPractice: {
      selectedChallengeId: "js-coding",
      codeDrafts: {}
    },
    guitarPractice: {
      selectedChord: "Em",
      selectedPatternIndex: 0,
      bpm: 80,
      isPlayingMetronome: false,
      currentBeat: -1,
      mediaUrl: null,
      mediaType: null,
      mediaName: null,
      selfNotes: ""
    },
    activityLog: [
      { text: "Started session in ASCEND Prototype", time: "Just now" },
      { text: "Completed Biology: Biomolecules & Enzymes", time: "Session start" },
      { text: "Completed Programming: Python Fundamentals", time: "Session start" }
    ],
    mentorMessages: [
      {
        sender: "mentor",
        text: "Welcome to ASCEND! Ask me anything about programming—I'll teach step by step and adapt to your level.",
        time: "Session start"
      }
    ],
    mentorLanguage: "python",
    mentorLevel: "beginner",
    mentorIsLoading: false
  };
}

let state = createInitialState();
let metronomeTimer = null;
let audioCtx = null;
let mediaRecorder = null;
let recordedChunks = [];

// 3. HELPERS
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getCourseProgress(courseId) {
  const topics = state.roadmapState[courseId];
  const completed = topics.filter(t => t.status === "completed").length;
  const percent = Math.round((completed / topics.length) * 100);
  return { completed, total: topics.length, percent };
}

function getOverallProgress() {
  const ids = Object.keys(COURSE_DATA);
  let done = 0;
  let total = 0;
  ids.forEach(id => {
    const p = getCourseProgress(id);
    done += p.completed;
    total += p.total;
  });
  return Math.round((done / total) * 100);
}

function addActivity(text) {
  const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  state.activityLog.unshift({ text, time: now });
  if (state.activityLog.length > 6) state.activityLog.pop();
}

// 4. NAVIGATION
const pageTitles = {
  dashboard: "Dashboard",
  mentor: "AI Mentor",
  roadmap: "Learning Roadmap",
  practice: "Practice Studio",
  profile: "Profile & Goals"
};

function navigateTo(pageId) {
  state.activePage = pageId;

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.page === pageId);
  });

  document.querySelectorAll(".page").forEach(section => {
    section.classList.toggle("active", section.id === `page-${pageId}`);
  });

  document.getElementById("pageTitle").textContent = pageTitles[pageId] || "ASCEND";

  // Close mobile sidebar if open
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").classList.remove("open");

  // Stop guitar metronome if user leaves Practice page
  if (pageId !== "practice" && state.guitarPractice.isPlayingMetronome) {
    stopMetronome();
  }

  renderCurrentPage();
}

function renderCurrentPage() {
  if (state.activePage === "dashboard") renderDashboard();
  if (state.activePage === "mentor") renderMentorChat();
  if (state.activePage === "roadmap") renderRoadmap();
  if (state.activePage === "practice") renderPractice();
  if (state.activePage === "profile") renderProfile();
}

// 5. DASHBOARD RENDERING
function renderDashboard() {
  document.getElementById("welcomeHeading").textContent = `Welcome back, ${state.profile.name}`;
  const overall = getOverallProgress();
  document.getElementById("dashboardOverallPercent").textContent = `${overall}%`;
  document.getElementById("dashboardOverallBar").style.width = `${overall}%`;

  document.getElementById("dashboardCurrentGoal").textContent = state.profile.goal;
  document.getElementById("dashboardStudyTarget").textContent = `Target: ${state.profile.weeklyHours} hrs/week`;
  document.getElementById("dashboardActiveCourseBadge").textContent = `Focus: ${COURSE_DATA[state.profile.focus].shortTitle}`;

  // Recent Activity
  const activityEl = document.getElementById("dashboardActivityList");
  activityEl.innerHTML = state.activityLog
    .map(item => `
      <li class="activity-item">
        <span>${escapeHtml(item.text)}</span>
        <span class="muted-small">${escapeHtml(item.time)}</span>
      </li>
    `)
    .join("");

  // Courses Grid
  const grid = document.getElementById("dashboardCoursesGrid");
  grid.innerHTML = Object.values(COURSE_DATA)
    .map(course => {
      const prog = getCourseProgress(course.id);
      return `
        <article class="card">
          <div class="card-header">
            <span class="badge badge-blue">${escapeHtml(course.tag)}</span>
            <span class="muted-small">${prog.completed}/${prog.total} topics</span>
          </div>
          <h4 style="margin-bottom: 6px;">${escapeHtml(course.title)}</h4>
          <p class="muted-small" style="margin-bottom: 14px;">${escapeHtml(course.description)}</p>
          <div class="progress-track" style="margin-bottom: 8px;">
            <div class="progress-fill" style="width: ${prog.percent}%"></div>
          </div>
          <div class="card-header" style="margin-bottom: 14px;">
            <span class="muted-small">${escapeHtml(course.methodLabel)}</span>
            <strong>${prog.percent}%</strong>
          </div>
          <div class="form-actions">
            <button class="btn btn-secondary" onclick="openCoursePage('${course.id}', 'roadmap')">Roadmap</button>
            <button class="btn btn-primary" onclick="openCoursePage('${course.id}', 'practice')">Practice</button>
          </div>
        </article>
      `;
    })
    .join("");
}

window.openCoursePage = function (courseId, page) {
  state.activeCourse = courseId;
  document.getElementById("globalCourseSelect").value = courseId;
  navigateTo(page);
};

// 6. AI MENTOR (DeepSeek backend)
function renderMentorChat() {
  const container = document.getElementById("mentorMessages");
  container.innerHTML = state.mentorMessages
    .map(msg => `
      <div class="msg-row ${msg.sender}">
        <div class="msg-bubble">${formatMentorText(msg.text)}</div>
        <span class="msg-meta">${msg.sender === "user" ? escapeHtml(state.profile.name) : "ASCEND Mentor"} • ${escapeHtml(msg.time)}</span>
      </div>
    `)
    .join("");

  if (state.mentorIsLoading) {
    container.innerHTML += `
      <div class="msg-row mentor">
        <div class="msg-bubble typing-indicator">ASCEND is thinking…</div>
      </div>`;
  }

  container.scrollTop = container.scrollHeight;
}

function formatMentorText(text) {
  const safe = escapeHtml(text);
  return safe.replace(/```(\w*)\n?([\s\S]*?)```/g, (_, lang, code) => {
    return `<pre><code class="lang-${escapeHtml(lang || "text")}">${code.trim()}</code></pre>`;
  }).replace(/\n/g, "<br>");
}

async function handleMentorSend(text) {
  const trimmed = text.trim();
  if (!trimmed || state.mentorIsLoading) return;

  const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  state.mentorMessages.push({ sender: "user", text: trimmed, time: now });
  state.mentorIsLoading = true;
  renderMentorChat();

  const apiMessages = state.mentorMessages
    .filter(m => !m.text.startsWith("Welcome to ASCEND"))
    .map(m => ({
      role: m.sender === "user" ? "user" : "assistant",
      content: m.text
    }));

  try {
    const res = await fetch("/api/mentor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: apiMessages,
        language: state.mentorLanguage,
        level: state.mentorLevel
      })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Request failed.");

    state.mentorMessages.push({
      sender: "mentor",
      text: data.reply,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    });
  } catch (err) {
    state.mentorMessages.push({
      sender: "mentor",
      text: `⚠️ Error: ${err.message}`,
      time: "now"
    });
  } finally {
    state.mentorIsLoading = false;
    renderMentorChat();
  }
}

window.clearMentorChat = function () {
  state.mentorMessages = [{
    sender: "mentor",
    text: "Chat cleared. What would you like to learn next?",
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }];
  renderMentorChat();
};

window.setMentorLanguage = function (lang) {
  state.mentorLanguage = lang;
};

// 7. LEARNING ROADMAP
function renderCourseTabs(containerId, onSelect) {
  const container = document.getElementById(containerId);
  container.innerHTML = Object.values(COURSE_DATA)
    .map(c => `
      <button class="course-tab ${state.activeCourse === c.id ? "active" : ""}" data-course="${c.id}">
        ${escapeHtml(c.shortTitle)}
      </button>
    `)
    .join("");

  container.querySelectorAll(".course-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      state.activeCourse = btn.dataset.course;
      document.getElementById("globalCourseSelect").value = state.activeCourse;
      onSelect();
    });
  });
}

function renderRoadmap() {
  renderCourseTabs("roadmapCourseTabs", renderRoadmap);

  const course = COURSE_DATA[state.activeCourse];
  const topics = state.roadmapState[state.activeCourse];
  const prog = getCourseProgress(state.activeCourse);

  document.getElementById("roadmapHeaderCard").innerHTML = `
    <div class="card-header">
      <div>
        <span class="badge badge-purple">${escapeHtml(course.tag)}</span>
        <h2 style="margin-top: 6px;">${escapeHtml(course.title)}</h2>
      </div>
      <strong>${prog.completed} / ${prog.total} Checkpoints (${prog.percent}%)</strong>
    </div>
    <p class="muted-small" style="margin-bottom: 12px;">${escapeHtml(course.description)}</p>
    <div class="progress-track">
      <div class="progress-fill" style="width: ${prog.percent}%"></div>
    </div>
  `;

  const statusMeta = {
    "completed": { label: "Completed", badge: "badge-green", nextText: "Mark In Progress" },
    "in-progress": { label: "In Progress", badge: "badge-amber", nextText: "Mark Completed" },
    "not-started": { label: "Not Started", badge: "badge-muted", nextText: "Start Topic" }
  };

  document.getElementById("roadmapTopicsList").innerHTML = topics
    .map((topic, idx) => {
      const meta = statusMeta[topic.status];
      return `
        <div class="topic-card ${topic.status}">
          <div class="topic-main">
            <div class="topic-top">
              <span class="muted-small">Module ${idx + 1}</span>
              <span class="badge ${meta.badge}">${meta.label}</span>
            </div>
            <h3>${escapeHtml(topic.title)}</h3>
            <p class="muted-small" style="margin-top: 4px;">${escapeHtml(topic.description)}</p>
            <div class="topic-skills">
              ${topic.skills.map(s => `<span class
="meta-chip">${escapeHtml(s)}</span>`).join("")}
            </div>
          </div>
          <button class="btn btn-secondary" onclick="cycleTopicStatus('${course.id}', '${topic.id}')">
            ${meta.nextText}
          </button>
        </div>
      `;
    })
    .join("");

}

window.cycleTopicStatus = function (courseId, topicId) {
  const topic = state.roadmapState[courseId].find(t => t.id === topicId);
  if (!topic) return;

  const order = ["not-started", "in-progress", "completed"];
  const nextIndex = (order.indexOf(topic.status) + 1) % order.length;
  topic.status = order[nextIndex];

  addActivity(`Updated ${COURSE_DATA[courseId].shortTitle} — "${topic.title}" to ${topic.status}`);

  // Save to database
  fetch("/api/progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      topicId: topicId,
      isCompleted: topic.status === "completed"
    })
  }).catch(err => console.error("Failed to save progress", err));

  renderRoadmap();
};
// 8. PRACTICE (ADAPTED TO EACH SUBJECT)
function renderPractice() {
  renderCourseTabs("practiceCourseTabs", () => {
    if (state.guitarPractice.isPlayingMetronome) stopMetronome();
    renderPractice();
  });

  const container = document.getElementById("practiceContent");
  if (state.activeCourse === "biology") renderBiologyPractice(container);
  if (state.activeCourse === "programming") renderProgrammingPractice(container);
  if (state.activeCourse === "guitar") renderGuitarPractice(container);
}

// --- 8A. BIOLOGY PRACTICE (Multiple-Choice Quiz) ---
function renderBiologyPractice(container) {
    const quiz = state.bioQuiz.questions.length > 0 ? state.bioQuiz.questions : COURSE_DATA.biology.quiz;
  const qState = state.bioQuiz;

  if (qState.currentIndex >= quiz.length) {
    container.innerHTML = `
      <div class="card">
        <span class="badge badge-green">Quiz Complete</span>
        <h2 style="margin: 10px 0;">You scored ${qState.score} out of ${quiz.length}</h2>
               <p class="muted-small" style="margin-bottom: 18px;">
          Great job reviewing Biology concepts. Ready for a new challenge?
        </p>
                <div class="form-actions" style="margin-top: 20px;">
          <button class="btn btn-primary" id="aiQuizBtn">✨ Generate New AI Quiz</button>
          <button class="btn btn-secondary" onclick="restartBioQuiz()">Restart Current Quiz</button>
        </div>
      </div>
    `;
    return;
  }
  const currentQ = quiz[qState.currentIndex];
  const answered = qState.selectedOption !== null;
  const isCorrect = qState.selectedOption === currentQ.correctIndex;

  container.innerHTML = `
    <div class="card">
      <div class="card-header">
        <span class="badge badge-blue">Biology Quiz • Question ${qState.currentIndex + 1} of ${quiz.length}</span>
        <strong>Session Score: ${qState.score}/${qState.answeredCount}</strong>
      </div>

      <h3 style="margin-bottom: 8px;">${escapeHtml(currentQ.question)}</h3>

      <div class="quiz-options">
        ${currentQ.options
          .map((opt, idx) => {
            let cls = "quiz-option";
            if (answered) {
              if (idx === currentQ.correctIndex) cls += " correct";
              else if (idx === qState.selectedOption) cls += " incorrect";
            }
            return `
              <button class="${cls}" ${answered ? "disabled" : ""} onclick="selectBioOption(${idx})">
                ${escapeHtml(opt)}
              </button>
            `;
          })
          .join("")}
      </div>

      ${
        answered
          ? `
            <div class="feedback-box ${isCorrect ? "success" : "error"}">
              <strong>${isCorrect ? "Correct!" : "Not quite right."}</strong>
              <p style="margin-top: 4px;">${escapeHtml(currentQ.explanation)}</p>
            </div>
            <div style="margin-top: 16px;">
              <button class="btn btn-primary" onclick="nextBioQuestion()">
                ${qState.currentIndex + 1 < quiz.length ? "Next Question" : "View Final Score"}
              </button>
            </div>
          `
          : ""
      }
    </div>
  `;
}

window.selectBioOption = function (optionIndex) {
  if (state.bioQuiz.selectedOption !== null) return;
  state.bioQuiz.selectedOption = optionIndex;
  state.bioQuiz.answeredCount += 1;
   const currentQuiz = state.bioQuiz.questions.length > 0 ? state.bioQuiz.questions : COURSE_DATA.biology.quiz;
  const currentQ = currentQuiz[state.bioQuiz.currentIndex];
  if (optionIndex === currentQ.correctIndex) {
    state.bioQuiz.score += 1;
    addActivity(`Answered Biology Q${state.bioQuiz.currentIndex + 1} correctly`);
  } else {
    addActivity(`Practiced Biology Q${state.bioQuiz.currentIndex + 1}`);
  }
  renderBiologyPractice(document.getElementById("practiceContent"));
};

window.nextBioQuestion = function () {
  state.bioQuiz.currentIndex += 1;
  state.bioQuiz.selectedOption = null;
  renderBiologyPractice(document.getElementById("practiceContent"));
};

window.restartBioQuiz = function () {
  state.bioQuiz = { 
    questions: state.bioQuiz.questions, // Keep the generated questions
    currentIndex: 0, 
    selectedOption: null, 
    score: 0, 
    answeredCount: 0 
  };
  renderBiologyPractice(document.getElementById("practiceContent"));
};
// Global click listener for the dynamic AI Quiz button
document.addEventListener("click", (e) => {
  if (e.target && e.target.id === "aiQuizBtn") {
    if (typeof window.generateAIQuiz === "function") {
      window.generateAIQuiz();
    } else {
      alert("Error: generateAIQuiz function is missing!");
    }
  }
});

window.generateAIQuiz = async function () {
  // Find the current topic we are studying
  const currentTopic = state.roadmapState.biology.find(t => t.status === "in-progress" || t.status === "not-started") || state.roadmapState.biology[0];
  
  const container = document.getElementById("practiceContent");
  container.innerHTML = `
    <div class="card">
      <h3 class="typing-indicator">🧠 ASCEND is generating a fresh quiz on "${escapeHtml(currentTopic.title)}"...</h3>
    </div>
  `;

  try {
    const res = await fetch("/api/quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ course: "Biology", topic: currentTopic.title })
    });
    
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to generate quiz.");

    // Load the new questions into state and reset the quiz progress
    state.bioQuiz.questions = data.questions;
    state.bioQuiz.currentIndex = 0;
    state.bioQuiz.selectedOption = null;
    state.bioQuiz.score = 0;
    state.bioQuiz.answeredCount = 0;

    renderBiologyPractice(container);
  } catch (err) {
    container.innerHTML = `<div class="feedback-box error">Failed to generate quiz: ${escapeHtml(err.message)}</div>`;
  }
};

// --- 8B. PROGRAMMING PRACTICE (Coding & Debugging Challenges) ---
function renderProgrammingPractice(container) {
  const challenges = COURSE_DATA.programming.challenges;
  const selected = challenges.find(c => c.id === state.programmingPractice.selectedChallengeId) || challenges[0];
  const currentCode = state.programmingPractice.codeDrafts[selected.id] ?? selected.starterCode;

  container.innerHTML = `
    <div class="course-tabs">
      ${challenges
        .map(ch => `
          <button class="course-tab ${ch.id === selected.id ? "active" : ""}" onclick="selectProgrammingChallenge('${ch.id}')">
            ${escapeHtml(ch.title)}
          </button>
        `)
        .join("")}
    </div>

    <div class="card">
      <div class="card-header">
        <span class="badge badge-purple">${escapeHtml(selected.badge)}</span>
        <button class="btn-link" onclick="resetProgrammingStarter('${selected.id}')">Reset Starter Code</button>
      </div>
      <h3 style="margin-bottom: 6px;">${escapeHtml(selected.title)}</h3>
      <p class="muted-small" style="margin-bottom: 14px;">${escapeHtml(selected.prompt)}</p>

      <textarea id="codeEditorArea" class="code-editor" spellcheck="false">${escapeHtml(currentCode)}</textarea>

      <div class="form-actions" style="margin-top: 14px;">
        <button class="btn btn-primary" onclick="evaluateProgrammingChallenge('${selected.id}')">
          ${selected.type === "html" ? "Render & Check HTML/CSS" : "Run Evaluation"}
        </button>
      </div>

      <div id="codeEvalOutput"></div>
    </div>
  `;

  document.getElementById("codeEditorArea").addEventListener("input", e => {
    state.programmingPractice.codeDrafts[selected.id] = e.target.value;
  });
}

window.selectProgrammingChallenge = function (challengeId) {
  state.programmingPractice.selectedChallengeId = challengeId;
  renderProgrammingPractice(document.getElementById("practiceContent"));
};

window.resetProgrammingStarter = function (challengeId) {
  delete state.programmingPractice.codeDrafts[challengeId];
  renderProgrammingPractice(document.getElementById("practiceContent"));
};

window.evaluateProgrammingChallenge = function (challengeId) {
  const challenge = COURSE_DATA.programming.challenges.find(c => c.id === challengeId);
  const code = document.getElementById("codeEditorArea").value;
  const outputEl = document.getElementById("codeEvalOutput");

  if (challenge.type === "js") {
    try {
      const factory = new Function(`${code}\nreturn typeof ${challenge.functionName} === "function" ? ${challenge.functionName} : null;`);
      const userFn = factory();

      if (!userFn) {
        outputEl.innerHTML = `<div class="feedback-box error">Could not find function <code>${escapeHtml(challenge.functionName)}</code>.</div>`;
        return;
      }

      let passedAll = true;
      const rows = challenge.tests.map(test => {
        const actual = userFn(...test.input);
        const pass = actual === test.expected;
        if (!pass) passedAll = false;
        return `
          <div class="test-row ${pass ? "pass" : "fail"}">
            <strong>${pass ? "PASS" : "FAIL"}:</strong> ${escapeHtml(test.label)}
            ${pass ? "" : ` (got <code>${escapeHtml(String(actual))}</code>)`}
          </div>
        `;
      });

      outputEl.innerHTML = `<div class="test-results">${rows.join("")}</div>`;
      addActivity(`${passedAll ? "Passed" : "Tested"} Programming challenge: ${challenge.title}`);
    } catch (err) {
      outputEl.innerHTML = `<div class="feedback-box error"><strong>Runtime / Syntax Error:</strong> ${escapeHtml(err.message)}</div>`;
    }
  } else if (challenge.type === "html") {
    const parser = new DOMParser();
    const doc = parser.parseFromString(code, "text/html");
    const hasHeading = Boolean(doc.querySelector("h1, h2, h3"));
    const hasButton = Boolean(doc.querySelector("button"));
    const hasStyle = code.includes("<style") || code.includes("style=");

    outputEl.innerHTML = `
      <div class="test-results">
        <div class="test-row ${hasHeading ? "pass" : "fail"}">${hasHeading ? "PASS" : "FAIL"}: Contains heading tag (&lt;h1&gt;–&lt;h3&gt;)</div>
        <div class="test-row ${hasButton ? "pass" : "fail"}">${hasButton ? "PASS" : "FAIL"}: Contains &lt;button&gt; element</div>
        <div class="test-row ${hasStyle ? "pass" : "fail"}">${hasStyle ? "PASS" : "FAIL"}: Includes CSS styling</div>
      </div>
      <iframe class="preview-frame" sandbox title="Live HTML/CSS Preview"></iframe>
    `;
    outputEl.querySelector("iframe").srcdoc = code;
    addActivity("Previewed HTML & CSS Mini-Project");
  } else if (challenge.type === "python-check") {
    const hasDef = /def\s+count_passing\s*\(\s*\w+\s*\)\s*:/.test(code);
    const hasLoop = /for\s+\w+\s+in\s+/.test(code);
    const hasCondition = />=\s*60/.test(code);
    const hasReturn = /return\s+/.test(code);

    outputEl.innerHTML = `
      <div class="test-results">
        <div class="test-row ${hasDef ? "pass" : "fail"}">${hasDef ? "PASS" : "FAIL"}: Defines <code>def count_passing(scores):</code></div>
        <div class="test-row ${hasLoop ? "pass" : "fail"}">${hasLoop ? "PASS" : "FAIL"}: Iterates with a <code>for</code> loop</div>
        <div class="test-row ${hasCondition ? "pass" : "fail"}">${hasCondition ? "PASS" : "FAIL"}: Checks condition <code>&gt;= 60</code></div>
        <div class="test-row ${hasReturn ? "pass" : "fail"}">${hasReturn ? "PASS" : "FAIL"}: Returns final count</div>
      </div>
      <p class="muted-small" style="margin-top: 8px;">Note: This check validates Python code structure in-browser without executing a Python server.</p>
    `;
    addActivity("Checked Python Fundamentals exercise");
  }
};

// --- 8C. GUITAR PRACTICE (Chords, Web Audio Metronome, Media Self-Review) ---
function createChordSvg(chord) {
  const startX = 20;
  const startY = 18;
  const stringGap = 16;
  const fretGap = 18;
  let svg = `<svg width="120" height="106" viewBox="0 0 120 106" aria-label="${chord.name} chord diagram">`;

  // Fret lines
  for (let f = 0; f <= 4; f++) {
    const y = startY + f * fretGap;
    svg += `<line x1="${startX}" y1="${y}" x2="${startX + 5 * stringGap}" y2="${y}" stroke="${f === 0 ? "#cbd5e1" : "#475569"}" stroke-width="${f === 0 ? 3 : 1}"/>`;
  }
  // String lines + finger dots
  for (let s = 0; s < 6; s++) {
    const x = startX + s * stringGap;
    svg += `<line x1="${x}" y1="${startY}" x2="${x}" y2="${startY + 4 * fretGap}" stroke="#64748b" stroke-width="1.2"/>`;
    const fret = chord.frets[s];
    if (fret === -1) {
      svg += `<text x="${x}" y="12" fill="#f87171" font-size="10" text-anchor="middle">✕</text>`;
    } else if (fret === 0) {
      svg += `<text x="${x}" y="12" fill="#34d399" font-size="10" text-anchor="middle">○</text>`;
    } else {
      const cy = startY + (fret - 0.5) * fretGap;
      svg += `<circle cx="${x}" cy="${cy}" r="6" fill="#8b5cf6"/>`;
      svg += `<text x="${x}" y="${cy + 3}" fill="#fff" font-size="8" text-anchor="middle">${chord.fingers[s]}</text>`;
    }
  }
  svg += `</svg>`;
  return svg;
}

function renderGuitarPractice(container) {
  const gState = state.guitarPractice;
  const chords = COURSE_DATA.guitar.chords;
  const activeChord = chords.find(c => c.name === gState.selectedChord) || chords[0];
  const pattern = COURSE_DATA.guitar.strummingPatterns[gState.selectedPatternIndex];

  container.innerHTML = `
    <div class="grid-two">
      <!-- Chord Reference -->
      <div class="card">
        <div class="card-header">
          <h3>Open Chord Trainer</h3>
          <span class="badge badge-purple">${escapeHtml(activeChord.fullName)}</span>
        </div>
        <p class="muted-small">Click a chord to inspect finger placement.</p>
        <div class="chord-grid">
          ${chords
            .map(c => `
              <div class="chord-card ${c.name === activeChord.name ? "active" : ""}" onclick="selectGuitarChord('${c.name}')">
                <strong>${escapeHtml(c.name)}</strong>
                ${createChordSvg(c)}
              </div>
            `)
            .join("")}
        </div>
        <p class="muted-small" style="margin-top: 12px;"><strong>Practice Tip:</strong> ${escapeHtml(activeChord.tip)}</p>
      </div>

      <!-- Rhythm & Metronome -->
      <div class="card">
        <div class="card-header">
          <h3>Strumming &amp; Metronome</h3>
          <span class="badge badge-blue">Web Audio API</span>
        </div>

        <div class="form-group" style="margin-bottom: 12px;">
          <label for="strumPatternSelect">Strumming Pattern</label>
          <select id="strumPatternSelect" class="text-input" onchange="changeStrumPattern(this.value)">
            ${COURSE_DATA.guitar.strummingPatterns
              .map((p, idx) => `<option value="${idx}" ${idx === gState.selectedPatternIndex ? "selected" : ""}>${escapeHtml(p.name)}</option>`)
              .join("")}
          </select>
        </div>

        <div class="form-group">
          <label for="bpmRange">Tempo: <strong id="bpmValue">${gState.bpm}</strong> BPM</label>
          <input id="bpmRange" type="range" min="50" max="140" value="${gState.bpm}" style="width: 100%;" oninput="updateBpm(this.value)" />
        </div>

        <div id="beatBoxes" class="beat-row">
          ${pattern.steps
            .map((step, idx) => `
              <div class="beat-box ${gState.currentBeat === idx ? "active" : ""}">
                <span>${step}</span>
                <small style="font-size: 0.65rem; opacity: 0.75;">${idx % 2 === 0 ? (idx / 2 + 1) : "&amp;"}</small>
              </div>
            `)
            .join("")}
        </div>

        <button class="btn ${gState.isPlayingMetronome ? "btn-secondary" : "btn-primary"}" onclick="toggleMetronome()">
          ${gState.isPlayingMetronome ? "Stop Metronome" : "Start Metronome Click"}
        </button>

        <div class="notice-banner subtle">
          <strong>Song Progression Drill:</strong> Loop <code>G → D → Em → C</code> (1 bar each) with steady down-up wrist motion.
        </div>
      </div>
    </div>

    <!-- Audio/Video Submission for Practice Review -->
    <div class="card">
      <div class="card-header">
        <h3>Practice Recording &amp; Self-Review</h3>
        <span class="badge badge-amber">Local Playback Only</span>
      </div>
      <div class="notice-banner">
        <strong>Prototype Notice:</strong> Automated AI audio/video pitch or rhythm analysis is not implemented yet. Recordings stay locally in your browser for playback and self-review.
      </div>

      <div class="form-actions" style="margin-bottom: 14px;">
        <button type="button" id="recordAudioBtn" class="btn btn-primary" onclick="toggleAudioRecording()">Record Audio Clip</button>
        <label class="btn btn-secondary" style="display: inline-block;">
          Upload Audio / Video File
          <input type="file" accept="audio/*,video/*" style="display: none;" onchange="handleMediaUpload(event)" />
        </label>
      </div>

      <p id="recordingStatus" class="muted-small"></p>
      <div id="mediaPreviewContainer"></div>

      <div class="form-group" style="margin-top: 14px;">
        <label for="guitarSelfNotes">Self-Review Notes (chord clarity, timing, transitions)</label>
        <textarea id="guitarSelfNotes" rows="2" class="text-input" placeholder="e.g., G to C transition was cleaner at 75 BPM; B string buzzed slightly on D major.">${escapeHtml(gState.selfNotes)}</textarea>
      </div>
    </div>
  `;

  document.getElementById("guitarSelfNotes").addEventListener("input", e => {
    state.guitarPractice.selfNotes = e.target.value;
  });

  renderSavedMediaPreview();
}

window.selectGuitarChord = function (chordName) {
  state.guitarPractice.selectedChord = chordName;
  renderGuitarPractice(document.getElementById("practiceContent"));
};

window.changeStrumPattern = function (index) {
  state.guitarPractice.selectedPatternIndex = Number(index);
  state.guitarPractice.currentBeat = -1;
  renderGuitarPractice(document.getElementById("practiceContent"));
};

window.updateBpm = function (val) {
  state.guitarPractice.bpm = Number(val);
  document.getElementById("bpmValue").textContent = val;
  if (state.guitarPractice.isPlayingMetronome) {
    stopMetronome();
    startMetronome();
  }
};

function playClickSound(isDownbeat) {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.frequency.value = isDownbeat ? 980 : 680;
  gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.06);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.06);
}

function startMetronome() {
  state.guitarPractice.isPlayingMetronome = true;
  const intervalMs = (60 / state.guitarPractice.bpm / 2) * 1000; // Eighth-note subdivisions

  const tick = () => {
    const steps = COURSE_DATA.guitar.strummingPatterns[state.guitarPractice.selectedPatternIndex].steps;
    state.guitarPractice.currentBeat = (state.guitarPractice.currentBeat + 1) % steps.length;
    playClickSound(state.guitarPractice.currentBeat === 0);

    const boxes = document.querySelectorAll("#beatBoxes .beat-box");
    boxes.forEach((box, idx) => box.classList.toggle("active", idx === state.guitarPractice.currentBeat));
  };

  tick();
  metronomeTimer = setInterval(tick, intervalMs);
}

function stopMetronome() {
  clearInterval(metronomeTimer);
  metronomeTimer = null;
  state.guitarPractice.isPlayingMetronome = false;
  state.guitarPractice.currentBeat = -1;
}

window.toggleMetronome = function () {
  if (state.guitarPractice.isPlayingMetronome) {
    stopMetronome();
  } else {
    startMetronome();
    addActivity(`Practiced Guitar strumming at ${state.guitarPractice.bpm} BPM`);
  }
  renderGuitarPractice(document.getElementById("practiceContent"));
};

window.handleMediaUpload = function (event) {
  const file = event.target.files[0];
  if (!file) return;
  if (state.guitarPractice.mediaUrl) URL.revokeObjectURL(state.guitarPractice.mediaUrl);

  state.guitarPractice.mediaUrl = URL.createObjectURL(file);
  state.guitarPractice.mediaType = file.type.startsWith("video") ? "video" : "audio";
  state.guitarPractice.mediaName = file.name;

  addActivity(`Loaded Guitar practice clip (${file.name}) for self-review`);
  renderSavedMediaPreview();
};

window.toggleAudioRecording = async function () {
  const statusEl = document.getElementById("recordingStatus");
  const btn = document.getElementById("recordAudioBtn");

  if (mediaRecorder && mediaRecorder.state === "recording") {
    mediaRecorder.stop();
    btn.textContent = "Record Audio Clip";
    statusEl.textContent = "Recording stopped. Clip ready for playback below.";
    return;
  }

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    statusEl.textContent = "Microphone recording is not supported in this browser. Please upload a file instead.";
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    recordedChunks = [];
    mediaRecorder = new MediaRecorder(stream);

    mediaRecorder.ondataavailable = e => {
      if (e.data.size > 0) recordedChunks.push(e.data);
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(recordedChunks, { type: "audio/webm" });
      if (state.guitarPractice.mediaUrl) URL.revokeObjectURL(state.guitarPractice.mediaUrl);
      state.guitarPractice.mediaUrl = URL.createObjectURL(blob);
      state.guitarPractice.mediaType = "audio";
      state.guitarPractice.mediaName = "Browser Microphone Recording";
      stream.getTracks().forEach(t => t.stop());
      addActivity("Recorded Guitar audio clip for self-review");
      renderSavedMediaPreview();
    };

    mediaRecorder.start();
    btn.textContent = "Stop Recording";
    statusEl.textContent = "Recording in progress... Play your chord progression, then click Stop.";
  } catch (err) {
    statusEl.textContent = `Microphone permission unavailable (${err.message}). You can upload a local file instead.`;
  }
};

function renderSavedMediaPreview() {
  const box = document.getElementById("mediaPreviewContainer");
  if (!box) return;
  const { mediaUrl, mediaType, mediaName } = state.guitarPractice;

  if (!mediaUrl) {
    box.innerHTML = `<p class="muted-small">No audio or video clip loaded yet.</p>`;
    return;
  }

  const playerTag =
    mediaType === "video"
      ? `<video class="media-player" controls src="${mediaUrl}"></video>`
      : `<audio class="media-player" controls src="${mediaUrl}"></audio>`;

  box.innerHTML = `
    <p class="muted-small">Loaded clip: <strong>${escapeHtml(mediaName)}</strong></p>
    ${playerTag}
  `;
}

// 9. PROFILE PAGE
function renderProfile() {
  document.getElementById("profileNameInput").value = state.profile.name;
  document.getElementById("profileFocusInput").value = state.profile.focus;
  document.getElementById("profileLevelInput").value = state.profile.level;
  document.getElementById("profileGoalInput").value = state.profile.goal;
  document.getElementById("profileHoursInput").value = state.profile.weeklyHours;

  const statsEl = document.getElementById("profileStatsSummary");
  statsEl.innerHTML = Object.values(COURSE_DATA)
    .map(course => {
      const p = getCourseProgress(course.id);
      return `
        <div>
          <div class="overall-header">
            <span>${escapeHtml(course.title)}</span>
            <strong>${p.completed}/${p.total} (${p.percent}%)</strong>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${p.percent}%"></div>
          </div>
        </div>
      `;
    })
    .join("");
}

// 10. INITIALIZATION & GLOBAL LISTENERS
document.addEventListener("DOMContentLoaded", async () => {
  // Sidebar navigation
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => navigateTo(btn.dataset.page));
  });

  // Dashboard quick jump links
  document.querySelectorAll("[data-jump]").forEach(btn => {
    btn.addEventListener("click", () => navigateTo(btn.dataset.jump));
  });

  // Mobile sidebar drawer
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    sidebar.classList.toggle("open");
    overlay.classList.toggle("open");
  });
  overlay.addEventListener("click", () => {
    sidebar.classList.remove("open");
    overlay.classList.remove("open");
  });

  // Topbar course switcher
  document.getElementById("globalCourseSelect").addEventListener("change", e => {
    state.activeCourse = e.target.value;
    if (state.guitarPractice.isPlayingMetronome) stopMetronome();
    renderCurrentPage();
  });

  // AI Mentor form & quick prompts
  document.getElementById("mentorForm").addEventListener("submit", e => {
    e.preventDefault();
    const input = document.getElementById("mentorInput");
    handleMentorSend(input.value);
    input.value = "";
  });

  // Logout button
  document.getElementById("logoutBtn").addEventListener("click", async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      window.location.href = "/login.html";
    } catch (err) {
      console.error("Logout failed", err);
    }
  });

  document.querySelectorAll("#mentorQuickPrompts .chip-btn").forEach(chip => {
    chip.addEventListener("click", () => handleMentorSend(chip.dataset.prompt));
  });

  // Profile form submit
  document.getElementById("profileForm").addEventListener("submit", e => {
    e.preventDefault();
    state.profile.name = document.getElementById("profileNameInput").value.trim() || "Learner";
    state.profile.focus = document.getElementById("profileFocusInput").value;
    state.profile.level = document.getElementById("profileLevelInput").value;
    state.profile.goal = document.getElementById("profileGoalInput").value.trim();
    state.profile.weeklyHours = Number(document.getElementById("profileHoursInput").value) || 5;

    addActivity("Updated session profile and learning goal");
    document.getElementById("profileSaveBanner").textContent = "Profile updated for this browser session.";
  });

  // Reset session progress
  document.getElementById("resetSessionBtn").addEventListener("click", () => {
    if (state.guitarPractice.isPlayingMetronome) stopMetronome();
    state = createInitialState();
    document.getElementById("globalCourseSelect").value = state.activeCourse;
    renderProfile();
    document.getElementById("profileSaveBanner").textContent = "Session progress reset to prototype defaults.";
  });

   // Load real user info and chat history, then initial render
  async function loadInitialData() {
    try {
      // 1. Get the real username from the server
      const meRes = await fetch("/api/auth/me");
      if (meRes.ok) {
        const meData = await meRes.json();
        if (meData.user) {
          state.profile.name = meData.user.username; // Replaces "Alex Morgan"
        }
      }

            // 2. Get chat history
      const historyRes = await fetch("/api/mentor/history");
      if (historyRes.ok) {
        const historyData = await historyRes.json();
        if (historyData.messages && historyData.messages.length > 0) {
          state.mentorMessages = historyData.messages;
        }
      }

      // 3. Get the user's real progress
      const progRes = await fetch("/api/progress");
      if (progRes.ok) {
        const progData = await progRes.json();
        Object.keys(state.roadmapState).forEach(courseId => {
          state.roadmapState[courseId].forEach(topic => {
            topic.status = progData.completedTopics.includes(topic.id) ? "completed" : "not-started";
          });
        });
      }
    } catch (err) {
      console.error("Failed to load initial data", err);
    }
  }

    await loadInitialData();
  renderDashboard();
});