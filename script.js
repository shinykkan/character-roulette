const $ = (id) => document.getElementById(id);
let activeType = "all";
let currentCharacter = null;
let drawn = new Set();

const workSelect = $("workSelect");
const filters = [...document.querySelectorAll(".filter")];

function availableWorks() {
  return [...new Set(CHARACTERS.filter(c => activeType === "all" || c.type === activeType).map(c => c.work))].sort((a,b)=>a.localeCompare(b,"ko"));
}
function updateWorks() {
  const previous = workSelect.value;
  workSelect.innerHTML = '<option value="all">모든 작품</option>';
  availableWorks().forEach(work => {
    const option = document.createElement("option");
    option.value = work; option.textContent = work; workSelect.append(option);
  });
  if ([...workSelect.options].some(o => o.value === previous)) workSelect.value = previous;
  updateCount();
}
function pool() {
  let list = CHARACTERS.filter(c => activeType === "all" || c.type === activeType);
  if (workSelect.value !== "all") list = list.filter(c => c.work === workSelect.value);
  if ($("noRepeat").checked) list = list.filter(c => !drawn.has(c.wiki));
  return list;
}
function updateCount() {
  const total = CHARACTERS.filter(c => (activeType === "all" || c.type === activeType) && (workSelect.value === "all" || c.work === workSelect.value)).length;
  $("count").textContent = `${total} CHARACTERS`;
}
function showCharacter(c) {
  currentCharacter = c;
  $("workName").textContent = c.work;
  $("characterName").textContent = c.name;
  $("subcopy").textContent = c.type === "버튜버" ? "버츄얼 유튜버" : "랜덤 캐릭터 당첨!";
  $("status").textContent = "YOU GOT A CHARACTER!";
  const portrait = $("portrait");
  portrait.innerHTML = '<div class="portrait-symbol">✦</div><div class="portrait-hint">DESTINY AWAITS</div>';
  if (c.image) {
    const img = document.createElement("img");
    img.src = c.image; img.alt = c.name;
    img.onerror = () => img.remove();
    portrait.prepend(img);
  }
  const link = $("wikiLink");
  link.href = c.wiki; link.classList.remove("disabled"); link.setAttribute("aria-disabled","false");
  $("footnote").textContent = "나무위키 문서가 새 탭에서 열립니다. 문서 주소가 다르면 characters.js에서 수정할 수 있어요.";
}
function draw() {
  let list = pool();
  if (!list.length && $("noRepeat").checked) {
    $("status").textContent = "ALL CHARACTERS DRAWN";
    $("footnote").textContent = "선택한 범위의 캐릭터를 모두 뽑았어요. 기록을 초기화하거나 중복 방지를 해제해 보세요.";
    return;
  }
  if (!list.length) return;
  const chosen = list[Math.floor(Math.random() * list.length)];
  drawn.add(chosen.wiki);
  showCharacter(chosen);
}
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(b => b.classList.toggle("active", b === button));
  activeType = button.dataset.filter;
  updateWorks();
}));
workSelect.addEventListener("change", updateCount);
$("draw").addEventListener("click", draw);
$("reset").addEventListener("click", () => {
  drawn.clear();
  $("status").textContent = "DRAW HISTORY RESET";
  $("footnote").textContent = "추첨 기록을 초기화했어요. 다시 뽑아보세요!";
  updateCount();
});
updateWorks();
