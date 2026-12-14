
// =====================================
// TASKORA - INTERACTIVE TO-DO LIST
// =====================================

// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const completedCount = document.getElementById("completedCount");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const emptyMessage = document.getElementById("emptyMessage");
const currentDate = document.getElementById("currentDate");

// Load saved tasks from LocalStorage
let tasks = JSON.parse(localStorage.getItem("taskoraTasks")) || [];


// =====================================
// DISPLAY CURRENT DATE
// =====================================

const today = new Date();

currentDate.textContent = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});


// =====================================
// SAVE TASKS TO LOCAL STORAGE
// =====================================

function saveTasks() {
    localStorage.setItem("taskoraTasks", JSON.stringify(tasks));
}


// =====================================
// ADD NEW TASK
// =====================================

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task first!");
        taskInput.focus();
        return;
    }

    const newTask = {
        id: Date.now().toString() + Math.random().toString(36).slice(2),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    renderTasks();

    taskInput.value = "";
    taskInput.focus();
}


// =====================================
// ADD TASK USING BUTTON
// =====================================

addTaskBtn.addEventListener("click", addTask);


// =====================================
// ADD TASK USING ENTER KEY
// =====================================

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});


// =====================================
// COMPLETE OR DELETE TASK
// =====================================

function handleTaskAction(event) {

    const button = event.target.closest("button");
    const checkbox = event.target.closest(".task-checkbox");

    if (checkbox) {

        const taskId = checkbox.dataset.id;

        tasks = tasks.map(task => {

            if (task.id === taskId) {
                return {
                    ...task,
                    completed: checkbox.checked
                };
            }

            return task;

        });

        saveTasks();
        renderTasks();
        return;
    }

    if (button && button.classList.contains("delete-btn")) {

        const taskId = button.dataset.id;

        tasks = tasks.filter(task => task.id !== taskId);

        saveTasks();
        renderTasks();
    }
}


// =====================================
// RENDER TASKS ON THE SCREEN
// =====================================

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        const li = document.createElement("li");

        const taskLeft = document.createElement("div");
        taskLeft.className = "task-left";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;
        checkbox.dataset.id = task.id;

        const taskName = document.createElement("span");
        taskName.textContent = task.text;

        if (task.completed) {
            taskName.classList.add("completed");
        }

        taskLeft.appendChild(checkbox);
        taskLeft.appendChild(taskName);

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.dataset.id = task.id;
        deleteBtn.setAttribute("aria-label", "Delete " + task.text);

        li.appendChild(taskLeft);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

    // Update empty message
    emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";

    // Update completed task count
    const completedTasks = tasks.filter(
        task => task.completed
    ).length;

    completedCount.textContent = completedTasks;

    // Update progress percentage
    const progress = tasks.length === 0
        ? 0
        : Math.round((completedTasks / tasks.length) * 100);

    progressText.textContent = progress + "%";

    progressFill.style.width = progress + "%";
}


// =====================================
// EVENT LISTENER FOR TASK ACTIONS
// =====================================

taskList.addEventListener("click", handleTaskAction);

taskList.addEventListener("change", handleTaskAction);


// =====================================
// LOAD TASKS WHEN PAGE OPENS
// =====================================

renderTasks();
