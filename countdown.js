const config = window.DEADLINE_COVER_CONFIG || {};
const labels = config.labels || {};
const palette = config.palette || {};
const targetDate = new Date(config.deadline || "2028-01-29T00:00:00");

const elements = {
  title: document.querySelector("#countdown-title"),
  days: document.querySelector("#days"),
  daysLabel: document.querySelector("#days-label"),
  hours: document.querySelector("#hours"),
  hoursLabel: document.querySelector("#hours-label"),
  minutes: document.querySelector("#minutes"),
  minutesLabel: document.querySelector("#minutes-label"),
  seconds: document.querySelector("#seconds"),
  secondsLabel: document.querySelector("#seconds-label"),
  dateNote: document.querySelector("#date-note"),
  timer: document.querySelector("#countdown-timer")
};

// The displayed date comes from the deadline itself; config.dateLabel is an
// optional override for custom wording.
function formatDeadline(date) {
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(date);
}

function applyConfig() {
  const headline = config.headline || "days to figure it out";

  document.title = headline;
  elements.title.textContent = headline;
  elements.dateNote.textContent = config.dateLabel || formatDeadline(targetDate);
  elements.daysLabel.textContent = labels.days || "days";
  elements.hoursLabel.textContent = labels.hours || "hours";
  elements.minutesLabel.textContent = labels.minutes || "minutes";
  elements.secondsLabel.textContent = labels.seconds || "seconds";
  elements.title.setAttribute(
    "aria-label",
    `${headline}. Countdown to ${elements.dateNote.textContent}.`
  );
  elements.timer.setAttribute("aria-label", `Countdown to ${elements.dateNote.textContent}`);

  const root = document.documentElement.style;
  root.setProperty("--background", palette.background || "#050b0a");
  root.setProperty("--headline", palette.headline || "#eef7f2");
  root.setProperty("--countdown", palette.countdown || "#f2fbf6");
  root.setProperty("--secondary", palette.secondary || "#7f948c");
  root.setProperty("--timer-surface", palette.timerSurface || "rgba(148, 210, 189, 0.06)");
  root.setProperty("--accent-a", palette.accentA || "#7bf1c4");
  root.setProperty("--accent-b", palette.accentB || "#59d6e6");
}

function pad(value, size = 2) {
  return String(value).padStart(size, "0");
}

// Renders a numeric string as one span per digit so a changed digit can
// replay its roll-in animation without re-animating its neighbors.
function renderValue(element, value) {
  if (element.dataset.value === value) {
    return;
  }

  const digits = element.querySelectorAll(".digit");

  if (digits.length !== value.length) {
    element.textContent = "";
    for (const character of value) {
      const digit = document.createElement("span");
      digit.className = "digit";
      digit.textContent = character;
      element.appendChild(digit);
    }
  } else {
    digits.forEach((digit, index) => {
      if (digit.textContent !== value[index]) {
        digit.textContent = value[index];
        digit.classList.remove("tick");
        void digit.offsetWidth;
        digit.classList.add("tick");
      }
    });
  }

  element.dataset.value = value;
}

function renderCountdown() {
  const now = new Date();
  const remainingMilliseconds = targetDate.getTime() - now.getTime();

  if (remainingMilliseconds <= 0) {
    const finishedLabel = config.finishedLabel || "the deadline is here";
    renderValue(elements.days, "0");
    renderValue(elements.hours, "00");
    renderValue(elements.minutes, "00");
    renderValue(elements.seconds, "00");
    elements.title.textContent = finishedLabel;
    document.title = finishedLabel;
    document.body.classList.add("finished");
    return;
  }

  const totalSeconds = Math.floor(remainingMilliseconds / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  renderValue(elements.days, String(days));
  renderValue(elements.hours, pad(hours));
  renderValue(elements.minutes, pad(minutes));
  renderValue(elements.seconds, pad(seconds));
}

applyConfig();
renderCountdown();
setInterval(renderCountdown, 1000);
