const inputBox = document.getElementById("inputBox");
const addbtn = document.getElementById("addbtn");
const todoList = document.getElementById("todoList");

let editTodo = null;

// Load tasks from Local Storage
const showTasks = () => {
    todoList.innerHTML = localStorage.getItem("todos") || "";
};

// Save tasks to Local Storage
const saveTasks = () => {
    localStorage.setItem("todos", todoList.innerHTML);
};

const addTodo = () => {
    const inputText = inputBox.value.trim();

    if (inputText.length <= 0) {
        alert("You must write something in your to do");
        return;
    }

    // Edit Mode
    if (addbtn.value === "Edit") {
        editTodo.target.previousElementSibling.textContent = inputText;

        addbtn.value = "Add";
        inputBox.value = "";
        editTodo = null;

        saveTasks();
        return;
    }

    // Create li
    const li = document.createElement("li");

    // Create p
    const p = document.createElement("p");
    p.textContent = inputText;
    li.appendChild(p);

    // Create Edit Button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("btn", "editBtn");
    li.appendChild(editBtn);

    // Create Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Remove";
    deleteBtn.classList.add("btn", "deleteBtn");
    li.appendChild(deleteBtn);

    // Add li to ul
    todoList.appendChild(li);

    // Save to Local Storageedit oo sari
    saveTasks();

    // Clear Input
    inputBox.value = "";
    inputBox.focus();
};

const updateTodo = (e) => {

    // Delete Task
    if (e.target.textContent === "Remove") {
        todoList.removeChild(e.target.parentElement);

        saveTasks();
    }

    // Edit Task
    if (e.target.textContent === "Edit"){
        inputBox.value =
            e.target.previousElementSibling.textContent;

        inputBox.focus();

        addbtn.value = "Edit";

        editTodo = e;
    }
};

addbtn.addEventListener("click", addTodo);

todoList.addEventListener("click", updateTodo);

// Load saved tasks when page opens
showTasks();