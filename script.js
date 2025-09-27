const taskInput = document.getElementById("input");
const dateInput = document.getElementById("date");
const taskList = document.getElementById("task-list");

function inputBox() {
  const taskText = taskInput.value.trim();
  const taskDate = dateInput.value;

  if (taskText === "" || taskDate === "") {
    alert("Please enter both a task and a date.");
    return;
  }

  const li = document.createElement("li");

  const taskInfo = document.createElement("div");
  taskInfo.className = "task-info";

  const title = document.createElement("span");
  title.textContent = taskText;

  const dateEl = document.createElement("span");
  dateEl.className = "task-date";
  dateEl.textContent = formatDate(taskDate);

  taskInfo.appendChild(title);
  taskInfo.appendChild(dateEl);

  const delBtn = document.createElement("button");
  delBtn.className = "delete-btn";
  delBtn.textContent = "Delete";
  delBtn.onclick = () => {
    li.classList.add("fade-out");
    setTimeout(() => li.remove(), 300);
  };

  li.appendChild(taskInfo);
  li.appendChild(delBtn);
  taskList.appendChild(li);

  taskInput.value = "";
  dateInput.value = "";
}

function formatDate(str) {
  const d = new Date(str);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
