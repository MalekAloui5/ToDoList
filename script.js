const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all") {
  taskList.innerHTML = "";

  const filtered = tasks.filter(task => {
    if (filter === "completed") return task.done;
    if (filter === "pending") return !task.done;
    return true;
  });

  emptyState.style.display = filtered.length === 0 ? "block" : "none";

  filtered.forEach((task, index) => {
    const li = document.createElement("li");

    if (task.done) li.classList.add("completed");

    li.innerHTML = `
      <span>
        ${task.text}
        <br>
        <small>${task.date}</small>
      </span>

      <div class="actions">
        <button onclick="toggleTask(${index})">
          <i class="fa-solid fa-check"></i>
        </button>
        <button onclick="removeTask(this, ${index})">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function addTask() {
  if (taskInput.value.trim() === "") return;

  tasks.push({
    text: taskInput.value,
    done: false,
    date: new Date().toLocaleString()
  });

  taskInput.value = "";
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  saveTasks();
  renderTasks();
}

function removeTask(btn, index) {
  const li = btn.closest("li");
  li.classList.add("fade-out");

  setTimeout(() => {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  }, 300);
}

/* Events */
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});

document.querySelectorAll(".filters button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderTasks(btn.dataset.filter);
  });
});

/* Init */
renderTasks();