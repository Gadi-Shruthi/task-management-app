function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskList = document.getElementById("taskList");

    if(taskInput.value.trim() === "") return;

    let li = document.createElement("li");
    li.textContent = taskInput.value;

    li.onclick = function() {
        li.style.textDecoration = "line-through";
    };

    taskList.appendChild(li);
    taskInput.value = "";
}