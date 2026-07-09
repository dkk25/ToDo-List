const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const successArea = document.getElementById("successArea");
const nextDayBtn = document.getElementById("nextDayBtn");


let totalTasks = 0;
let completedTasks = 0;

function checkCompletion() {
    
    if (totalTasks > 0 && totalTasks === completedTasks) {
        successArea.classList.remove("hidden"); 
    } else {
        successArea.classList.add("hidden"); 
    }
}


addBtn.addEventListener("click", function() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    totalTasks++; 

    const li = document.createElement("li");
    li.textContent = taskText;
    li.classList.add("todo-item");

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "✔";
    doneBtn.classList.add("done-btn");

    doneBtn.addEventListener("click", function() {
        if (!li.classList.contains("completed")) {
            li.classList.add("completed"); 
            doneBtn.classList.add("hidden"); 
            
            completedTasks++;
            checkCompletion();
        }
    });

    li.appendChild(doneBtn);
    taskList.appendChild(li);
    
    taskInput.value = "";
    checkCompletion();
});

nextDayBtn.addEventListener("click", function() {
    taskList.innerHTML = ""; 
    
    totalTasks = 0;
    completedTasks = 0;
    
    successArea.classList.add("hidden");
});