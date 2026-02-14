const headline = document.getElementById("headline");
const sub = document.getElementById("sub");
const linesDiv = document.getElementById("lines");
const hint = document.getElementById("hint");

const codeInput = document.getElementById("codeInput");
const unlockBtn = document.getElementById("unlockBtn");
const unlockResult = document.getElementById("unlockResult");

const yesBtn = document.getElementById("yesBtn");
const maybeBtn = document.getElementById("maybeBtn");
const finalMsg = document.getElementById("finalMsg");

async function loadValentine() {
  const res = await fetch("/api/valentine");
  const data = await res.json();

  headline.textContent = data.headline;
  sub.textContent = data.sub;

  linesDiv.innerHTML = "";
  data.lines.forEach(t => {
    const p = document.createElement("p");
    p.textContent = t;
    linesDiv.appendChild(p);
  });

  hint.textContent = data.loveCodeHint;
}

unlockBtn.addEventListener("click", async () => {
  unlockResult.textContent = "Checking the love vault… 🔎";
  try {
    const res = await fetch("/api/unlock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: codeInput.value })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Nope");

    unlockResult.textContent = `${data.unlockedTitle}\n${data.unlockedMessage}`;
  } catch (e) {
    unlockResult.textContent = "Wrong code 😭 Try again (hint: shana+deepak)";
  }
});

async function respond(choice) {
  finalMsg.textContent = "Sending your answer to Deepak’s heart… 💌";
  const res = await fetch("/api/respond", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ choice })
  });
  const data = await res.json();
  finalMsg.textContent = data.reply || "Done 💖";
}

yesBtn.addEventListener("click", () => respond("YES"));
maybeBtn.addEventListener("click", () => respond("MAYBE"));

loadValentine();
