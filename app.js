// Store all tasks in an array
var tasks = [];

// Keep track of current filter
var currentFilter = "all";

// This runs when user clicks "Add Task"
function addTask() {
  var input = document.getElementById("taskInput");
  var prioritySelect = document.getElementById("prioritySelect");

  var taskText = input.value.trim();

  // Check if input is empty
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create a new task object
  var newTask = {
    id: Date.now(),           // unique id using timestamp
    text: taskText,
    priority: prioritySelect.value,
    done: false
  };

  // Add to tasks array
  tasks.push(newTask);

  // Clear the input field
  input.value = "";

  // Update the screen
  displayTasks();
  updateStats();
}

// Show tasks on screen
function displayTasks() {
  var list = document.getElementById("taskList");
  var emptyMsg = document.getElementById("emptyMsg");

  // Filter tasks based on current filter
  var filteredTasks = [];

  for (var i = 0; i < tasks.length; i++) {
    if (currentFilter === "all") {
      filteredTasks.push(tasks[i]);
    } else if (currentFilter === "pending" && tasks[i].done === false) {
      filteredTasks.push(tasks[i]);
    } else if (currentFilter === "done" && tasks[i].done === true) {
      filteredTasks.push(tasks[i]);
    }
  }

  // Show empty message if no tasks
  if (filteredTasks.length === 0) {
    list.innerHTML = "";
    emptyMsg.style.display = "block";
    return;
  }

  emptyMsg.style.display = "none";

  // Build the HTML for each task
  var html = "";

  for (var j = 0; j < filteredTasks.length; j++) {
    var task = filteredTasks[j];
    var doneClass = task.done ? "done" : "";
    var checked = task.done ? "checked" : "";

    html += '<li class="task-item ' + doneClass + '">';
    html += '<input type="checkbox" ' + checked + ' onchange="toggleDone(' + task.id + ')" />';
    html += '<span class="task-text">' + task.text + '</span>';
    html += '<span class="badge ' + task.priority + '">' + task.priority + '</span>';
    html += '<button class="delete-btn" onclick="deleteTask(' + task.id + ')">✕</button>';
    html += '</li>';
  }

  list.innerHTML = html;
}

// Mark task as done or not done
function toggleDone(taskId) {
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].id === taskId) {
      tasks[i].done = !tasks[i].done;  // flip true/false
      break;
    }
  }
  displayTasks();
  updateStats();
}

// Delete a task
function deleteTask(taskId) {
  var newTasks = [];

  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].id !== taskId) {
      newTasks.push(tasks[i]);
    }
  }

  tasks = newTasks;
  displayTasks();
  updateStats();
}

// Filter tasks
function filterTasks(filter, button) {
  currentFilter = filter;

  // Remove active class from all filter buttons
  var buttons = document.querySelectorAll(".filter-btn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }

  // Add active class to clicked button
  button.classList.add("active");

  displayTasks();
}

// Update the stats numbers at top
function updateStats() {
  var total = tasks.length;
  var done = 0;

  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].done === true) {
      done++;
    }
  }

  var pending = total - done;

  document.getElementById("totalCount").textContent = total;
  document.getElementById("pendingCount").textContent = pending;
  document.getElementById("doneCount").textContent = done;
}

// Allow pressing Enter key to add task
document.getElementById("taskInput").addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    addTask();
  }
});
