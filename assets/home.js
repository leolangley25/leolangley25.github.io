Lion.mount(document.getElementById("lion"), { levels: { body: 1, brain: 1, life: 2, ahead: 2 } });
/* The whole card is one link, so the lion's own buttons stay out of the way. */
document.querySelectorAll("#lion button").forEach((b) => b.remove());
