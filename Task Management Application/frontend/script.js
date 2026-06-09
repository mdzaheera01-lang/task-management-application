const API = "http://localhost:5000/tasks";

async function loadTasks() {

    const res = await fetch(API);
    const tasks = await res.json();

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(task => {

        taskList.innerHTML += `
        <div class="task ${task.status}">
            <h3>${task.title}</h3>
            <p>${task.description}</p>

            <button onclick="completeTask('${task._id}')">
                Complete
            </button>

            <button onclick="deleteTask('${task._id}')">
                Delete
            </button>
        </div>
        `;
    });
}

async function addTask() {

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;

    if(title === "" || description === "") {
        alert("Please fill all fields");
        return;
    }

    await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title,
            description,
            status: "pending"
        })
    });

    clearFields();
    loadTasks();
}

async function completeTask(id) {

    await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            status: "completed"
        })
    });

    loadTasks();
}

async function deleteTask(id) {

    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    loadTasks();
}

function clearFields() {
    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
}

loadTasks();