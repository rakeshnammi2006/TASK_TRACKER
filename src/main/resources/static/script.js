const API = "/api/tasks";
const form = document.getElementById("taskForm");
const titleInput = document.getElementById("title");
const list = document.getElementById("taskList");
const message = document.getElementById("message");

async function loadTasks() {
  try {
    const response = await fetch(API);
    if (!response.ok) throw new Error("Could not load tasks");
    const tasks = await response.json();
    list.innerHTML = "";
    tasks.forEach(showTask);
  } catch (error) {
    message.textContent = "Cannot connect to backend. Is the Spring Boot app running?";
  }
}

function showTask(task) {
  const li = document.createElement("li");
  if (task.completed) li.classList.add("done");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.setAttribute("aria-label", "Mark task complete");
  checkbox.addEventListener("change", () => updateTask(task, checkbox.checked));

  const span = document.createElement("span");
  span.textContent = task.title;

  const remove = document.createElement("button");
  remove.textContent = "Delete";
  remove.className = "delete";
  remove.addEventListener("click", () => deleteTask(task.id));

  li.append(checkbox, span, remove);
  list.appendChild(li);
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;
  message.textContent = "";
  const response = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, completed: false })
  });
  if (response.ok) {
    titleInput.value = "";
    loadTasks();
  } else {
    message.textContent = "Task could not be added.";
  }
});

async function updateTask(task, completed) {
  await fetch(`${API}/${task.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: task.title, completed })
  });
  loadTasks();
}

async function deleteTask(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  loadTasks();
}

loadTasks();
