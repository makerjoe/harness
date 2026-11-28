document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('todo-form');
    const input = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');

    // Load todos from localStorage if available
    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    // Function to save todos to localStorage
    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    // Function to render todos
    function renderTodos() {
        todoList.innerHTML = '';
        todos.forEach((todo, index) => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            li.innerHTML = `
                <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleComplete(${index})">
                <span class="todo-text">${todo.text}</span>
                <div class="todo-actions">
                    <button class="edit-btn" onclick="editTodo(${index})">Edit</button>
                    <button class="delete-btn" onclick="deleteTodo(${index})">Delete</button>
                </div>
            `;
            todoList.appendChild(li);
        });
    }

    // Add todo
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const text = input.value.trim();
        if (text) {
            todos.push({ text, completed: false });
            saveTodos();
            renderTodos();
            input.value = '';
        }
    });

    // Toggle complete status
    window.toggleComplete = function(index) {
        todos[index].completed = !todos[index].completed;
        saveTodos();
        renderTodos();
    };

    // Edit todo
    window.editTodo = function(index) {
        const newText = prompt('Edit your todo:', todos[index].text);
        if (newText !== null && newText.trim() !== '') {
            todos[index].text = newText.trim();
            saveTodos();
            renderTodos();
        }
    };

    // Delete todo
    window.deleteTodo = function(index) {
        if (confirm('Are you sure you want to delete this todo?')) {
            todos.splice(index, 1);
            saveTodos();
            renderTodos();
        }
    };

    // Initial render
    renderTodos();
});