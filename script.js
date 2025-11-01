let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

window.onload = () => {
    displayTasks();
};

function addTask() {
    let title = document.getElementById("taskTitle").value;

    if (title.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    let task = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(task);
    saveTasks();
    displayTasks();

    document.getElementById("taskTitle").value = "";
}

function displayTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach(task => {
        let li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        li.innerHTML = `
            <span onclick="toggleTask(${task.id})">${task.title}</span>
            <div class="action">
                <button onclick="toggleTask(${task.id})">✅</button>
                <button onclick="deleteTask(${task.id})">🗑</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
    displayTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    displayTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
