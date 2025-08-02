document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todoInput');
    const addButton = document.getElementById('addButton');
    const todoList = document.getElementById('todoList');
    const clearAllButton = document.getElementById('clearAllButton');

    loadTodos();

    addButton.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });

    clearAllButton.addEventListener('click', clearAllTodos);

    function addTodo() {
        const todoText = todoInput.value.trim();

        if (todoText === '') {
            alert('Please enter a task!');
            return;
        }

        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const time = `${hours}:${minutes}`;

        createTodoElement(todoText, time);
        saveTodo(todoText, time);
        todoInput.value = '';
    }

    function createTodoElement(text, time) {
        const todoItem = document.createElement('div');
        todoItem.classList.add('todo-item');

        const todoTextElement = document.createElement('span');
        todoTextElement.classList.add('todo-text');
        todoTextElement.textContent = text;

        const todoTimeElement = document.createElement('span');
        todoTimeElement.classList.add('todo-time');
        todoTimeElement.textContent = time;

        const deleteButton = document.createElement('button');
        deleteButton.classList.add('delete-button');
        deleteButton.textContent = 'x';
        deleteButton.addEventListener('click', () => {
            todoList.removeChild(todoItem);
            removeTodo(text, time);
        });

        todoItem.appendChild(todoTextElement);
        todoItem.appendChild(todoTimeElement);
        todoItem.appendChild(deleteButton);
        todoList.appendChild(todoItem);
    }

    function saveTodo(text, time) {
        let todos = JSON.parse(localStorage.getItem('todos')) || [];
        todos.push({ text, time });
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    function loadTodos() {
        let todos = JSON.parse(localStorage.getItem('todos')) || [];
        todos.forEach(todo => {
            createTodoElement(todo.text, todo.time);
        });
    }

    function removeTodo(textToRemove, timeToRemove) {
        let todos = JSON.parse(localStorage.getItem('todos')) || [];
        todos = todos.filter(todo => !(todo.text === textToRemove && todo.time === timeToRemove));
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    function clearAllTodos() {
        if (confirm('Вы уверены, что хотите удалить все задачи?')) {
            localStorage.removeItem('todos');
            todoList.innerHTML = '';
        }
    }
});