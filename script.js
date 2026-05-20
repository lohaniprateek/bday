const countdownTarget = new Date("2026-05-27T19:00:00+05:30");
const countdownIds = ["days", "hours", "minutes", "seconds"];
const countdownNodes = countdownIds.map((id) => document.getElementById(id));

function pad(value) {
  return String(value).padStart(2, "0");
}

function updateCountdown() {
  const now = new Date();
  const diff = countdownTarget.getTime() - now.getTime();

  if (diff <= 0) {
    countdownNodes[0].textContent = "00";
    countdownNodes[1].textContent = "00";
    countdownNodes[2].textContent = "00";
    countdownNodes[3].textContent = "00";
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  countdownNodes[0].textContent = pad(days);
  countdownNodes[1].textContent = pad(hours);
  countdownNodes[2].textContent = pad(minutes);
  countdownNodes[3].textContent = pad(seconds);
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".reveal").forEach((node) => revealObserver.observe(node));

const panelObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        document.body.dataset.theme = entry.target.dataset.theme || "shared";
      }
    });
  },
  { threshold: 0.45 }
);

document.querySelectorAll(".theme-panel").forEach((panel) => panelObserver.observe(panel));

updateCountdown();
setInterval(updateCountdown, 1000);
