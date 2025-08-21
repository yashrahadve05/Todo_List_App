const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");
const totalEl = document.getElementById("totalTasks");
const completedEl = document.getElementById("completedTasks");
const pendingEl = document.getElementById("pendingTasks");
let todos = JSON.parse(localStorage.getItem("todos") || "[]");

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function addTodo(text) {
    const newTodo = {
        id: Date.now(),
        text: text.trim(),
        status: "pending",
    };
    todos.unshift(newTodo);
    saveTodos();
    updateUI();
}

function deleteTodo(id) {
    todos = todos.filter((t) => t.id !== id);
    saveTodos();
    updateUI();
}

function setStatus(id, status) {
    const todo = todos.find((t) => t.id === id);
    if (todo) {
        todo.status = status;
        saveTodos();
        updateUI();
    }
}

function updateStats() {
    const total = todos.length;
    const completed = todos.filter((t) => t.status === "completed").length;
    const pending = total - completed;

    totalEl.textContent = total;
    completedEl.textContent = completed;
    pendingEl.textContent = pending;
}

function createTodoElement(todo) {
    const item = document.createElement("div");
    item.className = `todo-item ${todo.status}`;
    item.dataset.id = todo.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";
    checkbox.checked = todo.status === "completed";

    const text = document.createElement("div");
    text.className = "todo-text";
    text.textContent = todo.text;

    const actions = document.createElement("div");
    actions.className = "todo-actions";
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";

    actions.appendChild(deleteBtn);

    item.appendChild(checkbox);
    item.appendChild(text);
    item.appendChild(actions);

    return item;
}

function updateUI() {
    const items = todos;
    list.innerHTML = "";

    if (items.length === 0) {
        list.textContent = "No tasks yet.";
    } else {
        items.forEach((todo) => list.appendChild(createTodoElement(todo)));
    }

    updateStats();
}

// Event Listeners
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const value = input.value.trim();
    if (value) {
        addTodo(value);
        input.value = "";
        input.focus();
    }
});

list.addEventListener("change", function (e) {
    if (e.target.matches(".todo-checkbox")) {
        const itemEl = e.target.closest(".todo-item");
        const id = parseInt(itemEl.dataset.id);
        const status = e.target.checked ? "completed" : "pending";
        setStatus(id, status);
    }
});

list.addEventListener("click", function (e) {
    if (e.target.matches(".delete-btn")) {
        const itemEl = e.target.closest(".todo-item");
        const id = parseInt(itemEl.dataset.id);
        deleteTodo(id);
    }
});

// Initial Render
updateUI();
