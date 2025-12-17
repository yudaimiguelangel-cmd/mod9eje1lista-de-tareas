const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("todoList");
const clearCompletedBtn = document.getElementById("clearCompleted");
const itemsLeft = document.getElementById("itemsLeft");

const allCount = document.getElementById("allCount");
const activeCount = document.getElementById("activeCount");
const completedCount = document.getElementById("completedCount");

const filterButtons = document.querySelectorAll(".filter-btn");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

/* ---------- SAVE ---------- */
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

/* ---------- RENDER ---------- */
function renderTodos() {
    list.innerHTML = "";

    let filteredTodos = todos.filter(todo => {
        if (currentFilter === "active") return !todo.completed;
        if (currentFilter === "completed") return todo.completed;
        return true;
    });

    filteredTodos.forEach((todo, index) => {
        const li = document.createElement("li");
        li.className = `todo-item ${todo.completed ? "completed" : ""}`;

        const span = document.createElement("span");
        span.textContent = todo.text;
        span.onclick = () => toggleTodo(index);

        const delBtn = document.createElement("button");
        delBtn.textContent = "❌";
        delBtn.onclick = () => deleteTodo(index);

        li.append(span, delBtn);
        list.appendChild(li);
    });

    updateCounters();
}

/* ---------- COUNTERS ---------- */
function updateCounters() {
    allCount.textContent = todos.length;
    activeCount.textContent = todos.filter(t => !t.completed).length;
    completedCount.textContent = todos.filter(t => t.completed).length;
    itemsLeft.textContent = `${activeCount.textContent} tareas pendientes`;
}

/* ---------- ACTIONS ---------- */
function addTodo() {
    const text = input.value.trim();
    if (!text) return;

    todos.push({ text, completed: false });
    input.value = "";
    saveTodos();
    renderTodos();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    saveTodos();
    renderTodos();
}

function toggleTodo(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
}

clearCompletedBtn.onclick = () => {
    todos = todos.filter(todo => !todo.completed);
    saveTodos();
    renderTodos();
};

/* ---------- FILTERS ---------- */
filterButtons.forEach(btn => {
    btn.onclick = () => {
        document.querySelector(".filter-btn.active").classList.remove("active");
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderTodos();
    };
});

/* ---------- EVENTS ---------- */
addBtn.onclick = addTodo;
input.addEventListener("keydown", e => e.key === "Enter" && addTodo());

renderTodos();
