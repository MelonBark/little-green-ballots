const topics = [
  { id: "housing", name: "Housing & zoning", votes: 42 },
  { id: "transit", name: "Transit frequency", votes: 35 },
  { id: "parks", name: "Parks funding", votes: 28 },
  { id: "schools", name: "School levies", votes: 21 },
  { id: "broadband", name: "Rural broadband", votes: 17 },
];

let selected = null;

function render() {
  const max = Math.max(...topics.map((t) => t.votes), 1);
  const chart = document.getElementById("chart");
  chart.innerHTML = "";
  [...topics]
    .sort((a, b) => b.votes - a.votes)
    .forEach((t) => {
      const item = document.createElement("li");
      const row = document.createElement("button");
      row.type = "button";
      row.className = "bar";
      row.setAttribute("aria-pressed", selected === t.id ? "true" : "false");
      row.setAttribute("aria-label", t.name + ", " + t.votes + " points");

      const label = document.createElement("span");
      label.className = "bar-label";
      label.textContent = t.name;

      const track = document.createElement("span");
      track.className = "bar-track";
      const fill = document.createElement("span");
      fill.className = "bar-fill";
      fill.style.width = (t.votes / max) * 100 + "%";
      track.appendChild(fill);

      const value = document.createElement("span");
      value.className = "bar-value";
      value.textContent = String(t.votes);

      row.append(label, track, value);
      row.addEventListener("click", () => {
        selected = t.id;
        const panel = document.getElementById("vote-panel");
        panel.hidden = false;
        document.getElementById("selected-topic").textContent = t.name;
        document.getElementById("receipt").textContent = "";
        render();
        const again = chart.querySelector('[aria-pressed="true"]');
        if (again) again.focus({ preventScroll: true });
      });
      item.appendChild(row);
      chart.appendChild(item);
    });
}

document.getElementById("cast").addEventListener("click", () => {
  if (!selected) return;
  const stake = Number(document.getElementById("stake").value);
  const t = topics.find((x) => x.id === selected);
  t.votes += stake; // mock: $1 = 1 point of vote weight
  document.getElementById("receipt").textContent =
    "Added " + stake + (stake === 1 ? " point" : " points") + " to " + t.name + ". Mock only, no card charged.";
  render();
});

render();
