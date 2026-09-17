// Experiment 4: State Management & Render Routine (Concise Version)

// 1. Application State
export let state = {
  tasks: [
    { id: 1, text: "Complete Experiment 4 Record", done: false },
    { id: 2, text: "Push Commits to GitHub", done: true }
  ],
  filter: "all"
};

// 2. State Actions (Mutations)
export function addTask(text) {
  if (!text.trim()) return;
  state.tasks.push({ id: Date.now(), text: text.trim(), done: false });
  render();
}

export function toggleTask(id) {
  const item = state.tasks.find(t => t.id === id);
  if (item) item.done = !item.done;
  render();
}

export function deleteTask(id) {
  state.tasks = state.tasks.filter(t => t.id !== id);
  render();
}

export function setFilter(filter) {
  state.filter = filter;
  render();
}

// 3. Render Routine (UI = Reflection of State)
export function render() {
  const list = document.getElementById("taskList");
  if (!list) return;
  list.innerHTML = "";

  const visible = state.tasks.filter(t => {
    if (state.filter === "pending") return !t.done;
    if (state.filter === "completed") return t.done;
    return true;
  });

  visible.forEach(t => {
    const li = document.createElement("li");
    li.className = t.done ? "done" : "";
    li.innerHTML = `
      <label style="cursor:pointer; display:flex; align-items:center; gap:8px;">
        <input type="checkbox" ${t.done ? "checked" : ""} onchange="window.toggleTask(${t.id})">
        <span>${t.text}</span>
      </label>
      <button class="btn-del" onclick="window.deleteTask(${t.id})">&times;</button>
    `;
    list.appendChild(li);
  });

  document.querySelectorAll(".btn-filter").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === state.filter);
  });

  const pending = state.tasks.filter(t => !t.done).length;
  const countEl = document.getElementById("taskCount");
  if (countEl) countEl.textContent = `${pending} pending / ${state.tasks.length} total`;
}
