let tasks = [];

function renderTasks() {
  const list = document.getElementById("task-list");
  list.innerHTML = "";

  if (tasks.length === 0) {
    const emptyImg = document.createElement("img");
    emptyImg.src = "COLOURBOX32875520.webp";
    emptyImg.alt = "empty";
    emptyImg.className = "empty-image";
    list.appendChild(emptyImg);
    return;
  }

  tasks.forEach(({ id, text, completed }) => {
    const li = document.createElement("li");
    li.className = "task-item";
    if (completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = text;
    span.style.flex = "1";
    span.onclick = () => toggleTask(id);

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    deleteBtn.style.background = "transparent";
    deleteBtn.style.border = "none";
    deleteBtn.style.color = "crimson";
    deleteBtn.style.cursor = "pointer";
    deleteBtn.onclick = () => deleteTask(id);

    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

function addTask(e) {
  e.preventDefault();
  const input = document.getElementById("task-input");
  const text = input.value.trim();
  if (text !== "") {
    tasks.push({ id: Date.now(), text, completed: false });
    input.value = "";
    renderTasks();
  }
}
document.querySelector(".input-area").addEventListener("submit", addTask);


function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  renderTasks();
}

document.getElementById("task-form").addEventListener("submit", addTask);
renderTasks();

