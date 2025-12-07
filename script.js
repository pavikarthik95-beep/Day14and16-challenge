let todoList = JSON.parse(localStorage.getItem("todos")) || [];

document.getElementById("addBtn").addEventListener("click", addTodo);

window.onload = () => {
    renderTodos();
};

// Add Todo
function addTodo() {
    let text = document.getElementById("todoText").value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    const todo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todoList.push(todo);
    saveTodos();
    renderTodos();

    document.getElementById("todoText").value = "";
}

// Save to localStorage
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todoList));
}

// Render Todo List
function renderTodos() {
    const ul = document.getElementById("todoList");
    ul.innerHTML = "";

    todoList.forEach(todo => {
        const li = document.createElement("li");
        li.className = "todo-item";
        if (todo.completed) li.classList.add("completed");

        li.innerHTML = `
            <span>${todo.text}</span>
            <div class="todo-buttons">
                <button class="complete-btn" onclick="toggleComplete(${todo.id})">✔</button>
                <button class="edit-btn" onclick="editTodo(${todo.id})">✏</button>
                <button class="delete-btn" onclick="deleteTodo(${todo.id})">🗑</button>
            </div>
        `;

        ul.appendChild(li);
    });
}

// Mark as completed
function toggleComplete(id) {
    todoList = todoList.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );

    saveTodos();
    renderTodos();
}

// Edit Todo
function editTodo(id) {
    const newText = prompt("Edit your task:");

    if (newText === null || newText.trim() === "") return;

    todoList = todoList.map(todo =>
        todo.id === id ? { ...todo, text: newText } : todo
    );

    saveTodos();
    renderTodos();
}

// Delete Todo
function deleteTodo(id) {
    todoList = todoList.filter(todo => todo.id !== id);

    saveTodos();
    renderTodos();
}