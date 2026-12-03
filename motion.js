const glyphs = {
  L: ["10000","10000","10000","10000","10000","10000","11111"],
  o: ["00000","00000","01110","10001","10001","10001","01110"],
  p: ["00000","00000","11110","10001","10001","11110","10000","10000","10000"],
  l: ["01100","00100","00100","00100","00100","00100","01110"],
  e: ["00000","00000","01110","10001","11111","10000","01111"],
  c: ["00000","00000","01111","10000","10000","10000","01111"]
};

const scenes = [
  {name: "modern", style: {clipPath: "inset(0 0 100% 0)", transform: "translateY(.22em)"}},
  {name: "silk", style: {transform: "translateY(.25em) skewX(-14deg)"}},
  {name: "pixel", style: {clipPath: "inset(0 100% 0 0)"}, easing: "steps(9,end)"},
  {name: "press", style: {transform: "scaleY(.28)", clipPath: "inset(35% 0)"}},
  {name: "pop", style: {transform: "rotate(10deg) scale(.63)"}, easing: "cubic-bezier(.2,1.28,.42,1)"},
  {name: "wire", style: {clipPath: "inset(-40% 49%)", transform: "scaleX(1.25)"}},
  {name: "mono", style: {clipPath: "inset(0 100% 0 0)", transform: "translateX(-.08em)"}, easing: "steps(7,end)"},
  {name: "editorial", style: {transform: "translateY(-.18em) scaleY(1.22)", clipPath: "inset(65% -30% -30%)"}},
  {name: "soft", style: {transform: "scaleX(1.1) scaleY(.78) rotate(-6deg)"}, easing: "cubic-bezier(.2,1.25,.42,1)"},
  {name: "reverse", style: {transform: "translateX(.42em) skewX(-23deg)"}},
  {name: "quiet", style: {transform: "scale(1.06)"}},
  {name: "poster", style: {transform: "scaleY(.45) skewY(11deg)", clipPath: "inset(30% -30%)"}},
  {name: "acid", style: {transform: "scaleX(.55) skewX(-15deg)"}},
  {name: "ultraviolet", style: {clipPath: "polygon(-40% -40%, 0 -40%, -20% 140%, -40% 140%)", transform: "translateX(-.12em)"}, polygon: true},
  {name: "hot-pink", style: {transform: "rotate(-14deg) scale(.72)"}},
  {name: "cyan-cut", style: {clipPath: "inset(-35% 100% -35% -35%)", transform: "translateX(.14em)"}},
  {name: "safety-orange", style: {transform: "scaleY(1.55) translateY(-.17em)", clipPath: "inset(0 -35% 55%)"}},
  {name: "signal", style: {transform: "translateY(.35em)", clipPath: "inset(0 -35% 92%)"}, easing: "steps(6,end)"},
  {name: "magenta-ink", style: {transform: "skewX(-12deg) translateX(.12em)"}},
  {name: "royal-blue", style: {transform: "scaleX(1.23) translateX(-.25em)"}},
  {name: "laser-red", style: {clipPath: "inset(-35% 45%)", transform: "skewX(25deg)"}},
  {name: "acid-pink", style: {transform: "scale(.84) skewX(18deg)", clipPath: "inset(-40% 50%)"}},
  {name: "graphite", style: {transform: "scaleY(.58)"}},
  {name: "letterpress", style: {transform: "translateY(-.18em)"}},
  {name: "marker", style: {clipPath: "inset(-40% 100% -40% -40%)", transform: "rotate(3deg)"}},
  {name: "split-ink", style: {clipPath: "inset(0 -40% 100%)", transform: "translateY(-.13em)"}},
  {name: "woodtype", style: {transform: "scaleY(.52) translateY(.24em)"}, easing: "cubic-bezier(.2,1.18,.42,1)"},
  {name: "tower", style: {clipPath: "inset(48% -30%)", transform: "scaleY(.46)"}},
  {name: "highlighter", style: {transform: "translateY(.17em) rotate(4deg)"}},
  {name: "double-underline", style: {clipPath: "inset(0 -40% 100%)", transform: "translateY(-.17em)"}},
  {name: "warm-ink", style: {transform: "translateX(-.15em) rotate(4deg)"}},
  {name: "cobalt-chisel", style: {transform: "translateX(-.19em) skewX(-16deg)"}},
  {name: "lime-stripe", style: {transform: "translateY(.12em)"}},
  {name: "oxblood", style: {transform: "translateY(-.12em) scaleY(1.13)"}},
  {name: "risograph", style: {transform: "translateX(.1em) rotate(-5deg)"}},
  {name: "slate", style: {transform: "scaleX(1.12) translateX(.095em)"}},
  {name: "ticket", style: {clipPath: "inset(-40% 100% -40% -40%)"}, easing: "steps(7,end)"},
  {name: "ascii", style: {clipPath: "inset(0 100% 0 0)"}, easing: "steps(20,end)"},
  {name: "landscape", style: {clipPath: "inset(100% -40% 0)"}},
  {name: "upside-down", style: {transform: "rotate(-22deg) scale(.9)"}},
  {name: "mirror", style: {transform: "scaleX(.18)"}},
  {name: "backwards", text: "CEELPOL", style: {transform: "translateX(.21em)"}},
  {name: "punch-card", style: {clipPath: "inset(0 -40% 100%)"}, easing: "steps(6,end)"},
  {name: "off-register", style: {transform: "translateY(.16em) rotate(-3deg)"}},
  {name: "redaction", style: {clipPath: "inset(34% -40%)", transform: "scaleX(1.08)"}}
];
const title = document.querySelector("h1");
const word = title.querySelector("span");
const textNode = word.firstChild;
const wordmark = textNode.data;
const ascii = document.querySelector("pre");
ascii.textContent = Array.from({length: 9}, (_, y) =>
  Array.from(wordmark, (letter, index) =>
    (glyphs[letter][y] ?? "00000").replace(/./g, (bit, x) =>
      bit === "1" ? "#+=@"[(index + x + y) % 4] : " "
    )
  ).join(" ")
).join("\n");
const baseline = word.querySelector("i");
const measurement = document.createElement("canvas").getContext("2d");
const layouts = new Map();
const canvas = document.querySelector("canvas");
const pixels = canvas.getContext("2d");
pixels.fillStyle = "#d3ee91";
[...word.textContent].forEach((letter, index) => {
  glyphs[letter].forEach((row, y) => {
    [...row].forEach((bit, x) => {
      if (bit === "1") pixels.fillRect(index * 6 + x, y, 1, 1);
    });
  });
});

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const easing = "cubic-bezier(.16,1,.3,1)";
const settled = {transform: "none", opacity: 1};
const randomSample = new Uint32Array(1);
const recent = [];
let remaining = [];
let current;
let timer;
let transition;
let sequence = 0;

function randomIndex(count) {
  const range = 2 ** 32;
  const limit = range - range % count;
  do {
    crypto.getRandomValues(randomSample);
  } while (randomSample[0] >= limit);
  return randomSample[0] % count;
}

function nextScene() {
  if (!remaining.length) {
    remaining = [...scenes];
    for (let i = remaining.length - 1; i > 0; i--) {
      const j = randomIndex(i + 1);
      [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
    }
  }

  const index = remaining.findIndex(scene => !recent.includes(scene));
  const [scene] = remaining.splice(index, 1);
  recent.push(scene);
  if (recent.length > 8) recent.shift();
  return scene;
}

function fitWord() {
  if (current.name === "pixel" || current.name === "ascii") return;
  let layout = layouts.get(current.name);
  if (!layout) {
    const font = getComputedStyle(word);
    measurement.font = `${font.fontStyle} ${font.fontWeight} ${font.fontSize} ${font.fontFamily}`;
    measurement.letterSpacing = font.letterSpacing === "normal" ? "0px" : font.letterSpacing;
    const bounds = measurement.measureText(word.textContent);
    const inkWidth = bounds.actualBoundingBoxLeft + bounds.actualBoundingBoxRight;
    const inkOffset = (bounds.actualBoundingBoxRight - bounds.actualBoundingBoxLeft - bounds.width) / 2;
    const maxOffset = parseFloat(font.fontSize) * .06;
    const centerX = word.offsetWidth / 2 + Math.max(-maxOffset, Math.min(maxOffset, inkOffset));
    const centerY = baseline.offsetTop + (bounds.actualBoundingBoxDescent - bounds.actualBoundingBoxAscent) / 2;
    const scale = Math.min(1, document.documentElement.clientWidth * .78 / Math.max(inkWidth, title.offsetWidth));
    layout = {centerX, centerY, scale, x: (title.offsetWidth / 2 - centerX) * scale, y: (title.offsetHeight / 2 - centerY) * scale};
    layouts.set(current.name, layout);
  }
  title.style.setProperty("--fit", layout.scale);
  title.style.setProperty("--offset-x", `${layout.x}px`);
  title.style.setProperty("--offset-y", `${layout.y}px`);
  word.style.transformOrigin = `${layout.centerX}px ${layout.centerY}px`;
}

function resize() {
  layouts.clear();
  fitWord();
}

function schedule() {
  clearTimeout(timer);
  if (!document.hidden && !reducedMotion.matches) timer = setTimeout(advance, 3400);
}

function show(scene) {
  current = scene;
  document.body.dataset.scene = scene.name;
  textNode.data = scene.text ?? wordmark;
  fitWord();
  if (!reducedMotion.matches) {
    const target = scene.name === "pixel" ? canvas : scene.name === "ascii" ? ascii : word;
    const end = scene.polygon
      ? {...settled, clipPath: "polygon(-40% -40%, 150% -40%, 130% 140%, -40% 140%)"}
      : scene.style.clipPath ? {...settled, clipPath: "inset(-40%)"} : settled;
    transition = target.animate(
      [{...settled, opacity: .08, ...scene.style}, end],
      {duration: 660, easing: scene.easing ?? easing}
    );
  }
  schedule();
}

async function advance() {
  const request = ++sequence;
  const target = current.name === "pixel" ? canvas : current.name === "ascii" ? ascii : title;
  transition = target.animate(
    [{opacity: 1}, {opacity: 0}],
    {duration: 160, easing: "ease-in", fill: "forwards"}
  );
  try {
    await transition.finished;
  } catch {
    return;
  }
  if (request !== sequence) return;
  transition.cancel();
  show(nextScene());
}

function syncPlayback() {
  sequence++;
  transition?.cancel();
  schedule();
}

document.addEventListener("selectstart", event => event.preventDefault());
document.addEventListener("dragstart", event => event.preventDefault());
window.addEventListener("resize", resize);
document.addEventListener("visibilitychange", syncPlayback);
reducedMotion.addEventListener("change", syncPlayback);
show(nextScene());
