const form = document.getElementById("todo-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

form.addEventListener("submit", function(e){

e.preventDefault();

const task = input.value;

if(task !== ""){

const li = document.createElement("li");

li.textContent = task;

list.appendChild(li);

input.value = "";

}

});