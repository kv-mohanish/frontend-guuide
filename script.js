const STORAGE_KEY = "cosmic-quests";
const THEME_KEY = "cosmic-theme";

const xpByDifficulty = {
  easy: 10,
  medium: 25,
  hard: 50,
};

const ranks = [
  { label: "Cadet", xp: 0 },
  { label: "Pilot", xp: 50 },
  { label: "Commander", xp: 150 },
  { label: "Galaxy Legend", xp: 300 },
];

function createQuestId() {
  return globalThis.crypto?.randomUUID
    ? globalThis.crypto.randomUUID()
    : `quest-${Date.now()}-${Math.random()}`;
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "'": "&#39;",
      '"': "&quot;",
    };

    return entities[character];
  });
}

const starterQuests = [
  {
    id: createQuestId(),
    title: "Sketch the app layout on paper",
    difficulty: "easy",
    completed: true,
  },
  {
    id: createQuestId(),
    title: "Build the quest cards with HTML and CSS",
    difficulty: "medium",
    completed: false,
  },
  {
    id: createQuestId(),
    title: "Add localStorage persistence",
    difficulty: "hard",
    completed: false,
  },
];

const elements = {
  form: document.querySelector("#questForm"),
  titleInput: document.querySelector("#questTitle"),
  difficultyInput: document.querySelector("#questDifficulty"),
  formHint: document.querySelector("#formHint"),
  questList: document.querySelector("#questList"),
  filterButtons: document.querySelectorAll(".filter-button"),
  themeToggle: document.querySelector("#themeToggle"),
  totalQuests: document.querySelector("#totalQuests"),
  completedQuests: document.querySelector("#completedQuests"),
  xpTotal: document.querySelector("#xpTotal"),
  rankLabel: document.querySelector("#rankLabel"),
  progressPercent: document.querySelector("#progressPercent"),
  progressText: document.querySelector("#progressText"),
};

let quests = loadQuests();
let activeFilter = "all";

function loadQuests() {
  const savedQuests = localStorage.getItem(STORAGE_KEY);
  return savedQuests ? JSON.parse(savedQuests) : starterQuests;
}

function saveQuests() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(quests));
}

function getVisibleQuests() {
  if (activeFilter === "active") {
    return quests.filter((quest) => !quest.completed);
  }

  if (activeFilter === "completed") {
    return quests.filter((quest) => quest.completed);
  }

  return quests;
}

function getQuestXp(quest) {
  return xpByDifficulty[quest.difficulty];
}

function getRank(totalXp) {
  return ranks.reduce((currentRank, rank) => {
    return totalXp >= rank.xp ? rank : currentRank;
  }, ranks[0]);
}

function renderStats() {
  const completedQuests = quests.filter((quest) => quest.completed);
  const earnedXp = completedQuests.reduce((total, quest) => total + getQuestXp(quest), 0);
  const progress = quests.length === 0 ? 0 : Math.round((completedQuests.length / quests.length) * 100);

  elements.totalQuests.textContent = quests.length;
  elements.completedQuests.textContent = completedQuests.length;
  elements.xpTotal.textContent = earnedXp;
  elements.rankLabel.textContent = getRank(earnedXp).label;
  elements.progressPercent.textContent = `${progress}%`;
  elements.progressText.textContent = quests.length
    ? `${completedQuests.length} of ${quests.length} quests completed`
    : "No quests completed yet";
}

function renderQuests() {
  const visibleQuests = getVisibleQuests();

  if (visibleQuests.length === 0) {
    elements.questList.innerHTML = `
      <li class="empty-state">
        No quests match this filter. Add a new quest or switch filters to keep exploring.
      </li>
    `;
    return;
  }

  elements.questList.innerHTML = visibleQuests
    .map((quest) => {
      const completionLabel = quest.completed ? "Mark active" : "Mark complete";
      const safeTitle = escapeHtml(quest.title);
      return `
        <li class="quest-row ${quest.completed ? "completed" : ""}">
          <div>
            <span class="quest-title">${safeTitle}</span>
            <span class="quest-meta">
              <span class="badge">${quest.difficulty}</span>
              <span>${getQuestXp(quest)} XP</span>
            </span>
          </div>
          <div class="quest-actions">
            <button class="check-button" type="button" data-action="toggle" data-id="${quest.id}" aria-label="${completionLabel}: ${safeTitle}">
              ${quest.completed ? "↺" : "✓"}
            </button>
            <button class="delete-button" type="button" data-action="delete" data-id="${quest.id}" aria-label="Delete quest: ${safeTitle}">
              ✕
            </button>
          </div>
        </li>
      `;
    })
    .join("");
}

function render() {
  renderStats();
  renderQuests();
  saveQuests();
}

function addQuest(event) {
  event.preventDefault();

  const title = elements.titleInput.value.trim();
  const difficulty = elements.difficultyInput.value;

  if (title.length < 3) {
    elements.formHint.textContent = "Quest titles need at least 3 characters.";
    return;
  }

  quests = [
    {
      id: createQuestId(),
      title,
      difficulty,
      completed: false,
    },
    ...quests,
  ];

  elements.form.reset();
  elements.difficultyInput.value = "medium";
  elements.formHint.textContent = `Added “${title}” to mission control.`;
  render();
}

function handleQuestClick(event) {
  const button = event.target.closest("button[data-action]");

  if (!button) {
    return;
  }

  const { action, id } = button.dataset;

  if (action === "toggle") {
    quests = quests.map((quest) => {
      return quest.id === id ? { ...quest, completed: !quest.completed } : quest;
    });
  }

  if (action === "delete") {
    quests = quests.filter((quest) => quest.id !== id);
  }

  render();
}

function setFilter(event) {
  const button = event.target.closest(".filter-button");

  if (!button) {
    return;
  }

  activeFilter = button.dataset.filter;
  elements.filterButtons.forEach((filterButton) => {
    filterButton.classList.toggle("active", filterButton === button);
  });
  renderQuests();
}

function applySavedTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  document.body.classList.toggle("light-theme", savedTheme === "light");
}

function toggleTheme() {
  const isLight = document.body.classList.toggle("light-theme");
  localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
}

applySavedTheme();
elements.form.addEventListener("submit", addQuest);
elements.questList.addEventListener("click", handleQuestClick);
elements.filterButtons.forEach((button) => button.addEventListener("click", setFilter));
elements.themeToggle.addEventListener("click", toggleTheme);
render();
