// Retrieve  todo from local storage or initialize  an empty array
let todo = JSON.parse(localStorage.getItem("todo")) || [];
    
const todoInput  = document.getElementById('todoInput');
const todoList   = document.getElementById('todoList');
const todoCount  = document.getElementById('todoCount')
const addButton  = document.querySelector('.btn')
const deleteButton  = document.getElementById('deleteButton')

const deleteSelectedButton = document.getElementById("deleteSelectedButton");
deleteSelectedButton.addEventListener("click", deleteSelectedTasks);

// Initialize
document.addEventListener("DOMContentLoaded", function(){
        addButton.addEventListener('click',addTask);
        todoInput.addEventListener("keydown",function (event){
            if (event.key === 'Enter'){
              event.preventDefault();
              addTask();
            }
        });  
        deleteButton.addEventListener("click", deleteAllTasks);
        displayTasks();
    });

function addTask(){
    const newTask = todoInput.value.trim();
    if(newTask !== ""){
        todo.push({
            text: newTask,
            disabled: false, 
        });
        saveToLocalStorage();
        todoInput.value = "";
        displayTasks();
        } 
    }

 
function deleteAllTasks(){
    console.log('test')
}



function displayTasks() {
  todoList.innerHTML = "";

  todo.forEach((item, index) => {
    const taskItem = document.createElement("div");
    taskItem.classList.add("todo-container");

    // Checkbox for selecting
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("select-checkbox");
    checkbox.checked = item.selected || false;

    // Task text
    const taskText = document.createElement("p");
    taskText.textContent = item.text;
    taskText.className = item.completed ? "disabled" : "";
    taskText.onclick = () => editTask(index);

    // Single delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.onclick = () => deleteTask(index);

    // When user selects/unselects the checkbox
    checkbox.addEventListener("change", () => {
      todo[index].selected = checkbox.checked;
      saveToLocalStorage();
    });

    // Append all
    taskItem.appendChild(checkbox);
    taskItem.appendChild(taskText);
    taskItem.appendChild(deleteBtn);
    todoList.appendChild(taskItem);
  });

  todoCount.textContent = todo.length;
}



function deleteSelectedTasks() {
  // Keep only unselected tasks
  todo = todo.filter(item => !item.selected);
  saveToLocalStorage();
  displayTasks();
}
 todo.forEach(item => item.selected = false);



/*
function displayTasks(){
    todoList.innerHTML = "";
    todo.forEach((item, index) =>{
        const p = document.createElement("p");
        p.innerHTML = `
        <div class='todo-container'>
            <input type="checkbox" class='todo-checkbox' id="input-${index}" ${item.disabled ? 'checked' : ""}>
            <p id="todo-${index}" class="${item.disabled ? "disabled" : ""}" onclick="editTask(${index})">${item.text}</p>
             
        </div>
        `;
 
        p.querySelector(".todo-checkbox").addEventListener("change",() => {toggleTask(index)
    });
        todoList.appendChild(p);    
    });
    todoCount.textContent = todo.length;
}*/
 

function editTask(index){
    const  todoItem = document.getElementById(`todo-${index}`);
    const existingText = todo[index].text;
    const inputElement =document.createElement("input");
    inputElement.value = existingText;
    todoItem.replaceWith(inputElement);
    inputElement.focus();
    inputElement.addEventListener("blur",function(){
        const updatedText = inputElement.value.trim();
        if(updatedText){
            todo[index].text = updatedText;
            saveToLocalStorage();
        }
        displayTasks();
    });
}

function toggleTask(index){
  // Small delay (500ms = 0.5 second)
  setTimeout(() => {
    todo.splice(index, 1);
    saveToLocalStorage();
    displayTasks();
  }, 500);
}
  

function deleteAllTasks(){
    todo = [];
    saveToLocalStorage();
    displayTasks();
}

function saveToLocalStorage(){
    localStorage.setItem("todo", JSON.stringify(todo)); 
}



function deleteTask(index) {
  todo.splice(index, 1);  
  saveToLocalStorage();   
  displayTasks();        
}









