
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const taskCount = document.getElementById("taskCount");
const completedCount = document.getElementById("completedCount");

let tasks = [];

try {
    const saved = localStorage.getItem("pocket_hub_tasks");
    const parsed = saved ? JSON.parse(saved) : [];

    if (Array.isArray(parsed)) {
        tasks = parsed.filter(task =>
            task &&
            typeof task.id === "number" &&
            typeof task.text === "string" &&
            typeof task.done === "boolean"
        );
    }
} catch (error) {
    tasks = [];
}

function saveTasks() {
    localStorage.setItem(
        "pocket_hub_tasks",
        JSON.stringify(tasks)
    );
}

function renderTasks() {
    taskList.innerHTML = "";

    const completed = tasks.filter(task => task.done).length;

    taskCount.textContent = tasks.length;
    completedCount.textContent = completed;

    emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";

    tasks.forEach(task => {
        const item = document.createElement("div");
        item.className = "task";

        if (task.done) {
            item.classList.add("done");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;

        checkbox.addEventListener("change", () => {
            task.done = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        const text = document.createElement("span");
        text.className = "task-text";
        text.textContent = task.text;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            tasks = tasks.filter(
                current => current.id !== task.id
            );

            saveTasks();
            renderTasks();
        });

        item.appendChild(checkbox);
        item.appendChild(text);
        item.appendChild(deleteButton);

        taskList.appendChild(item);
    });
}

function addTask() {
    const value = taskInput.value.trim();

    if (!value) {
        return;
    }

    tasks.push({
        id: Date.now(),
        text: value,
        done: false
    });

    taskInput.value = "";

    saveTasks();
    renderTasks();
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addTask();
    }
});

renderTasks();
