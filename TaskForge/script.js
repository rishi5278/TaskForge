let tasksData = {};

const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");

const columns = [todo, progress, done];

let dragElement = null;

/* -------------------------
   Update + Local Storage
-------------------------- */
function updateDataAndSave() {
    columns.forEach((col) => {
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".right");

        tasksData[col.id] = Array.from(tasks).map((t) => ({
            title: t.querySelector("h2").innerText,
            desc: t.querySelector("p").innerText,
        }));

        count.innerText = tasks.length;
    });

    localStorage.setItem("tasks", JSON.stringify(tasksData));
}

/* -------------------------
   Delete Button
-------------------------- */
function addDeleteEvent(task) {
    const deleteBtn = task.querySelector("button");

    deleteBtn.addEventListener("click", () => {
        task.remove();
        updateDataAndSave();
    });
}

/* -------------------------
   Drag Event
-------------------------- */
function addDragEvent(task) {
    task.addEventListener("dragstart", () => {
        dragElement = task;
    });
}

document.querySelectorAll(".task").forEach((task) => {
    addDragEvent(task);
    addDeleteEvent(task);
});

/* -------------------------
   Column Drag & Drop
-------------------------- */
function AddDragEventOnColumn(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over");
    });

    column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        column.classList.remove("hover-over");
    });

    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    column.addEventListener("drop", (e) => {
        e.preventDefault();

        if (dragElement) {
            column.appendChild(dragElement);
            column.classList.remove("hover-over");

            updateDataAndSave();
        }
    });
}

columns.forEach((col) => AddDragEventOnColumn(col));

/* -------------------------
   Modal Logic
-------------------------- */
const toggleModalButton = document.querySelector("#toggle-modal");
const modal = document.querySelector(".modal");
const modalBg = document.querySelector(".modal .bg");

toggleModalButton.addEventListener("click", () => {
    modal.classList.toggle("active");
});

modalBg.addEventListener("click", () => {
    modal.classList.remove("active");
});

/* -------------------------
   Add Task
-------------------------- */
const addTaskButton = document.querySelector(".add-task-btn");

addTaskButton.addEventListener("click", () => {
    const taskTitle = document.querySelector("#task-title-input").value.trim();
    const taskDesc = document.querySelector("#task-desc-input").value.trim();

    if (!taskTitle) {
        alert("Task title is required!");
        return;
    }

    const div = document.createElement("div");
    div.classList.add("task");
    div.setAttribute("draggable", "true");

    div.innerHTML = `
        <h2>${taskTitle}</h2>
        <p>${taskDesc}</p>
        <button>Delete</button>
    `;

    todo.appendChild(div);

    addDragEvent(div);
    addDeleteEvent(div);

    updateDataAndSave();

    document.querySelector("#task-title-input").value = "";
    document.querySelector("#task-desc-input").value = "";

    modal.classList.remove("active");
});

/* -------------------------
   Load From Local Storage
-------------------------- */
function loadTasks() {
    const saved = localStorage.getItem("tasks");

    if (!saved) return;

    tasksData = JSON.parse(saved);

    columns.forEach((col) => {
        col.querySelectorAll(".task").forEach((task) => task.remove());
    });

    Object.keys(tasksData).forEach((columnId) => {
        const column = document.getElementById(columnId);

        tasksData[columnId].forEach((taskData) => {
            const div = document.createElement("div");

            div.classList.add("task");
            div.setAttribute("draggable", "true");

            div.innerHTML = `
                <h2>${taskData.title}</h2>
                <p>${taskData.desc}</p>
                <button>Delete</button>
            `;

            column.appendChild(div);

            addDragEvent(div);
            addDeleteEvent(div);
        });
    });

    updateDataAndSave();
}

loadTasks();