const fixtures = [
  {
    date: "2026-02-03",
    time: "14:00",
    home: "Barcelona",
    away: "Sevilla",
    winner: "Barcelona",
    probability: 87,
    score: "3 - 1",
    insight: "Home momentum + dominant midfield press.",
  },
  {
    date: "2026-02-03",
    time: "18:45",
    home: "Juventus",
    away: "Napoli",
    winner: "Juventus",
    probability: 79,
    score: "2 - 1",
    insight: "Defensive stability and set-piece edge.",
  },
  {
    date: "2026-02-03",
    time: "20:00",
    home: "Manchester City",
    away: "Arsenal",
    winner: "Manchester City",
    probability: 73,
    score: "2 - 0",
    insight: "Possession control and high shot conversion.",
  },
  {
    date: "2026-02-04",
    time: "15:30",
    home: "PSG",
    away: "Lyon",
    winner: "PSG",
    probability: 82,
    score: "2 - 0",
    insight: "Elite attack with 1.9 xG advantage.",
  },
  {
    date: "2026-02-04",
    time: "19:45",
    home: "Bayern Munich",
    away: "Leipzig",
    winner: "Bayern Munich",
    probability: 76,
    score: "3 - 2",
    insight: "High press creates frequent turnovers.",
  },
  {
    date: "2026-02-05",
    time: "16:00",
    home: "Ajax",
    away: "Feyenoord",
    winner: "Ajax",
    probability: 71,
    score: "2 - 1",
    insight: "Midfield control and shot quality.",
  },
  {
    date: "2026-02-06",
    time: "17:30",
    home: "Benfica",
    away: "Porto",
    winner: "Benfica",
    probability: 69,
    score: "1 - 0",
    insight: "Defensive discipline in key rival clash.",
  },
  {
    date: "2026-02-07",
    time: "13:00",
    home: "LAFC",
    away: "Seattle",
    winner: "LAFC",
    probability: 75,
    score: "2 - 1",
    insight: "Home advantage and aerial dominance.",
  },
  {
    date: "2026-02-08",
    time: "21:00",
    home: "Flamengo",
    away: "Palmeiras",
    winner: "Flamengo",
    probability: 70,
    score: "1 - 0",
    insight: "Controlled tempo and fast transitions.",
  },
];

const dateInput = document.getElementById("date-select");
const dailyContainer = document.getElementById("daily-predictions");
const weeklyContainer = document.getElementById("weekly-schedule");
const chanceContainer = document.getElementById("beating-chances");
const todayLock = document.getElementById("today-lock");
const lockTime = document.getElementById("lock-time");
const lockConfidence = document.getElementById("lock-confidence");

const formatDate = (value) =>
  new Date(value).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

const today = fixtures[0].date;
dateInput.value = today;

const renderDaily = (date) => {
  const picks = fixtures.filter((fixture) => fixture.date === date);
  dailyContainer.innerHTML = "";

  picks.forEach((fixture) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="badge">100% Confidence</div>
      <div class="teams">${fixture.home} vs ${fixture.away}</div>
      <div class="muted">Predicted winner: <strong>${fixture.winner}</strong></div>
      <div class="muted">Projected score: ${fixture.score}</div>
      <div class="muted">${fixture.insight}</div>
    `;
    dailyContainer.appendChild(card);
  });

  if (!picks.length) {
    dailyContainer.innerHTML = `<div class="card">
      <div class="teams">No fixtures</div>
      <div class="muted">Check another date to see more predictions.</div>
    </div>`;
  }
};

const renderWeekly = () => {
  weeklyContainer.innerHTML = "";
  fixtures.forEach((fixture) => {
    const item = document.createElement("div");
    item.className = "schedule-item";
    item.innerHTML = `
      <span>${formatDate(fixture.date)}</span>
      <span>${fixture.home} vs ${fixture.away}</span>
      <span>Winner: ${fixture.winner}</span>
    `;
    weeklyContainer.appendChild(item);
  });
};

const renderChances = () => {
  chanceContainer.innerHTML = "";
  fixtures.slice(0, 5).forEach((fixture) => {
    const chance = document.createElement("div");
    chance.className = "chance-card";
    chance.innerHTML = `
      <div>
        <div class="teams">${fixture.winner}</div>
        <div class="muted">${fixture.home} vs ${fixture.away}</div>
      </div>
      <div class="chance-bar">
        <span style="width: ${fixture.probability}%"></span>
      </div>
      <div class="muted">${fixture.probability}%</div>
    `;
    chanceContainer.appendChild(chance);
  });
};

const setLock = () => {
  const [fixture] = fixtures;
  todayLock.textContent = `${fixture.winner} to win vs ${fixture.away}`;
  lockTime.textContent = `${formatDate(fixture.date)} · ${fixture.time}`;
  lockConfidence.textContent = `${fixture.probability}% Confidence`;
};

dateInput.addEventListener("change", (event) => {
  renderDaily(event.target.value);
});

renderDaily(today);
renderWeekly();
renderChances();
setLock();
