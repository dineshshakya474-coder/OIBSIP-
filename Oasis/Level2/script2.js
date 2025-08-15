function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let date = new Date();
    let dateTime = `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;

    let li = document.createElement("li");
    li.innerHTML = `${taskText} <small>(${dateTime})</small>
        <div class="actions">
            <button class="complete-btn" onclick="completeTask(this)">✔</button>
            <button class="delete-btn" onclick="deleteTask(this)">✖</button>
        </div>`;

    document.getElementById("pendingList").appendChild(li);

    taskInput.value = "";
}

function completeTask(button) {
    let li = button.parentElement.parentElement;

    let date = new Date();
    let completedTime = `Completed: ${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;

    li.innerHTML = `${li.textContent.split("(")[0]} <small>${completedTime}</small>
        <div class="actions">
            <button class="delete-btn" onclick="deleteTask(this)">✖</button>
        </div>`;

    document.getElementById("completedList").appendChild(li);
}

function deleteTask(button) {
    let li = button.parentElement.parentElement;
    li.remove();
}
