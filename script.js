let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const count = document.getElementById("count");

function saveTasks() {
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCount() {
count.textContent = tasks.length + " Tasks";
}

function renderTasks() {
taskList.innerHTML = "";

let filtered = tasks.filter(task => {
 if (currentFilter === "active") return !task.completed;
 if (currentFilter === "completed") return task.completed;
return true;
 });

    let search = searchInput.value.toLowerCase();

    filtered = filtered.filter(task =>
        task.text.toLowerCase().includes(search)
    );

    filtered.forEach((task, index) => {

        const li = document.createElement("li");

        li.className = `priority-${task.priority}`;

        li.innerHTML = `
            <div class="task-info">
                <input type="checkbox"
                    ${task.completed ? "checked" : ""}>
                <div>
                    <p class="${task.completed ? "completed" : ""}">
                        ${task.text}
                    </p>
                    <small>📅 ${task.date || "No Date"}</small>
                </div>
            </div>

            <div class="actions">
                <button class="edit">Edit</button>
                <button class="delete">Delete</button>
            </div>
        `;

        const checkbox = li.querySelector("input");

        checkbox.addEventListener("change", () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        });

        li.querySelector(".delete").addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        li.querySelector(".edit").addEventListener("click", () => {
            const updated = prompt("Edit Task", task.text);

            if (updated) {
                task.text = updated;
                saveTasks();
                renderTasks();
            }
        });

        taskList.appendChild(li);
    });

    updateCount();
}

document.getElementById("addTask").addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "") return;

    tasks.push({
        text,
        priority: priority.value,
        date: dueDate.value,
        completed: false
    });

    taskInput.value = "";
    dueDate.value = "";

    saveTasks();
    renderTasks();
});

function filterTasks(type) {
    currentFilter = type;
    renderTasks();
}

searchInput.addEventListener("input", renderTasks);

document.getElementById("clearCompleted")
.addEventListener("click", () => {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
});

document.getElementById("toggleTheme")
.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

renderTasks();