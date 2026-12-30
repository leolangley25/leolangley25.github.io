/* Five example weeks for the lion at the top of the page. The words come from the app. */
const WEEKS = {
  usual: { levels: { body: 1, brain: 1, life: 1, ahead: 1 }, head: "You are doing fine.", why: "Nothing in your week needs fixing, so keep doing what you are doing." },
  sleep: { levels: { body: 3, brain: 3, life: 1, ahead: 1 }, head: "You are sleeping 6h 35m a night, and it is slowing you down.", why: "The body and reaction time have both moved, while the check-ins look normal.",
    step: "Lights out by 10:45 PM tonight.", how: "Set an alarm for 10:00 PM. When it rings, stop working, plug your phone in across the room, and get ready for bed." },
  training: { levels: { body: 3, brain: 1, life: 1, ahead: 1 }, head: "Your body is not recovering between sessions. Ease off for five days.", why: "Only the body has moved. Reaction time and the check-ins look normal.",
    step: "Ask for a lighter practice tomorrow.", how: "Send this to your coach or trainer today, before the session is planned." },
  life: { levels: { body: 1, brain: 1, life: 4, ahead: 1 }, head: "Life is taking more out of you than you are getting back.", why: "A recovery score would look normal this week. The check-ins do not.",
    step: "Take one hour completely off tonight.", how: "No homework, no film, no team chat. Put your phone in another room and do something you enjoy." },
  ahead: { levels: { body: 1, brain: 1, life: 2, ahead: 4 }, head: "A heavy stretch is coming, so start getting ready today.", why: "Nothing is off yet. The calendar shows a week heavier than this athlete's usual.",
    step: "Start one big task today.", how: "Pick something due near the busy days and finish the first hour of it. That is one hour you will not have to find later." },
};
const lion = Lion.mount(document.getElementById("lion"), { levels: WEEKS.life.levels });
const advice = document.getElementById("advice");
function show(key) {
  const w = WEEKS[key];
  document.querySelectorAll("[data-week]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.week === key)));
  lion.set(w.levels);
  advice.innerHTML = `<h3>${w.head}</h3><p class="muted">${w.why}</p>` + (w.step
    ? `<div class="do"><span class="kicker">This Week, Do This</span><strong>${w.step}</strong><span class="muted">${w.how}</span></div>`
    : `<div class="do"><span class="kicker">No Step Today</span><strong>An ordinary week gets no advice.</strong><span class="muted">The app only speaks up when something has moved.</span></div>`);
}
document.querySelectorAll("[data-week]").forEach((b) => b.addEventListener("click", () => show(b.dataset.week)));
show("life");
