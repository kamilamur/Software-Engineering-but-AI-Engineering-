const tasks = JSON.parse(
  localStorage.getItem("studentTasks") || "[]"
);

function validateTask(name, deadline, priority) {
  const now = new Date();
  const today = new Date(
    now.getTime() - now.getTimezoneOffset() * 60000
  ).toISOString().slice(0, 10);

  if (!name) return "Task name is required.";
  if (name.length > 100) return "Name is too long.";
  if (!deadline) return "Deadline is required.";

  if (!/^\d{4}-\d{2}-\d{2}$/.test(deadline))
    return "Invalid date format.";

  const parsed = new Date(deadline);

  if (
    isNaN(parsed.getTime()) ||
    parsed.toISOString().slice(0, 10) !== deadline
  ) return "Invalid date.";

  if (deadline < today)
    return "Deadline is in the past.";

  if (!["Low", "Medium", "High"].includes(priority))
    return "Invalid priority.";

  if (tasks.some(t =>
    t.name.toLowerCase() === name.toLowerCase()
  )) return "Task already exists.";

  return "";
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.replaceChildren();

  tasks.forEach(task => {
    const item = document.createElement("li");
    item.textContent =
      `${task.name} | ${task.deadline} | ${task.priority}`;
    list.appendChild(item);
  });
}

function addTask() {
  const name = document.getElementById("taskName").value.trim();
  const deadline = document.getElementById("deadline").value;
  const priority = document.getElementById("priority").value;
  const message = document.getElementById("message");

  const error = validateTask(name, deadline, priority);

  if (error) {
    message.textContent = error;
    message.style.color = "red";
    return;
  }

  tasks.push({ name, deadline, priority });

  try {
    localStorage.setItem(
      "studentTasks", JSON.stringify(tasks)
    );
  } catch (error) {
    tasks.pop();
    message.textContent = "Unable to save task.";
    message.style.color = "red";
    return;
  }

  renderTasks();

  message.textContent = "Task added successfully!";
  message.style.color = "green";
  document.getElementById("taskName").value = "";
}

document.getElementById("addBtn")
  .addEventListener("click", addTask);

renderTasks();