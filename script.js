const todoInput = document.getElementById("todo-input");
const todoForm = document.getElementById("todo-form");
const todoList = document.getElementById("todo-list");
const remainingCount = document.getElementById("remaining-count");
const filterButtons = document.querySelectorAll(".filter-button");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
// Start by showing every todo item.
let currentFilter = "all";

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
  todoList.innerHTML = "";

  const incompleteTodos = todos.filter((todo) => !todo.completed).length;
  remainingCount.textContent = `${incompleteTodos} todo${incompleteTodos === 1 ? "" : "s"} left`;

  // Create one list item for each todo in the array.
  todos.forEach((todo, index) => {
    // Skip items that do not match the selected filter.
    if (currentFilter === "active" && todo.completed) {
      return;
    }

    if (currentFilter === "completed" && !todo.completed) {
      return;
    }

    const listItem = document.createElement("li");
    listItem.className = "todo-item";

    if (todo.completed) {
      listItem.classList.add("completed");
    }

    const todoText = document.createElement("span");
    todoText.className = "todo-text";
    todoText.textContent = todo.text;

    const actions = document.createElement("div");
    actions.className = "actions";

    const completeButton = document.createElement("button");
    completeButton.type = "button";
    completeButton.textContent = todo.completed ? "Undo" : "Complete";
    completeButton.addEventListener("click", () => {
      // Switch between completed and not completed.
      todos[index].completed = !todos[index].completed;
      saveTodos();
      renderTodos();
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    });

    actions.appendChild(completeButton);
    actions.appendChild(deleteButton);
    listItem.appendChild(todoText);
    listItem.appendChild(actions);
    todoList.appendChild(listItem);
  });
}

function addTodo() {
  const todoText = todoInput.value.trim();

  if (todoText === "") {
    // Stop here if the input is empty after removing extra spaces.
    todoInput.focus();
    return;
  }

  todos.push({
    text: todoText,
    completed: false
  });

  saveTodos();
  renderTodos();

  // Clear the input after adding a new item.
  todoInput.value = "";
  todoInput.focus();
}

todoForm.addEventListener("submit", (event) => {
  // Prevent the page from refreshing when the form is submitted.
  event.preventDefault();
  addTodo();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Save the selected filter and update the button style.
    currentFilter = button.dataset.filter;

    // Remove the highlight from all filter buttons first.
    filterButtons.forEach((filterButton) => {
      filterButton.classList.remove("active-filter");
    });

    button.classList.add("active-filter");
    renderTodos();
  });
});

renderTodos();
