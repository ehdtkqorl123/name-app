const vibes = [
  {
    label: "Bright & Playful",
    description: "통통 튀는 에너지와 밝은 웃음을 떠올리게 하는 무드",
    names: ["Sunny", "Mia", "Luna", "Jamie", "Skye", "Zoey"],
  },
  {
    label: "Calm & Poised",
    description: "차분하고 단정한 인상을 주는 부드러운 무드",
    names: ["Clara", "Eden", "Noah", "Seren", "Eli", "Noelle"],
  },
  {
    label: "Classic & Timeless",
    description: "세련된 전통미를 느낄 수 있는 안정적인 분위기",
    names: ["Grace", "Oliver", "Daniel", "Emma", "Joseph", "Iris"],
  },
  {
    label: "Fresh & Creative",
    description: "반짝이는 아이디어와 유니크함을 담은 감성",
    names: ["Aiden", "Nova", "River", "Indie", "Kai", "Maven"],
  },
  {
    label: "Warm & Friendly",
    description: "편안하고 다정한 인상을 주는 따뜻한 무드",
    names: ["Hana", "Eliot", "Mila", "Leo", "Nina", "Sora"],
  },
];

const form = document.getElementById("name-form");
const resultSection = document.getElementById("result");
const primaryNameEl = document.getElementById("primary-name");
const vibeEl = document.getElementById("vibe");
const descriptionEl = document.getElementById("description");
const alternativesEl = document.getElementById("alternatives");
const refreshBtn = document.getElementById("refresh");

let lastSeed = null;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const koreanName = event.target.koreanName.value.trim();

  if (!koreanName) {
    return;
  }

  lastSeed = koreanName;
  const suggestion = pickName(koreanName);
  renderResult(suggestion);
});

refreshBtn.addEventListener("click", () => {
  if (!lastSeed) return;
  const suggestion = pickName(lastSeed, true);
  renderResult(suggestion);
});

function pickName(name, shift = false) {
  const codePoints = [...name].map((ch) => ch.codePointAt(0));
  const sum = codePoints.reduce((acc, cur) => acc + cur, 0);

  const baseIndex = shift ? sum + Date.now() : sum;
  const vibeIndex = baseIndex % vibes.length;
  const vibe = vibes[vibeIndex];
  const nameIndex = baseIndex % vibe.names.length;

  const altNames = vibe.names
    .filter((_, idx) => idx !== nameIndex)
    .slice(0, 3);

  return {
    englishName: vibe.names[nameIndex],
    vibe: vibe.label,
    description: vibe.description,
    alternatives: altNames,
  };
}

function renderResult({ englishName, vibe, description, alternatives }) {
  primaryNameEl.textContent = englishName;
  vibeEl.textContent = vibe;
  descriptionEl.textContent = description;

  alternativesEl.innerHTML = "";
  if (alternatives.length) {
    alternatives.forEach((name) => {
      const li = document.createElement("li");
      li.textContent = name;
      alternativesEl.appendChild(li);
    });
  }

  resultSection.hidden = false;
}
