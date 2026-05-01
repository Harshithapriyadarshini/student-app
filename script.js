// Load saved data
window.onload = function() {
  loadTasks();
  loadNotes();

  // load saved dark mode
  let mode = localStorage.getItem("mode");
  if (mode === "dark") {
    document.body.classList.add("dark");
  }
};

// Toggle Dark Mode
function toggleDarkMode() {
  document.body.classList.toggle("dark");

  // save mode
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("mode", "dark");
  } else {
    localStorage.setItem("mode", "light");
  }
}

// ---------- TASKS ----------
function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value;

  if (task === "") return;

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  input.value = "";
  loadTasks();
}

function loadTasks() {
  let taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.textContent = task;

    li.onclick = function() {
      deleteTask(index);
    };

    taskList.appendChild(li);
  });
}

function deleteTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

// ---------- NOTES ----------
function addNote() {
  let noteInput = document.getElementById("noteInput");
  let noteText = noteInput.value;

  if (noteText === "") return;

  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.push(noteText);
  localStorage.setItem("notes", JSON.stringify(notes));

  noteInput.value = "";
  loadNotes();
}

function loadNotes() {
  let container = document.getElementById("notesContainer");
  container.innerHTML = "";

  let notes = JSON.parse(localStorage.getItem("notes")) || [];

  notes.forEach((note, index) => {
    let div = document.createElement("div");
    div.textContent = note;

    div.style.border = "1px solid black";
    div.style.margin = "10px";
    div.style.padding = "10px";

    div.onclick = function() {
      deleteNote(index);
    };

    container.appendChild(div);
  });
}

function deleteNote(index) {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  loadNotes();
}