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
  dateNote: document.querySelector(".date-note"),
  timer: document.querySelector("#countdown-timer")
};

function applyConfig() {
  const headline = config.headline || "days to figure it out";

  document.title = headline;
  elements.title.textContent = headline;
  elements.dateNote.textContent = config.dateLabel || "January 29, 2028";
  elements.daysLabel.textContent = labels.days || "days";
  elements.hoursLabel.textContent = labels.hours || "hours";
  elements.minutesLabel.textContent = labels.minutes || "minutes";
  elements.secondsLabel.textContent = labels.seconds || "seconds";
  elements.title.setAttribute(
    "aria-label",
    `${headline}. Countdown to ${elements.dateNote.textContent}.`
  );
  elements.timer.setAttribute("aria-label", `Countdown to ${elements.dateNote.textContent}`);

  document.documentElement.style.setProperty("--background", palette.background || "#f4fff8");
  document.documentElement.style.setProperty("--headline", palette.headline || "#000f08");
  document.documentElement.style.setProperty("--countdown", palette.countdown || "#1c3738");
  document.documentElement.style.setProperty("--secondary", palette.secondary || "#4d4847");
  document.documentElement.style.setProperty(
    "--timer-surface",
    palette.timerSurface || "rgba(139, 170, 173, 0.14)"
  );
}

function pad(value, size = 2) {
  return String(value).padStart(size, "0");
}

function renderCountdown() {
  const now = new Date();
  const remainingMilliseconds = targetDate.getTime() - now.getTime();

  if (remainingMilliseconds <= 0) {
    elements.days.textContent = "000";
    elements.hours.textContent = "00";
    elements.minutes.textContent = "00";
    elements.seconds.textContent = "00";
    document.title = config.finishedLabel || "the deadline is here";
    return;
  }

  const totalSeconds = Math.floor(remainingMilliseconds / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  elements.days.textContent = pad(days, 3);
  elements.hours.textContent = pad(hours);
  elements.minutes.textContent = pad(minutes);
  elements.seconds.textContent = pad(seconds);
}

applyConfig();
renderCountdown();
setInterval(renderCountdown, 1000);
